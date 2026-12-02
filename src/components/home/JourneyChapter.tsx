"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { Reveal } from "@/components/ui/Reveal";

interface JourneyEntry {
  id: string;
  tag: string;
  period: string;
  title: string;
  subtitle: string;
  details: string;
  branch: "academic" | "build";
  current?: boolean;
}

export function JourneyChapter() {
  const { education } = usePortfolioStore();

  const academicEntries: JourneyEntry[] = education.map((edu, index) => ({
    id: `edu-${edu.id}`,
    tag: `JOURNEY ${String(index + 1).padStart(2, "0")}`,
    period: edu.year,
    title: edu.degree,
    subtitle: edu.institution,
    details: edu.details,
    branch: "academic",
    current: edu.details.toLowerCase().includes("currently"),
  }));

  const projectMilestones: JourneyEntry[] = [
    {
      id: "proj-openbot",
      tag: "BUILD ENTRY",
      period: "Completed (Personal)",
      title: "OpenBot — Multi-Agent System",
      subtitle: "Personal AI Workforce Architecture",
      details:
        "Working personal multi-agent system with orchestrator-to-agent delegation, bounded execution, and messaging notifications.",
      branch: "build",
    },
    {
      id: "proj-portfolioforge",
      tag: "BUILD ENTRY",
      period: "Live",
      title: "PortfolioForge",
      subtitle: "Resume-to-Portfolio Platform",
      details:
        "Live fullstack resume-to-portfolio builder built with Next.js, Express, AWS S3, NVIDIA Nemotron, and Supabase.",
      branch: "build",
    },
    {
      id: "proj-thirukkural",
      tag: "BUILD ENTRY",
      period: "Documented",
      title: "Thirukkural AI Chatbot",
      subtitle: "Bilingual Tamil & English Conversational AI",
      details:
        "Serverless AWS Lex + Lambda + DynamoDB + Twilio WhatsApp integration.",
      branch: "build",
    },
  ];

  const entries = [...academicEntries.slice(0, 1), ...projectMilestones, ...academicEntries.slice(1)];

  return (
    <section
      id="journey"
      className="scroll-mt-24 py-20 md:py-28 bg-[#FFFFFF] border-t border-[#DCDFEC]"
    >
      <div className="request-container">
        {/* Chapter Header */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#DCDFEC]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#3B3BFF]/10 text-[#3B3BFF]">
              05
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55597A]">
              Journey — Timeline Log
            </span>
          </div>
          <Link
            href="/journey"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>Open full timeline</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="pt-12 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.06] text-[#0E1330]">
              Education &amp; project{" "}
              <span className="font-serif italic font-normal text-[#3B3BFF]">
                checkpoints.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed">
              Verified academic progression and documented project entries in a
              structured log view.
            </p>
          </Reveal>
        </div>

        {/* Git-Log-Inspired Journey Timeline (explicitly labeled as Journey Entries) */}
        <div className="relative pl-7 sm:pl-10 space-y-5">
          {/* Branch Rail */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-[2px] bg-[#DCDFEC]"
          />

          {entries.map((entry, idx) => (
            <Reveal
              key={entry.id}
              delay={Math.min(idx * 0.05, 0.25)}
              className="relative"
            >
              {/* Node Dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[23px] sm:-left-[31px] top-6 w-3.5 h-3.5 rounded-full border-2 ${
                  entry.current
                    ? "bg-[#12A064] border-[#12A064] shadow-[0_0_0_4px_rgba(18,160,100,0.16)]"
                    : entry.branch === "build"
                    ? "bg-[#D6F25B] border-[#0E1330]"
                    : "bg-[#FFFFFF] border-[#3B3BFF]"
                }`}
              />

              <div className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] hover:border-[#3B3BFF]/50 transition-colors p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-[#FFFFFF] border border-[#DCDFEC] text-[#3B3BFF]">
                      {entry.tag}
                    </span>
                    <span className="font-mono text-[11px] text-[#55597A]">
                      branch: {entry.branch}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#0E1330]">
                    {entry.period}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0E1330]">
                  {entry.title}
                </h3>
                <div className="text-sm font-medium text-[#3A3F60] mt-0.5">
                  {entry.subtitle}
                </div>
                <p className="text-sm text-[#55597A] mt-2 leading-relaxed">
                  {entry.details}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
