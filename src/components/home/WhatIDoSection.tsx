"use client";

import { Workflow, Code2, Bot, Cloud, Sparkles, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { BentoReveal, LimeHighlight } from "@/components/curiosity/CuriosityNarrative";
import { useTalkStore } from "@/store/useTalkStore";

const SERVICES: { icon: LucideIcon; title: string; text: string; tools: string[] }[] = [
  {
    icon: Workflow,
    title: "Business workflow automation",
    text: "Repetitive work, handled. I connect your tools so leads, approvals, messages and reports move on their own.",
    tools: ["n8n", "Zorcha", "Composio", "WhatsApp"],
  },
  {
    icon: Code2,
    title: "Web development",
    text: "Fast, clean websites and web apps that look sharp on any screen: online stores, dashboards, booking flows and portfolios.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    icon: Bot,
    title: "AI agent automation",
    text: "Agents that do real tasks safely. They plan, use your tools through MCP, and ask for approval before anything risky.",
    tools: ["OpenBot", "MCP", "Claude Code", "Gemini"],
  },
  {
    icon: Cloud,
    title: "Cloud management",
    text: "I set up, deploy and look after your apps: serverless, servers, storage and access, kept secure and tidy.",
    tools: ["AWS", "Azure", "Vercel", "Docker"],
  },
];

export function WhatIDoSection() {
  return (
    <section id="what-i-do" className="scroll-mt-24 py-16 md:py-24 bg-[#F5F6FA] border-t border-[#DCDFEC]">
      <div className="request-container">
        <Reveal className="flex items-center gap-3 pb-8 border-b border-[#DCDFEC]">
          <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#3B3BFF]/10 text-[#3B3BFF]">00</span>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55597A]">What I do</span>
        </Reveal>

        <div className="pt-10 pb-10 md:pt-12 md:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.35rem)] font-bold tracking-[-0.028em] leading-[1.08] text-[#0E1330]">
              Not just what I&apos;ve built. What I can{" "}
              <LimeHighlight delay={0.12}>build</LimeHighlight>{" "}
              <span className="font-serif italic font-normal text-[#3B3BFF]">for you.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed max-w-[46ch] lg:ml-auto">
              Four things I do well, from first idea to running in production.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {SERVICES.map(({ icon: Icon, title, text, tools }, i) => (
            <BentoReveal key={title} delay={i * 0.06} className="h-full">
              <article className="h-full rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 flex flex-col hover:border-[#3B3BFF]/50 transition-colors">
                <span className="inline-flex w-11 h-11 items-center justify-center rounded-xl bg-[#3B3BFF]/10 text-[#3B3BFF]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#0E1330]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3A3F60]">{text}</p>
                <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
                  {tools.map((t) => (
                    <span key={t} className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#F5F6FA] border border-[#DCDFEC] text-[#55597A]">{t}</span>
                  ))}
                </div>
              </article>
            </BentoReveal>
          ))}

          <BentoReveal delay={0.24} className="md:col-span-2 lg:col-span-4">
            <article className="rounded-2xl bg-[#0E1330] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-start gap-4">
                <span className="shrink-0 inline-flex w-11 h-11 items-center justify-center rounded-xl bg-[#D6F25B] text-[#0E1330]">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    Got something nobody has built yet? <span className="text-[#D6F25B]">Perfect.</span>
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-sm sm:text-base leading-relaxed text-white/75">
                    I learn fast, ship faster, and never say no to a new idea. Bring me the problem and we&apos;ll work out the how together.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => useTalkStore.getState().setOpen(true)}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#D6F25B] text-[#0E1330] hover:bg-white transition-colors px-6 py-3 text-sm font-semibold min-h-[44px]"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          </BentoReveal>
        </div>
      </div>
    </section>
  );
}
