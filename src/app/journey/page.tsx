"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";

interface TimelineItem {
  id: string;
  tag: string;
  period: string;
  title: string;
  place: string;
  summary: string;
  expandedContext: string;
  isLatest?: boolean;
  kind: "Academic" | "Build";
}

export default function JourneyPage() {
  const { education } = usePortfolioStore();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "edu-1": true,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const academicItems: TimelineItem[] = education.map((edu, idx) => ({
    id: `edu-${edu.id}`,
    tag: `JOURNEY ${String(idx + 1).padStart(2, "0")}`,
    period: edu.year,
    title: edu.degree,
    place: edu.institution,
    summary: edu.details,
    expandedContext:
      idx === 0
        ? "Latest verified academic milestone: pursuing postgraduate computer applications with focus on cloud computing and artificial intelligence."
        : `Verified academic milestone recorded in portfolio store (${edu.year}).`,
    isLatest: idx === 0,
    kind: "Academic",
  }));

  const buildItems: TimelineItem[] = [
    {
      id: "build-openbot",
      tag: "BUILD MILESTONE",
      period: "Completed (Personal)",
      title: "OpenBot — Multi-Agent System",
      place: "Personal Cloud-Hosted Agent System",
      summary:
        "Working personal multi-agent orchestration system with strict execution bounds and messaging notifications.",
      expandedContext:
        "Completed for private personal workflows, routing bounded multi-step tasks across specialized agents inside a personal cloud environment.",
      kind: "Build",
    },
    {
      id: "build-portfolioforge",
      tag: "BUILD MILESTONE",
      period: "Live",
      title: "PortfolioForge",
      place: "Resume-to-Portfolio Platform",
      summary:
        "Completed and live AI-powered resume-to-portfolio builder using Next.js, Express, AWS S3, NVIDIA Nemotron, and Supabase.",
      expandedContext:
        "Converts PDF resumes into customizable, editable multi-template web portfolios with visual editing and AI Copilot.",
      kind: "Build",
    },
    {
      id: "build-thirukkural",
      tag: "BUILD MILESTONE",
      period: "Documented",
      title: "Thirukkural AI Chatbot",
      place: "AWS Serverless + WhatsApp",
      summary:
        "Bilingual Tamil & English conversational AI built on Amazon Lex, AWS Lambda, DynamoDB, API Gateway, and Twilio.",
      expandedContext:
        "Demonstrates connecting classical Tamil literature with serverless AWS architecture.",
      kind: "Build",
    },
  ];

  const items: TimelineItem[] = [
    ...academicItems.slice(0, 1),
    ...buildItems,
    ...academicItems.slice(1),
  ];

  return (
    <PageTransition>
      <main>
        {/* Header */}
        <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-[#F5F6FA]">
          <div className="request-container">
            <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <MetadataLabel accent>
                <span>05</span>
                <span className="text-[#DCDFEC]">/</span>
                <span className="text-[#55597A]">Journey — Timeline</span>
              </MetadataLabel>
              <MetadataLabel>Academic &amp; Build Milestones</MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <Reveal delay={0.05}>
              <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold tracking-[-0.03em] leading-[1.03] text-[#0E1330] max-w-4xl">
                Milestones along{" "}
                <span className="font-serif italic font-normal text-[#3B3BFF]">
                  the journey.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[58ch] text-base md:text-lg text-[#3A3F60] leading-relaxed">
                A chronological log of verified education records and documented
                project milestones — select any entry to inspect additional
                context.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Detailed Expandable Timeline */}
        <section className="py-12 md:py-20 bg-[#F5F6FA]">
          <div className="request-container">
            <div className="relative pl-7 sm:pl-10 space-y-5">
              <div
                aria-hidden="true"
                className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-[2px] bg-[#DCDFEC]"
              />

              {items.map((item, idx) => {
                const expanded = Boolean(expandedIds[item.id]);
                return (
                  <Reveal
                    key={item.id}
                    delay={Math.min(idx * 0.05, 0.25)}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[23px] sm:-left-[31px] top-6 w-3.5 h-3.5 rounded-full border-2 ${
                        item.isLatest
                          ? "bg-[#12A064] border-[#12A064] shadow-[0_0_0_4px_rgba(18,160,100,0.2)]"
                          : item.kind === "Build"
                          ? "bg-[#D6F25B] border-[#0E1330]"
                          : "bg-[#FFFFFF] border-[#3B3BFF]"
                      }`}
                    />

                    <div
                      className={`rounded-2xl border transition-colors p-5 sm:p-6 ${
                        item.isLatest
                          ? "bg-[#FFFFFF] border-[#12A064]/60 shadow-[0_10px_28px_rgba(18,160,100,0.08)]"
                          : "bg-[#FFFFFF] border-[#DCDFEC] hover:border-[#3B3BFF]/50"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={expanded}
                        className="w-full text-left flex flex-col gap-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-[#F5F6FA] border border-[#DCDFEC] text-[#3B3BFF]">
                              {item.tag}
                            </span>
                            {item.isLatest && (
                              <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-[#D6F25B] text-[#0E1330] font-semibold">
                                Latest Verified Milestone
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-[#0E1330] font-medium">
                              {item.period}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#55597A] transition-transform ${
                                expanded ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                        </div>

                        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0E1330]">
                          {item.title}
                        </h2>
                        <div className="text-sm font-medium text-[#3A3F60]">
                          {item.place}
                        </div>
                        <p className="text-sm text-[#55597A] leading-relaxed">
                          {item.summary}
                        </p>
                      </button>

                      {expanded && (
                        <div className="mt-4 pt-4 border-t border-[#DCDFEC] text-sm text-[#3A3F60] leading-relaxed">
                          {item.expandedContext}
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
