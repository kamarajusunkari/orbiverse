"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  PhoneCall,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm **Orbit AI**. Ask me anything about **Paid Ads, CRO, SEO, AEO & GEO, Web Development, or Pricing** — or tap a quick button below to get started!",
};

const QUICK_PROMPTS = [
  { label: "Check My SEO Score", query: "How can I check my SEO score and site speed?" },
  { label: "Free Growth Plan", query: "How does a custom Growth Plan / Drift Audit work?" },
  { label: "Audit My Ad Spend", query: "How do you improve ROAS on Meta and Google Ads?" },
  { label: "Web / Shopify Quote", query: "How does pricing work for a Next.js or Shopify website?" },
  { label: "AEO & AI Search", query: "How do AEO & GEO get my brand cited in ChatGPT?" },
  { label: "Case Studies", query: "Show me your case studies and client projects." },
];

function renderInlineTokens(text: string, onNavigate: () => void) {
  const tokenRegex =
    /(\*\*[^*]+\*\*|\/(?:services(?:\/[a-z0-9-]+)?|case-studies|drift-audit|contact|faq|privacy-policy|terms-of-service)|\+91\s?79970\s?49099|hello@orbiverse\.co)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      const inner = part.slice(2, -2);
      return (
        <strong key={idx} className="font-bold text-slate-950">
          {renderInlineTokens(inner, onNavigate)}
        </strong>
      );
    }

    if (part.startsWith("/")) {
      return (
        <Link
          key={idx}
          href={part}
          onClick={onNavigate}
          className="font-bold text-[#101063] underline decoration-[#B0E0E6] decoration-2 underline-offset-2 hover:opacity-80"
        >
          {part}
        </Link>
      );
    }

    if (part.replace(/\s+/g, "") === "+917997049099") {
      return (
        <a
          key={idx}
          href="tel:+917997049099"
          className="font-bold text-[#101063] underline decoration-[#B0E0E6] decoration-2 underline-offset-2 hover:opacity-80"
        >
          {part}
        </a>
      );
    }

    if (part === "hello@orbiverse.co") {
      return (
        <a
          key={idx}
          href="mailto:hello@orbiverse.co"
          className="font-bold text-[#101063] underline decoration-[#B0E0E6] decoration-2 underline-offset-2 hover:opacity-80"
        >
          {part}
        </a>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderFormattedMessage(text: string, onNavigate: () => void) {
  const lines = text.split("\n");
  const blocks: React.ReactNode[] = [];
  let bulletBuffer: string[] = [];

  const flushBullets = (keyPrefix: number) => {
    if (bulletBuffer.length === 0) return;
    blocks.push(
      <ul key={`ul-${keyPrefix}`} className="my-1.5 space-y-1.5 pl-1">
        {bulletBuffer.map((b, bIdx) => (
          <li key={bIdx} className="flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#101063] flex-shrink-0" />
            <span className="flex-1">{renderInlineTokens(b, onNavigate)}</span>
          </li>
        ))}
      </ul>
    );
    bulletBuffer = [];
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushBullets(idx);
      return;
    }

    if (/^([-*•])\s+/.test(trimmed)) {
      bulletBuffer.push(trimmed.replace(/^([-*•])\s+/, ""));
    } else if (/^\d+\.\s+/.test(trimmed)) {
      bulletBuffer.push(trimmed.replace(/^\d+\.\s+/, ""));
    } else {
      flushBullets(idx);
      const cleanHeading = trimmed.replace(/^#{1,3}\s+/, "");
      blocks.push(
        <p key={`p-${idx}`} className={blocks.length > 0 ? "mt-2" : ""}>
          {renderInlineTokens(cleanHeading, onNavigate)}
        </p>
      );
    }
  });

  flushBullets(lines.length);
  return <div className="space-y-1">{blocks}</div>;
}

export default function AiAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [typingMessageId, setTypingMessageId] = useState<string | null>(null);
  const [typedLength, setTypedLength] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Quick Callback Mini-Form state
  const [showCallbackForm, setShowCallbackForm] = useState(false);
  const [cbName, setCbName] = useState("");
  const [cbPhone, setCbPhone] = useState("");
  const [cbSubmitting, setCbSubmitting] = useState(false);
  const [cbSent, setCbSent] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking, typedLength, isOpen, showCallbackForm]);

  useEffect(() => {
    if (isOpen && !showCallbackForm) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen, showCallbackForm]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    };
  }, []);

  const animateTypingReply = (msgId: string, fullText: string) => {
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    setTypingMessageId(msgId);
    setTypedLength(0);

    let cursor = 0;
    const step = Math.max(2, Math.ceil(fullText.length / 90));
    typingTimerRef.current = setInterval(() => {
      cursor += step;
      if (cursor >= fullText.length) {
        setTypedLength(fullText.length);
        setTypingMessageId(null);
        if (typingTimerRef.current) clearInterval(typingTimerRef.current);
      } else {
        setTypedLength(cursor);
      }
    }, 18);
  };

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isThinking || typingMessageId) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!textToSend) setInput("");
    setShowCallbackForm(false);
    setIsThinking(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages
            .filter((m) => m.id !== "welcome")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();
      const replyText =
        data?.reply ||
        "Explore /services or /case-studies, or book your custom Growth Plan at /drift-audit with the **Orbiverse Team**!";

      const assistantId = `assistant-${Date.now()}`;
      setIsThinking(false);
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          content: replyText,
        },
      ]);
      animateTypingReply(assistantId, replyText);
    } catch {
      const fallbackId = `fallback-${Date.now()}`;
      const fallbackText =
        "Let the **Orbiverse Team** build a custom solution for you! Book your Growth Plan at /drift-audit, visit /contact, or call +91 79970 49099.";
      setIsThinking(false);
      setMessages((prev) => [
        ...prev,
        {
          id: fallbackId,
          role: "assistant",
          content: fallbackText,
        },
      ]);
      animateTypingReply(fallbackId, fallbackText);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cbName.trim() || !cbPhone.trim()) return;
    setCbSubmitting(true);
    try {
      await fetch("/api/drift-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cbName.trim(),
          email: "callback@orbiverse.co",
          phone: cbPhone.trim(),
          website: "Orbit AI Callback Request",
          bottleneck: "Instant Callback Request via Orbit AI",
          source: "orbit-ai-callback",
        }),
      });
      setCbSent(true);
      setTimeout(() => {
        setShowCallbackForm(false);
        setCbSent(false);
        const savedPhone = cbPhone.trim();
        setCbName("");
        setCbPhone("");
        const confirmId = `cb-confirm-${Date.now()}`;
        const confirmText = `**Callback Confirmed!** Our senior team will reach out to **${savedPhone}** shortly with your custom growth plan.`;
        setMessages((prev) => [
          ...prev,
          {
            id: confirmId,
            role: "assistant",
            content: confirmText,
          },
        ]);
        animateTypingReply(confirmId, confirmText);
      }, 1000);
    } finally {
      setCbSubmitting(false);
    }
  };

  const resetChat = () => {
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    setTypingMessageId(null);
    setIsThinking(false);
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setShowCallbackForm(false);
  };

  const copyMessage = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Orbit AI Assistant"
          className="mb-3.5 w-[calc(100vw-2.25rem)] sm:w-[410px] max-h-[80vh] bg-white border border-slate-200/90 rounded-3xl shadow-[0_24px_60px_rgba(16,16,99,0.22)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#101063] text-white px-5 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white p-1.5 flex items-center justify-center flex-shrink-0 shadow-xs border border-[#B0E0E6]">
                <img
                  src="/orbi-fav icon.png"
                  alt="Orbit AI"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm tracking-tight text-white">
                    Orbit AI
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-semibold text-[#B0E0E6]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B0E0E6] animate-pulse" />
                    Live
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-tight mt-0.5">
                  Instant help for all queries
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
                className="p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Utility Action Bar */}
          <div className="px-3.5 py-2 bg-[#B0E0E6]/25 border-b border-[#B0E0E6]/60 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <Link
              href="/services"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-[#101063] text-[11px] font-bold text-[#101063] whitespace-nowrap transition-colors"
            >
              <span>All Services</span>
            </Link>
            <button
              type="button"
              onClick={() => setShowCallbackForm((v) => !v)}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                showCallbackForm
                  ? "bg-[#101063] text-white"
                  : "bg-white border border-slate-200 hover:border-[#101063] text-[#101063]"
              }`}
            >
              <PhoneCall className="w-3 h-3" />
              <span>Request Callback</span>
            </button>
            <Link
              href="/drift-audit"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#101063] text-white text-[11px] font-bold whitespace-nowrap hover:bg-[#0b0b47] transition-colors"
            >
              <span>Custom Growth Plan</span>
            </Link>
          </div>

          {/* Inline Callback Mini-Form */}
          {showCallbackForm && (
            <form
              onSubmit={handleCallbackSubmit}
              className="p-4 bg-[#f8fafd] border-b border-slate-200 space-y-2.5"
            >
              {cbSent ? (
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 py-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Callback requested! We&apos;ll reach out shortly.</span>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#101063]">
                      Request an Instant Callback
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowCallbackForm(false)}
                      className="text-[11px] text-slate-500 hover:text-black cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={cbName}
                      onChange={(e) => setCbName(e.target.value)}
                      placeholder="Your name"
                      className="px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-[#101063] text-xs outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={cbPhone}
                      onChange={(e) => setCbPhone(e.target.value)}
                      placeholder="Phone / WhatsApp"
                      className="px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-[#101063] text-xs outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={cbSubmitting}
                    className="w-full py-2 rounded-full bg-[#101063] hover:bg-[#0b0b47] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    {cbSubmitting ? "Sending..." : "Call Me Back"}
                  </button>
                </>
              )}
            </form>
          )}

          {/* Messages Body */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#f8fafd]"
          >
            {messages.map((msg) => {
              const isCurrentlyTyping = typingMessageId === msg.id;
              const displayContent = isCurrentlyTyping
                ? msg.content.slice(0, typedLength)
                : msg.content;

              return (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`group relative max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#101063] text-white rounded-br-md shadow-xs"
                        : "bg-white text-slate-800 border border-[#B0E0E6] rounded-bl-md shadow-2xs"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <>
                        {renderFormattedMessage(displayContent, () =>
                          setIsOpen(false)
                        )}
                        {isCurrentlyTyping && (
                          <span className="inline-block w-1.5 h-3.5 bg-[#101063] ml-1 align-middle animate-pulse" />
                        )}
                      </>
                    ) : (
                      msg.content
                    )}

                    {msg.role === "assistant" &&
                      msg.id !== "welcome" &&
                      !isCurrentlyTyping && (
                        <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => copyMessage(msg.id, msg.content)}
                            title="Copy reply"
                            aria-label="Copy reply"
                            className="flex items-center gap-1 text-[10px] font-semibold text-slate-400 hover:text-[#101063] transition-colors cursor-pointer"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-600">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                          <Link
                            href="/drift-audit"
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1 text-[10px] font-bold text-[#101063] hover:underline"
                          >
                            <span>Get Custom Plan</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      )}
                  </div>
                </div>
              );
            })}

            {/* Thinking Animation */}
            {isThinking && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#B0E0E6] rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-2.5 shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#101063] animate-spin" />
                  <span className="text-xs font-semibold text-[#101063]">
                    Orbit AI is thinking
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#101063] animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#101063] animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#101063] animate-bounce" />
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Pre-built Quick Prompt Chips (always available above input) */}
          <div className="px-3 pt-2.5 pb-1.5 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_PROMPTS.map((item) => (
              <button
                key={item.label}
                type="button"
                disabled={isThinking || Boolean(typingMessageId)}
                onClick={() => sendMessage(item.query)}
                className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#f8fafd] border border-slate-200 hover:border-[#101063] hover:bg-[#B0E0E6]/25 text-[#101063] whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Orbit AI anything..."
              className="flex-1 px-3.5 py-2.5 rounded-full bg-[#f8fafd] border border-slate-200 focus:border-[#101063] focus:bg-white text-xs sm:text-sm text-black placeholder:text-slate-400 outline-none transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim() || isThinking || Boolean(typingMessageId)}
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-[#101063] hover:bg-[#0b0b47] disabled:opacity-45 text-white flex items-center justify-center flex-shrink-0 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Footer Strip */}
          <div className="px-4 py-2 bg-[#f8fafd] border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Powered by Orbit AI</span>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-1 font-bold text-[#101063] hover:underline"
            >
              <span>Talk to Our Team</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      )}

      {/* Chat-Type Floating Pill Launcher ("Ask Orbit AI" + Icon) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close Orbit AI chat" : "Ask Orbit AI"}
        className="group inline-flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full bg-[#101063] hover:bg-[#0b0b47] text-white shadow-[0_12px_32px_rgba(16,16,99,0.35)] border-2 border-[#B0E0E6] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
      >
        <div className="relative w-9 h-9 rounded-full bg-white p-1.5 flex items-center justify-center flex-shrink-0 shadow-xs">
          {isOpen ? (
            <X className="w-5 h-5 text-[#101063]" />
          ) : (
            <img
              src="/orbi-fav icon.png"
              alt="Orbit AI"
              className="w-full h-full object-contain group-hover:scale-105 transition-transform"
            />
          )}
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#B0E0E6] border border-[#101063]" />
        </div>
        <span className="text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap">
          {isOpen ? "Close Chat" : "Ask Orbit AI"}
        </span>
      </button>
    </div>
  );
}
