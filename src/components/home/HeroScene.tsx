"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroScene() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToChapter = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 bg-[#F5F6FA] overflow-x-clip">
      <div className="request-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT — Hero Narrative & Actions */}
          <div className="lg:col-span-7">
            {/* Status Chip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                ease: EASE_OUT_EXPO,
              }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#FFFFFF] border border-[#DCDFEC] px-3.5 py-1.5 mb-7"
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#12A064]"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#0E1330]">
                OPEN TO BUILD · COIMBATORE, IN
              </span>
            </motion.div>

            {/* Headline with Lime Highlighter behind "it." */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.06,
                ease: EASE_OUT_EXPO,
              }}
              className="font-display text-[clamp(3rem,7.8vw,6.25rem)] font-bold tracking-[-0.035em] leading-[0.95] text-[#0E1330]"
            >
              <span className="block">Curiosity</span>
              <span className="block mt-1">
                started{" "}
                <span className="relative inline-block px-1.5 -mx-1">
                  <motion.span
                    aria-hidden="true"
                    initial={
                      prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }
                    }
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.55,
                      delay: prefersReducedMotion ? 0 : 0.32,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="absolute inset-x-0 bottom-1.5 md:bottom-2.5 h-[42%] bg-[#D6F25B] origin-left -z-0"
                  />
                  <span className="relative z-10">it.</span>
                </span>
              </span>
            </motion.h1>

            {/* Instrument Serif Italic Sub-line */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.14,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-4 font-serif italic text-[clamp(1.65rem,3.3vw,2.65rem)] leading-[1.12] text-[#3A3F60]"
            >
              Technology became the journey.
            </motion.p>

            {/* Introductory Copy */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.2,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-6 max-w-[52ch] text-base md:text-lg text-[#3A3F60] leading-relaxed"
            >
              I&apos;m Sarathy — exploring technology, building digital
              experiences and experimenting with AI and automation.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.26,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#curiosity"
                onClick={(e) => scrollToChapter(e, "curiosity")}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#3B3BFF] text-[#FFFFFF] px-6 py-3.5 text-sm font-medium hover:bg-[#0E1330] transition-colors"
              >
                <span>Follow the journey</span>
                <ArrowDown
                  className="w-4 h-4 group-hover:translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#build"
                onClick={(e) => scrollToChapter(e, "build")}
                className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#DCDFEC] text-[#0E1330] px-6 py-3.5 text-sm font-medium hover:border-[#3B3BFF] hover:text-[#3B3BFF] transition-colors"
              >
                <span>Selected work</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Quick Chapter Path Hint */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.34,
              }}
              className="mt-10 pt-6 border-t border-[#DCDFEC] flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#55597A]">
                GET /sarathy.me
              </span>
              <span className="font-mono text-[11px] text-[#55597A]">
                01 Curiosity → 06 Response
              </span>
              <Link
                href="/projects"
                className="font-mono text-[11px] text-[#3B3BFF] hover:underline"
              >
                6 Documented Entries →
              </Link>
            </motion.div>
          </div>

          {/* RIGHT — Arch Portrait Composition */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.75,
                delay: prefersReducedMotion ? 0 : 0.12,
                ease: EASE_OUT_EXPO,
              }}
              className="relative w-full max-w-[330px] sm:max-w-[360px] mx-auto lg:mx-0 py-6 px-4 sm:px-6"
            >
              {/* Rotated Electric-Indigo Geometric Block */}
              <div
                aria-hidden="true"
                className="absolute inset-x-8 inset-y-8 bg-[#3B3BFF] -rotate-6 rounded-[220px_220px_28px_28px]"
              />

              {/* Arch-Shaped Portrait Frame */}
              <div className="relative z-10 aspect-[4/5] w-full overflow-hidden border-2 border-[#0E1330] bg-[#FFFFFF] rounded-[220px_220px_28px_28px] shadow-[0_18px_45px_rgba(14,19,48,0.12)]">
                <Image
                  src="/profile-portrait.png"
                  alt="Portrait of Sarathy S"
                  fill
                  priority
                  sizes="(max-width: 640px) 85vw, 360px"
                  className="object-cover object-bottom scale-[1.12] origin-bottom"
                />
              </div>

              {/* Floating Chip: CLOUD */}
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { y: [0, -6, 0] }
                }
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-5 left-0 sm:-left-3 z-20 rounded-full bg-[#FFFFFF] border border-[#DCDFEC] shadow-[0_6px_18px_rgba(14,19,48,0.08)] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#0E1330]"
              >
                CLOUD
              </motion.div>

              {/* Floating Chip: FULL-STACK */}
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { y: [0, 6, 0] }
                }
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="absolute top-1/2 -translate-y-1/2 right-0 sm:-right-4 z-20 rounded-full bg-[#FFFFFF] border border-[#DCDFEC] shadow-[0_6px_18px_rgba(14,19,48,0.08)] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#3B3BFF]"
              >
                FULL-STACK
              </motion.div>

              {/* Floating Chip: AI + AUTOMATION */}
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { y: [0, -5, 0] }
                }
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.1,
                }}
                className="absolute bottom-14 left-0 sm:-left-4 z-20 rounded-full bg-[#FFFFFF] border border-[#DCDFEC] shadow-[0_6px_18px_rgba(14,19,48,0.08)] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#0E1330]"
              >
                AI + AUTOMATION
              </motion.div>

              {/* Lime STATUS 200 OK Sticker */}
              <div className="absolute -bottom-1 right-3 sm:right-0 z-20 rotate-[-3deg] rounded-lg bg-[#D6F25B] border border-[#0E1330] px-3 py-1.5 shadow-[0_6px_16px_rgba(14,19,48,0.1)]">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0E1330]">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#12A064]"
                  />
                  STATUS 200 OK
                </span>
              </div>

              {/* Dark Circular Badge with S + Rotating Ring Text */}
              <div
                aria-hidden="true"
                className="absolute -top-1 right-1 sm:-right-2 z-20 w-20 h-20 rounded-full bg-[#0E1330] text-[#FFFFFF] flex items-center justify-center shadow-[0_8px_20px_rgba(14,19,48,0.18)]"
              >
                <motion.svg
                  viewBox="0 0 100 100"
                  className="w-full h-full p-1"
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <defs>
                    <path
                      id="hero-badge-circle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    fill="#D6F25B"
                    fontSize="10.2"
                    fontFamily="var(--font-mono)"
                    letterSpacing="2.2"
                  >
                    <textPath href="#hero-badge-circle">
                      SARATHY.ME · THE REQUEST ·
                    </textPath>
                  </text>
                </motion.svg>
                <span className="absolute font-display text-xl font-bold text-[#FFFFFF]">
                  S
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
