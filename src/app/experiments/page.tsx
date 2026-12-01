"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";

const statusBadgeStyle: Record<string, string> = {
  "In progress": "bg-[#3B3BFF]/10 text-[#3B3BFF] border-[#3B3BFF]/25",
  Prototype: "bg-[#D6F25B]/60 text-[#0E1330] border-[#0E1330]/20",
  Completed: "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/25",
  Exploring: "bg-[#F5F6FA] text-[#55597A] border-[#DCDFEC]",
};

export default function ExperimentsPage() {
  const { experiments } = usePortfolioStore();
  const [selectedId, setSelectedId] = useState<string>(
    experiments[0]?.id ?? "exp-1"
  );

  const activePrototypes = experiments.filter(
    (e) =>
      !e.isPlaceholder &&
      (e.status === "In progress" ||
        e.status === "Prototype" ||
        e.status === "Completed")
  );
  const conceptualExplorations = experiments.filter(
    (e) => e.isPlaceholder || e.status === "Exploring"
  );

  const activeNote =
    experiments.find((e) => e.id === selectedId) ?? experiments[0];

  return (
    <PageTransition>
      <main>
        {/* Header */}
        <section
          className="pt-28 pb-14 md:pt-36 md:pb-18 bg-[#FFFFFF] border-b border-[#DCDFEC]"
          style={{
            backgroundImage:
              "radial-gradient(#DCDFEC 1.25px, transparent 1.25px)",
            backgroundSize: "22px 22px",
          }}
        >
          <div className="request-container">
            <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-[#FFFFFF]/90 px-3 py-1 rounded-full border border-[#DCDFEC] w-fit">
              <MetadataLabel accent>
                <span>03</span>
                <span className="text-[#DCDFEC]">/</span>
                <span className="text-[#55597A]">Lab — Experiments</span>
              </MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <Reveal delay={0.05} className="lg:col-span-6 space-y-5">
                <div className="rounded-3xl bg-[#FFFFFF] border border-[#DCDFEC] p-6 sm:p-8">
                  <h1 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold tracking-[-0.03em] leading-[1.03] text-[#0E1330]">
                    Notes from{" "}
                    <span className="font-serif italic font-normal text-[#3B3BFF]">
                      the lab.
                    </span>
                  </h1>
                  <p className="mt-4 text-sm md:text-base text-[#3A3F60] leading-relaxed">
                    Curiosity beyond finished projects — separating active
                    prototypes from conceptual explorations.
                  </p>
                  <div className="mt-6">
                    <Link
                      href="/#lab"
                      className="inline-flex items-center gap-2 font-mono text-xs text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Back to Homepage Lab Chapter</span>
                    </Link>
                  </div>
                </div>
              </Reveal>

              {/* Static Terminal Note Viewer */}
              {activeNote && (
                <Reveal delay={0.1} className="lg:col-span-6">
                  <div className="rounded-3xl bg-[#0E1330] text-[#F5F6FA] border border-[#0E1330] overflow-hidden shadow-[0_18px_42px_rgba(14,19,48,0.14)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-[#FFFFFF]/10">
                      <div className="flex items-center gap-2">
                        <Terminal
                          className="w-4 h-4 text-[#D6F25B]"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs">
                          lab://{activeNote.index.toLowerCase()}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded bg-[#FFFFFF]/10 text-[#D6F25B]">
                        Static Note · No Live Execution
                      </span>
                    </div>
                    <div className="p-6 font-mono text-xs sm:text-sm space-y-3">
                      <div>
                        <span className="text-[#12A064]">$</span>{" "}
                        <span className="text-[#D6F25B]">cat</span>{" "}
                        <span>{activeNote.id}.md</span>
                      </div>
                      <div className="rounded-xl bg-[#FFFFFF]/5 border border-[#FFFFFF]/10 p-4 space-y-2">
                        <div className="text-[#D6F25B]">
                          {activeNote.title}
                        </div>
                        <p className="font-sans text-sm text-[#DCDFEC] leading-relaxed">
                          {activeNote.summary}
                        </p>
                        <div className="pt-1 text-[11px] text-[#DCDFEC]/75">
                          status: {activeNote.status} · category:{" "}
                          {activeNote.category}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>

        {/* Active / Prototype Experiments */}
        <section className="py-14 md:py-18 bg-[#F5F6FA]">
          <div className="request-container">
            <Reveal className="mb-8">
              <MetadataLabel accent className="mb-2 block">
                01 / Active &amp; Prototype Experiments
              </MetadataLabel>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1330]">
                Hands-on Prototypes &amp; In-Progress Work
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {activePrototypes.map((item, idx) => {
                const selected = item.id === activeNote?.id;
                return (
                  <Reveal key={item.id} delay={idx * 0.06}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      aria-pressed={selected}
                      className={`w-full h-full text-left rounded-2xl border p-6 transition-colors flex flex-col justify-between gap-4 ${
                        selected
                          ? "bg-[#FFFFFF] border-[#3B3BFF] shadow-[0_10px_28px_rgba(59,59,255,0.08)]"
                          : "bg-[#FFFFFF] border-[#DCDFEC] hover:border-[#3B3BFF]/50"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <MetadataLabel accent>{item.index}</MetadataLabel>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full border ${
                              statusBadgeStyle[item.status]
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-[#55597A] mb-1.5">
                          {item.category}
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#0E1330]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-[#3A3F60] leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-[#3B3BFF]">
                        Inspect note ↑
                      </span>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Conceptual Explorations */}
        <section className="py-14 md:py-18 bg-[#FFFFFF] border-t border-[#DCDFEC]">
          <div className="request-container">
            <Reveal className="mb-8">
              <MetadataLabel className="mb-2 block">
                02 / Conceptual Explorations
              </MetadataLabel>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1330]">
                Exploratory Tracks &amp; Open Notes
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {conceptualExplorations.map((item, idx) => {
                const selected = item.id === activeNote?.id;
                return (
                  <Reveal key={item.id} delay={idx * 0.06}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      aria-pressed={selected}
                      className={`w-full h-full text-left rounded-2xl border p-6 transition-colors flex flex-col justify-between gap-4 ${
                        selected
                          ? "bg-[#F5F6FA] border-[#3B3BFF]"
                          : "bg-[#F5F6FA] border-[#DCDFEC] hover:border-[#3B3BFF]/50"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <MetadataLabel>{item.index}</MetadataLabel>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full border ${
                              statusBadgeStyle[item.status]
                            }`}
                          >
                            {item.isPlaceholder ? "Placeholder" : item.status}
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-[#55597A] mb-1.5">
                          {item.category}
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#0E1330]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-[#3A3F60] leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-[#55597A]">
                        Inspect note ↑
                      </span>
                    </button>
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
