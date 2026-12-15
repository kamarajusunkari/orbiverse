"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageSquare,
  Phone,
  PhoneCall,
  RotateCcw,
  Send,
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
    "Hi! I'm Orbit AI. Ask me anything about our Paid Ads, CRO, SEO, AEO & GEO, Web Development, Pricing, or Case Studies.\n\nFor custom help right away, call or WhatsApp +91 79970 49099.",
};

const QUICK_PROMPTS = [
  "What services do you offer?",
  "How does pricing work?",
  "Show me your case studies",
  "How does a Growth Plan work?",
];

function renderRichContent(text: string, onNavigate: () => void) {
  const tokenRegex =
    /(\/(?:services(?:\/[a-z0-9-]+)?|case-studies|drift-audit|contact|faq|privacy-policy|terms-of-service)|\+91\s?79970\s?49099|hello@orbiverse\.co)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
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

export default function AiAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Quick Callback Mini-Form state
  const [showCallbackForm, setShowCallbackForm] = useState(false);
  const [cbName, setCbName] = useState("");
  const [cbPhone, setCbPhone] = useState("");
  const [cbSubmitting, setCbSubmitting] = useState(false);
  const [cbSent, setCbSent] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen, showCallbackForm]);

  useEffect(() => {
    if (isOpen && !showCallbackForm) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen, showCallbackForm]);

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!textToSend) setInput("");
    setShowCallbackForm(false);
    setIsLoading(true);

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
        "Explore /services or /case-studies, or call +91 79970 49099 for instant custom help.";

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: replyText,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `fallback-${Date.now()}`,
          role: "assistant",
          content:
            "For instant custom help, call or WhatsApp +91 79970 49099, email hello@orbiverse.co, or visit /contact.",
        },
      ]);
    } finally {
      setIsLoading(false);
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
        setCbName("");
        setCbPhone("");
        setMessages((prev) => [
          ...prev,
          {
            id: `cb-confirm-${Date.now()}`,
            role: "assistant",
            content: `Got it! Our team will call ${cbPhone.trim()} shortly. For urgent help, you can also call +91 79970 49099 directly.`,
          },
        ]);
      }, 1200);
    } finally {
      setCbSubmitting(false);
    }
  };

  const resetChat = () => {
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
          className="mb-3.5 w-[calc(100vw-2.25rem)] sm:w-[400px] max-h-[78vh] bg-white border border-slate-200/90 rounded-3xl shadow-[0_24px_60px_rgba(16,16,99,0.22)] flex flex-col overflow-hidden"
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
                  Instant help · +91 79970 49099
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
            <a
              href="tel:+917997049099"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-[#101063] text-[11px] font-bold text-[#101063] whitespace-nowrap transition-colors"
            >
              <Phone className="w-3 h-3" />
              <span>Call +91 79970 49099</span>
            </a>
            <a
              href="https://wa.me/917997049099?text=Hi%20Orbiverse%2C%20I%20need%20help%20with%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-[#101063] text-[11px] font-bold text-[#101063] whitespace-nowrap transition-colors"
            >
              <MessageSquare className="w-3 h-3" />
              <span>WhatsApp</span>
            </a>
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
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`group relative max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-[#101063] text-white rounded-br-md shadow-xs"
                      : "bg-white text-slate-800 border border-[#B0E0E6] rounded-bl-md shadow-2xs"
                  }`}
                >
                  {msg.role === "assistant"
                    ? renderRichContent(msg.content, () => setIsOpen(false))
                    : msg.content}

                  {msg.role === "assistant" && msg.id !== "welcome" && (
                    <button
                      type="button"
                      onClick={() => copyMessage(msg.id, msg.content)}
                      title="Copy reply"
                      aria-label="Copy reply"
                      className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-slate-400 hover:text-[#101063] transition-colors cursor-pointer"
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
                  )}
                </div>
              </div>
            ))}

            {/* Quick Prompts */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white border border-slate-200 hover:border-[#101063] hover:bg-[#B0E0E6]/25 text-[#101063] transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Loading Typing Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#B0E0E6] rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#101063] animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#101063] animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#101063] animate-bounce" />
                </div>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-slate-200/80 flex items-center gap-2"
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
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-[#101063] hover:bg-[#0b0b47] disabled:opacity-45 text-white flex items-center justify-center flex-shrink-0 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Footer Strip */}
          <div className="px-4 py-2 bg-[#f8fafd] border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Custom Help: +91 79970 49099</span>
            <Link
              href="/drift-audit"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-1 font-bold text-[#101063] hover:underline"
            >
              <span>Growth Plan</span>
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
