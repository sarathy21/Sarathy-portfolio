"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Terminal } from "lucide-react";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { Reveal } from "@/components/ui/Reveal";

const statusBadgeStyle: Record<string, string> = {
  "In progress": "bg-[#3B3BFF]/10 text-[#3B3BFF] border-[#3B3BFF]/25",
  Prototype: "bg-[#D6F25B]/60 text-[#0E1330] border-[#0E1330]/20",
  Exploring: "bg-[#F5F6FA] text-[#55597A] border-[#DCDFEC]",
  Completed: "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/25",
};

export function LabChapter() {
  const { experiments } = usePortfolioStore();
  const [selectedId, setSelectedId] = useState<string>(
    experiments[0]?.id ?? "exp-1"
  );

  const activeExperiment =
    experiments.find((e) => e.id === selectedId) ?? experiments[0];

  return (
    <section
      id="lab"
      className="scroll-mt-24 py-20 md:py-28 bg-[#FFFFFF] border-t border-[#DCDFEC]"
      style={{
        backgroundImage:
          "radial-gradient(#DCDFEC 1.25px, transparent 1.25px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="request-container">
        {/* Chapter Header */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#DCDFEC] bg-[#FFFFFF]/90 px-4 -mx-4 rounded-xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#3B3BFF]/10 text-[#3B3BFF]">
              03
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55597A]">
              Lab — Experiments &amp; AI Exploration
            </span>
          </div>
          <Link
            href="/experiments"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>Enter full lab</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Asymmetric Intro + Selectable Experiment Notes */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal className="bg-[#FFFFFF] border border-[#DCDFEC] rounded-2xl p-6">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.08] text-[#0E1330]">
                Curiosity tested in{" "}
                <span className="font-serif italic font-normal text-[#3B3BFF]">
                  small prototypes.
                </span>
              </h2>
              <p className="mt-3 text-sm md:text-base text-[#3A3F60] leading-relaxed">
                Notes from multi-agent orchestration, bilingual AI retrieval,
                cloud workflows, and approval-first automation.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="space-y-2.5">
              {experiments.slice(0, 5).map((exp) => {
                const selected = exp.id === activeExperiment?.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setSelectedId(exp.id)}
                    aria-pressed={selected}
                    className={`w-full text-left rounded-2xl border p-4 transition-colors ${
                      selected
                        ? "bg-[#FFFFFF] border-[#3B3BFF] shadow-[0_6px_20px_rgba(59,59,255,0.08)]"
                        : "bg-[#FFFFFF]/90 border-[#DCDFEC] hover:border-[#3B3BFF]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <span className="font-mono text-[11px] font-semibold text-[#3B3BFF]">
                        {exp.index}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 rounded-full border ${
                          statusBadgeStyle[exp.status] ??
                          statusBadgeStyle.Exploring
                        }`}
                      >
                        {exp.status}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#0E1330]">
                      {exp.title}
                    </div>
                  </button>
                );
              })}
            </Reveal>
          </div>

          {/* Right: Irregular Terminal-Style Inspection Panels */}
          <div className="lg:col-span-7 space-y-6">
            {activeExperiment && (
              <Reveal delay={0.1}>
                <div className="rounded-3xl bg-[#0E1330] text-[#F5F6FA] border border-[#0E1330] overflow-hidden shadow-[0_18px_42px_rgba(14,19,48,0.14)]">
                  {/* Terminal Title Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#FFFFFF]/10 bg-[#0E1330]">
                    <div className="flex items-center gap-2.5">
                      <Terminal
                        className="w-4 h-4 text-[#D6F25B]"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-[#F5F6FA]">
                        lab-note://{activeExperiment.index.toLowerCase()}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded bg-[#FFFFFF]/10 text-[#D6F25B]">
                      Static Note · Not Live Runtime
                    </span>
                  </div>

                  {/* Terminal Output */}
                  <div className="p-6 sm:p-7 font-mono text-xs sm:text-sm space-y-4 leading-relaxed">
                    <div>
                      <span className="text-[#12A064]">$</span>{" "}
                      <span className="text-[#D6F25B]">inspect</span>{" "}
                      <span className="text-[#F5F6FA]">
                        --topic &quot;{activeExperiment.category}&quot;
                      </span>
                    </div>

                    <div className="rounded-xl bg-[#FFFFFF]/5 border border-[#FFFFFF]/10 p-4 space-y-2.5">
                      <div className="text-[#D6F25B]">
                        # {activeExperiment.title}
                      </div>
                      <p className="text-[#DCDFEC] font-sans text-sm leading-relaxed">
                        {activeExperiment.summary}
                      </p>
                      <div className="pt-2 flex flex-wrap gap-4 text-[11px] text-[#DCDFEC]/80">
                        <span>status: {activeExperiment.status}</span>
                        <span>·</span>
                        <span>category: {activeExperiment.category}</span>
                      </div>
                    </div>

                    <div className="text-[11px] text-[#DCDFEC]/65">
                      [note] Static documentation record of an active concept or
                      prototype; no live external execution claimed.
                    </div>
                  </div>
                </div>
              </Reveal>
            )}

            {/* Offset Secondary Lab Card */}
            <Reveal delay={0.16} className="sm:ml-8">
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-1">
                    Lab Archive &amp; Open Explorations
                  </div>
                  <p className="text-sm text-[#3A3F60]">
                    View all {experiments.length} documented experiment tracks
                    and placeholder slots.
                  </p>
                </div>
                <Link
                  href="/experiments"
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#3B3BFF] text-[#FFFFFF] hover:bg-[#0E1330] transition-colors px-4 py-2 text-xs font-mono uppercase tracking-[0.08em]"
                >
                  <span>All Lab Notes</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
