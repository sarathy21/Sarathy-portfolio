"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { REQUEST_CHAPTERS, getChapterIndexForPath } from "@/lib/chapters";

const CHAPTER_COUNT = REQUEST_CHAPTERS.length;

/**
 * Six-chapter travelling request progress bar:
 * - On `/`, responds to scroll position across the six chapters.
 * - On internal routes, locks cleanly to the active chapter without misleading scroll progress.
 */
export function RequestProgress() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const isHome = pathname === "/";
  const routeChapterIndex = getChapterIndexForPath(pathname);

  const [homeProgress, setHomeProgress] = useState(0);

  useEffect(() => {
    if (!isHome) return;

    let frameId = 0;

    const computeScrollProgress = () => {
      const chapterElements = REQUEST_CHAPTERS.map((ch) =>
        document.getElementById(ch.id)
      );
      const hasChapterAnchors = chapterElements.every(Boolean);

      if (hasChapterAnchors) {
        const viewportAnchor = window.scrollY + window.innerHeight * 0.42;
        const tops = chapterElements.map(
          (el) => (el as HTMLElement).getBoundingClientRect().top + window.scrollY
        );

        if (viewportAnchor <= tops[0]) {
          setHomeProgress(0);
          return;
        }
        const lastIdx = tops.length - 1;
        if (viewportAnchor >= tops[lastIdx]) {
          setHomeProgress(1);
          return;
        }

        for (let i = 0; i < lastIdx; i++) {
          if (viewportAnchor >= tops[i] && viewportAnchor < tops[i + 1]) {
            const span = Math.max(tops[i + 1] - tops[i], 1);
            const localRatio = (viewportAnchor - tops[i]) / span;
            setHomeProgress((i + localRatio) / (CHAPTER_COUNT - 1));
            return;
          }
        }
      }

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setHomeProgress(0);
        return;
      }
      const ratio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      setHomeProgress(ratio);
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(computeScrollProgress);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isHome]);

  const progressRatio = isHome
    ? homeProgress
    : routeChapterIndex >= 0
    ? routeChapterIndex / (CHAPTER_COUNT - 1)
    : 0;

  const activeIndex = isHome
    ? Math.min(
        CHAPTER_COUNT - 1,
        Math.max(0, Math.round(homeProgress * (CHAPTER_COUNT - 1)))
      )
    : routeChapterIndex;

  const activeChapter =
    activeIndex >= 0 ? REQUEST_CHAPTERS[activeIndex] : undefined;

  const handleNodeClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    chapterId: string
  ) => {
    if (!isHome) return;
    const target = document.getElementById(chapterId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <aside
      aria-label="Request chapter progress"
      className="fixed bottom-3 md:bottom-4 left-0 right-0 z-40 px-3 sm:px-4 pointer-events-none"
    >
      <div className="max-w-5xl mx-auto">
        <div className="pointer-events-auto rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-sm border border-[#DCDFEC] shadow-[0_8px_28px_rgba(14,19,48,0.08)] px-3 py-2 md:px-5 md:py-2.5">
          {/* Mobile Compact Status Readout */}
          <div className="flex md:hidden items-center justify-between gap-2 px-1 mb-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A]">
              The Request
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#0E1330]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#12A064]"
              />
              {activeChapter
                ? `${activeChapter.number} — ${activeChapter.label}`
                : "Overview"}
            </span>
          </div>

          {/* Connected 6-Column Path & Nodes */}
          <div className="relative">
            {/* Horizontal Track + Travelling Lime Packet (aligned to 6 equal column centers) */}
            <div
              aria-hidden="true"
              className="relative h-4 flex items-center"
            >
              <div className="absolute left-[calc(100%/12)] right-[calc(100%/12)] h-[2px] bg-[#DCDFEC]">
                <motion.div
                  className="h-full bg-[#3B3BFF] origin-left"
                  initial={false}
                  animate={{ scaleX: progressRatio }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </div>

              {/* Six Node Dots on the Track */}
              <div className="relative z-10 w-full grid grid-cols-6 items-center">
                {REQUEST_CHAPTERS.map((chapter, index) => {
                  const isCompletedOrCurrent =
                    activeIndex >= 0 && index <= activeIndex;
                  const isCurrent = index === activeIndex;
                  return (
                    <div key={chapter.id} className="flex justify-center">
                      <span
                        className={`w-2.5 h-2.5 rounded-full border transition-colors ${
                          isCurrent
                            ? "bg-[#3B3BFF] border-[#3B3BFF]"
                            : isCompletedOrCurrent
                            ? "bg-[#3B3BFF]/25 border-[#3B3BFF]"
                            : "bg-[#FFFFFF] border-[#DCDFEC]"
                        }`}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Travelling Lime Packet */}
              {(isHome || routeChapterIndex >= 0) && (
                <div className="absolute left-[calc(100%/12)] right-[calc(100%/12)] top-1/2 -translate-y-1/2 z-20 pointer-events-none">
                  <motion.div
                    className="w-3.5 h-3.5 -translate-x-1/2 rounded-full bg-[#D6F25B] border-2 border-[#0E1330] shadow-[0_0_0_3px_rgba(214,242,91,0.45)]"
                    initial={false}
                    animate={{ left: `${progressRatio * 100}%` }}
                    style={{ position: "absolute", top: "-7px" }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </div>
              )}
            </div>

            {/* Six Interactive Chapter Links */}
            <div className="grid grid-cols-6 items-center mt-0.5">
              {REQUEST_CHAPTERS.map((chapter, index) => {
                const isCompletedOrCurrent =
                  activeIndex >= 0 && index <= activeIndex;
                const isCurrent = index === activeIndex;

                return (
                  <Link
                    key={chapter.id}
                    href={isHome ? `/#${chapter.id}` : chapter.href}
                    onClick={(e) => handleNodeClick(e, chapter.id)}
                    aria-current={isCurrent ? "step" : undefined}
                    aria-label={`Chapter ${chapter.number}: ${chapter.label}`}
                    className={`group flex items-center justify-center gap-1.5 rounded-md py-1.5 px-1 transition-colors ${
                      isCurrent
                        ? "text-[#3B3BFF] font-semibold"
                        : isCompletedOrCurrent
                        ? "text-[#0E1330]"
                        : "text-[#55597A] hover:text-[#3B3BFF]"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] md:text-[11px] ${
                        isCurrent
                          ? "text-[#3B3BFF]"
                          : isCompletedOrCurrent
                          ? "text-[#3B3BFF]/80"
                          : "text-[#55597A] group-hover:text-[#3B3BFF]"
                      }`}
                    >
                      {chapter.number}
                    </span>
                    <span className="hidden md:inline font-mono text-[11px] tracking-[0.02em] truncate">
                      {chapter.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
