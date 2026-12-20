"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Database, LineChart, MessageSquare, Zap } from "lucide-react";

const WORKFLOW_STEPS = [
  {
    id: "enquiry",
    step: "01",
    label: "Website enquiry",
    icon: MessageSquare,
    title: "Capture every high-intent signal",
    desc: "Web forms, landing pages, and chat assistants route enquiries instantly with full UTM and source attribution.",
    meta: "Triggers in <1s · Zero dropped leads",
  },
  {
    id: "ai",
    step: "02",
    label: "AI qualification",
    icon: Bot,
    title: "Instant intelligent triage",
    desc: "AI assistants ask the right qualifying questions, score intent, and route hot prospects directly to your team.",
    meta: "24/7 response · Custom brand voice",
  },
  {
    id: "crm",
    step: "03",
    label: "CRM sync",
    icon: Database,
    title: "One clean source of truth",
    desc: "Every lead, call note, and campaign tag syncs automatically into your CRM with zero manual copy-pasting.",
    meta: "HubSpot · Zoho · Pipedrive · Custom API",
  },
  {
    id: "followup",
    step: "04",
    label: "Automated follow-up",
    icon: Zap,
    title: "Right message, right timing",
    desc: "WhatsApp, email, and reminder sequences nurture prospects automatically until a meeting is booked.",
    meta: "Multi-channel · Conditional branching",
  },
  {
    id: "dashboard",
    step: "05",
    label: "Sales dashboard",
    icon: LineChart,
    title: "Closed-loop revenue visibility",
    desc: "See exactly which ad, keyword, and creative drove qualified pipeline and closed revenue.",
    meta: "Server-side CAPI · Live KPI reporting",
  },
];

const CAPABILITIES = [
  "AI-powered assistants",
  "Workflow automation",
  "CRM integrations",
  "Marketing automation",
  "Intelligent reporting",
];

export default function AiAutomationSection() {
  const [activeId, setActiveId] = useState("ai");
  const activeStep = WORKFLOW_STEPS.find((s) => s.id === activeId) ?? WORKFLOW_STEPS[1];

  return (
    <section
      id="ai-automation"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-[#0B0B10] text-[#F7F7FA] overflow-hidden"
    >
      {/* Subtle violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full opacity-25 blur-[120px]"
        style={{
          background: "radial-gradient(circle, #6845FF 0%, rgba(11,11,16,0) 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-20">
          <div className="space-y-5 max-w-[640px]">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C8BBFF]">
              <span className="w-2 h-2 rounded-full bg-[#947AFF] ai-node-pulse" />
              03 / AI &amp; Automation
            </span>

            <h2 className="font-studio font-normal text-[44px] sm:text-[62px] lg:text-[74px] leading-[0.98] tracking-[-0.04em]">
              Make work <em className="font-editorial text-[#C8BBFF] text-[1.08em]">flow.</em>
            </h2>

            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#AAAAB8] max-w-[500px]">
              Connect your tools, automate repetitive work and give your team more time to focus
              on customers.
            </p>
          </div>

          <Link
            href="/services/ai-automation-crm"
            className="group self-start lg:self-auto inline-flex items-center gap-2 h-[48px] px-6 rounded-full bg-[#F7F7FA] text-[#101014] text-sm font-medium hover:bg-[#947AFF] hover:text-white transition-colors"
          >
            <span>Explore AI &amp; CRM</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Interactive Connected Workflow Pipeline */}
        <div className="rounded-[32px] border border-white/10 bg-[#16161E]/80 backdrop-blur-xl p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row items-stretch justify-between gap-3">
            {WORKFLOW_STEPS.map((node, idx) => {
              const Icon = node.icon;
              const isActive = node.id === activeId;
              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`flex-1 text-left rounded-[22px] p-4 sm:p-5 border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#6845FF]/18 border-[#947AFF] shadow-[0_12px_36px_rgba(104,69,255,0.22)]"
                        : "bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-full ${
                          isActive
                            ? "bg-[#947AFF] text-white ai-node-pulse"
                            : "bg-white/10 text-[#C8BBFF]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#AAAAB8]">
                        {node.step}
                      </span>
                    </div>
                    <p className="text-[14px] sm:text-[15px] font-medium text-[#F7F7FA] leading-snug">
                      {node.label}
                    </p>
                  </button>

                  {idx < WORKFLOW_STEPS.length - 1 && (
                    <div className="hidden lg:flex items-center justify-center text-[#947AFF]/60 shrink-0">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Active Node Inspector Card */}
          <div className="mt-6 rounded-[24px] bg-[#0B0B10]/80 border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-[640px]">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#C8BBFF]">
                Step {activeStep.step} · Capability Demonstration
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white">
                {activeStep.title}
              </h3>
              <p className="text-[15px] sm:text-[16px] text-[#AAAAB8] leading-relaxed">
                {activeStep.desc}
              </p>
            </div>
            <div className="shrink-0 rounded-2xl border border-[#947AFF]/30 bg-[#947AFF]/10 px-4 py-3 font-mono-tech text-[11px] text-[#C8BBFF]">
              {activeStep.meta}
            </div>
          </div>

          {/* Capabilities Row */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-2.5">
            {CAPABILITIES.map((cap) => (
              <span
                key={cap}
                className="font-mono-tech text-[11px] uppercase tracking-[0.06em] px-3.5 py-1.5 rounded-full border border-white/12 text-[#AAAAB8]"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
