"use client";

import Link from "next/link";
import { ArrowUpRight, Terminal } from "lucide-react";
import { LAB_ENTRIES, type LabEntry, type LabStatusLabel } from "@/data/lab";
import { BentoReveal } from "@/components/curiosity/CuriosityNarrative";

const LAB_STATUS_STYLES: Record<LabStatusLabel, string> = {
  Evolving: "bg-[#3B3BFF]/10 text-[#3B3BFF] border-[#3B3BFF]/30",
  "Foundation implemented":
    "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/30",
  Experimental: "bg-[#D6F25B]/55 text-[#0E1330] border-[#0E1330]/25",
  Exploring: "bg-[#F5F6FA] text-[#55597A] border-[#DCDFEC]",
  "Hands-on exploration": "bg-[#FFFFFF] text-[#3A3F60] border-[#DCDFEC]",
};

function LabStatusBadge({ status }: { status: LabStatusLabel }) {
  return (
    <span
      className={`inline-flex items-center font-mono text-[10px] uppercase tracking-[0.11em] px-2.5 py-0.5 rounded-full border shrink-0 ${LAB_STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}

/** Featured prominent experiment card (LAB 01 — Multi-Agent Systems). */
function FeaturedLabCard({ entry }: { entry: LabEntry }) {
  return (
    <BentoReveal delay={0.04} className="md:col-span-2 lg:col-span-7 flex">
      <article className="w-full h-full rounded-2xl bg-[#FFFFFF] border border-[#0E1330]/15 p-5 sm:p-6 lg:p-7 flex flex-col justify-between shadow-[0_4px_20px_rgba(14,19,48,0.04)] hover:border-[#3B3BFF]/45 hover:shadow-[0_14px_34px_rgba(14,19,48,0.08)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 transition-[border-color,box-shadow,transform] duration-300 ease-out">
        <div>
          <div className="rounded-xl bg-[#0E1330] text-[#F5F6FA] px-3.5 py-2.5 mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Terminal
                className="w-3.5 h-3.5 text-[#D6F25B] shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] text-[#F5F6FA]">
                {entry.code}
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D6F25B]">
              Active Workbench
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
            <span className="font-mono text-xs font-semibold text-[#3B3BFF]">
              {entry.number}
            </span>
            <LabStatusBadge status={entry.status} />
          </div>

          <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.1] text-[#0E1330]">
            {entry.title}
          </h3>

          <p className="mt-1.5 font-mono text-xs text-[#3A3F60]">
            <span className="text-[#55597A]">{entry.featuredLabel}:</span>{" "}
            <span className="text-[#0E1330] font-semibold">
              {entry.featuredSubject}
            </span>
          </p>

          <p className="mt-3 text-sm sm:text-[0.9375rem] text-[#3A3F60] leading-[1.66] max-w-[58ch]">
            {entry.description}
          </p>

          {entry.pipelineMotif ? (
            <div className="mt-4 rounded-xl bg-[#F5F6FA] border border-[#DCDFEC] px-3.5 py-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.11em] text-[#55597A]">
                Explored Pattern
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[#0E1330] leading-relaxed">
                {entry.pipelineMotif}
              </div>
            </div>
          ) : null}

          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
            {entry.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2 text-xs sm:text-[13px] text-[#3A3F60] leading-snug"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 w-1.5 h-1.5 bg-[#D6F25B] border border-[#0E1330]/30 shrink-0"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 pt-4 border-t border-[#DCDFEC] flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap gap-1.5">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#F5F6FA] border border-[#DCDFEC] text-[#55597A]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="font-mono text-[10px] text-[#55597A] leading-snug">
              {entry.truthNote}
            </p>
          </div>

          {entry.verifiedLink ? (
            <Link
              href={entry.verifiedLink.href}
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#3B3BFF] hover:text-[#0E1330] transition-colors shrink-0 min-h-[36px]"
            >
              <span>{entry.verifiedLink.label}</span>
              <ArrowUpRight
                className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </div>
      </article>
    </BentoReveal>
  );
}

const LAB_GRID_SPANS: Record<string, string> = {
  "lab-02": "md:col-span-1 lg:col-span-5",
  "lab-03": "md:col-span-1 lg:col-span-6",
  "lab-04": "md:col-span-1 lg:col-span-3",
  "lab-05": "md:col-span-1 lg:col-span-3",
};

/** Supporting medium and compact workshop cards for LAB 02 through LAB 05. */
function LabCard({ entry, index }: { entry: LabEntry; index: number }) {
  const spanClass = LAB_GRID_SPANS[entry.id] ?? "md:col-span-1 lg:col-span-4";
  const isCompactTrack = entry.id === "lab-04" || entry.id === "lab-05";

  return (
    <BentoReveal
      delay={Math.min(0.08 + index * 0.04, 0.24)}
      className={`flex ${spanClass}`}
    >
      <article
        className={`w-full h-full rounded-2xl border p-5 sm:p-6 flex flex-col justify-between transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${
          isCompactTrack
            ? "bg-[#F5F6FA] border-[#DCDFEC] shadow-[0_2px_10px_rgba(14,19,48,0.025)] hover:border-[#3B3BFF]/40 hover:shadow-[0_10px_28px_rgba(14,19,48,0.06)]"
            : "bg-[#FFFFFF] border-[#DCDFEC] shadow-[0_2px_10px_rgba(14,19,48,0.03)] hover:border-[#3B3BFF]/45 hover:shadow-[0_12px_30px_rgba(14,19,48,0.06)]"
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-xs font-semibold text-[#3B3BFF]">
              {entry.number}
            </span>
            <LabStatusBadge status={entry.status} />
          </div>

          <h3
            className={`font-display font-bold tracking-[-0.02em] leading-[1.14] text-[#0E1330] ${
              isCompactTrack
                ? "text-lg sm:text-xl"
                : "text-xl sm:text-[1.35rem]"
            }`}
          >
            {entry.title}
          </h3>

          <p className="mt-1 font-mono text-[11px] leading-snug text-[#55597A]">
            {entry.featuredLabel}:{" "}
            <span className="text-[#0E1330] font-medium">
              {entry.featuredSubject}
            </span>
          </p>

          <p
            className={`mt-2.5 text-[#3A3F60] leading-[1.62] ${
              isCompactTrack
                ? "text-[13px] sm:text-sm"
                : "text-sm sm:text-[0.9375rem]"
            }`}
          >
            {entry.description}
          </p>

          {entry.pipelineMotif ? (
            <div className="mt-3.5 rounded-xl bg-[#F5F6FA] border border-[#DCDFEC] px-3 py-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.11em] text-[#55597A]">
                {entry.code}
              </div>
              <p className="mt-0.5 font-mono text-[11px] leading-relaxed text-[#0E1330]">
                {entry.pipelineMotif}
              </p>
            </div>
          ) : null}

          <ul
            className={`mt-3.5 grid grid-cols-1 gap-y-1.5 ${
              entry.id === "lab-03" ? "sm:grid-cols-2 sm:gap-x-4" : ""
            }`}
          >
            {entry.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2 text-xs text-[#3A3F60] leading-snug"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 w-1.5 h-1.5 bg-[#3B3BFF]/45 shrink-0"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 pt-3.5 border-t border-[#DCDFEC] space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className={`font-mono text-[10px] px-2 py-0.5 rounded-full border text-[#55597A] ${
                  isCompactTrack
                    ? "bg-[#FFFFFF] border-[#DCDFEC]"
                    : "bg-[#F5F6FA] border-[#DCDFEC]"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="font-mono text-[10px] text-[#55597A] leading-snug">
            {entry.truthNote}
          </p>
        </div>
      </article>
    </BentoReveal>
  );
}

/** Shared asymmetric 5-card bento grid sourced from LAB_ENTRIES. */
export function LabBentoGrid() {
  const [featuredLab, ...remainingLabs] = LAB_ENTRIES;

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch"
      aria-label="Lab experiments workbench"
    >
      {featuredLab ? <FeaturedLabCard entry={featuredLab} /> : null}

      {remainingLabs.map((entry, idx) => (
        <LabCard key={entry.id} entry={entry} index={idx} />
      ))}
    </div>
  );
}
