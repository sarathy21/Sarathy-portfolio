"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface LimeHighlightProps {
  children: React.ReactNode;
  delay?: number;
}

/** Sharp rectangular lime-green highlighter block positioned directly behind text. */
export function LimeHighlight({ children, delay = 0 }: LimeHighlightProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <span className="relative inline-block px-[0.22em] align-baseline">
      <motion.span
        aria-hidden="true"
        initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.48,
          delay: prefersReducedMotion ? 0 : delay,
          ease: EASE_OUT_EXPO,
        }}
        className="absolute inset-x-0 inset-y-[0.06em] bg-[#D6F25B] origin-left z-0"
      />
      <span className="relative z-10 text-[#0E1330]">{children}</span>
    </span>
  );
}

interface BentoRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/** Lightweight viewport reveal tailored for asymmetric multi-row bento items. */
export function BentoReveal({
  children,
  delay = 0,
  className,
}: BentoRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.55,
        delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StoryCard {
  id: string;
  heading: React.ReactNode;
  body: React.ReactNode;
  gridClass: string;
  cardClass: string;
  headingClass: string;
  bodyClass: string;
  featuredNote?: string;
}

const STORY_CARDS: StoryCard[] = [
  {
    id: "the-beginning",
    heading: "The Beginning",
    body: (
      <>
        While others were learning to use computer software, I was more
        interested in understanding how computers actually worked behind the
        screen.
      </>
    ),
    gridClass:
      "md:col-start-1 md:row-start-1 lg:col-start-1 lg:col-span-3 lg:row-start-1",
    cardClass:
      "bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 shadow-[0_2px_10px_rgba(14,19,48,0.03)] hover:border-[#3B3BFF]/40 hover:shadow-[0_10px_28px_rgba(14,19,48,0.06)]",
    headingClass:
      "font-display text-lg lg:text-[1.2rem] font-bold tracking-[-0.02em] leading-[1.15] text-[#0E1330]",
    bodyClass: "mt-3 text-sm lg:text-[0.9375rem] leading-[1.65] text-[#3A3F60]",
  },
  {
    id: "hardware-first",
    heading: (
      <>
        <LimeHighlight delay={0.14}>HARDWARE</LimeHighlight>{" "}
        <span className="font-serif italic font-normal text-[#0E1330]">
          First
        </span>
      </>
    ),
    body: (
      <>
        Before diving deep into software, I wanted to understand the machine
        itself. Hardware became my starting point — learning what makes a
        computer work, component by component.
      </>
    ),
    gridClass:
      "md:col-start-2 md:row-start-1 md:row-span-2 lg:col-start-4 lg:col-span-5 lg:row-start-1 lg:row-span-2",
    cardClass:
      "bg-[#F5F6FA] border border-[#0E1330]/15 p-5 sm:p-6 lg:p-7 shadow-[0_4px_20px_rgba(14,19,48,0.04)] hover:border-[#3B3BFF]/45 hover:shadow-[0_14px_34px_rgba(14,19,48,0.08)]",
    headingClass:
      "font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#0E1330]",
    bodyClass:
      "mt-4 lg:mt-5 text-[0.9375rem] sm:text-base lg:text-[1.125rem] leading-[1.68] text-[#3A3F60]",
    featuredNote: "Component by component",
  },
  {
    id: "troubleshooting-days",
    heading: "The Troubleshooting Days",
    body: (
      <>
        Before the internet became part of everyone&apos;s everyday routine, I
        spent hours exploring{" "}
        <LimeHighlight delay={0.18}>CONTROL PANEL</LimeHighlight>, adjusting
        system settings and troubleshooting computer problems.
      </>
    ),
    gridClass:
      "md:col-start-1 md:row-start-2 lg:col-start-9 lg:col-span-4 lg:row-start-1",
    cardClass:
      "bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 shadow-[0_2px_10px_rgba(14,19,48,0.03)] hover:border-[#3B3BFF]/40 hover:shadow-[0_10px_28px_rgba(14,19,48,0.06)]",
    headingClass:
      "font-display text-lg lg:text-[1.22rem] font-bold tracking-[-0.02em] leading-[1.15] text-[#0E1330]",
    bodyClass: "mt-3 text-sm lg:text-[0.9375rem] leading-[1.64] text-[#3A3F60]",
  },
  {
    id: "curiosity-passion",
    heading: (
      <>
        Curiosity{" "}
        <span className="font-serif italic font-normal text-[#0E1330]">
          Became Passion
        </span>
      </>
    ),
    body: (
      <>
        What started as simply exploring computers gradually became something
        more. I wasn&apos;t just using technology anymore; I wanted to
        understand it.
      </>
    ),
    gridClass:
      "md:col-start-1 md:row-start-3 lg:col-start-1 lg:col-span-3 lg:row-start-2",
    cardClass:
      "bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 shadow-[0_2px_10px_rgba(14,19,48,0.03)] hover:border-[#3B3BFF]/40 hover:shadow-[0_10px_28px_rgba(14,19,48,0.06)]",
    headingClass:
      "font-display text-xl lg:text-[1.3rem] font-bold tracking-[-0.02em] leading-[1.14] text-[#0E1330]",
    bodyClass: "mt-3 text-sm lg:text-[0.9375rem] leading-[1.64] text-[#3A3F60]",
  },
  {
    id: "beyond-computer",
    heading: "Beyond the Computer",
    body: (
      <>
        That curiosity took me into{" "}
        <LimeHighlight delay={0.2}>NETWORKING</LimeHighlight>, server
        management, Linux, hosting and eventually{" "}
        <LimeHighlight delay={0.26}>CLOUD</LimeHighlight> computing —
        discovering how systems connect, communicate and operate.
      </>
    ),
    gridClass:
      "md:col-start-2 md:row-start-3 lg:col-start-9 lg:col-span-4 lg:row-start-2",
    cardClass:
      "bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 shadow-[0_2px_10px_rgba(14,19,48,0.03)] hover:border-[#3B3BFF]/40 hover:shadow-[0_10px_28px_rgba(14,19,48,0.06)]",
    headingClass:
      "font-display text-lg lg:text-[1.22rem] font-bold tracking-[-0.02em] leading-[1.15] text-[#0E1330]",
    bodyClass: "mt-3 text-sm lg:text-[0.9375rem] leading-[1.64] text-[#3A3F60]",
  },
  {
    id: "unexpected-discovery",
    heading: (
      <>
        An Unexpected{" "}
        <span className="font-serif italic font-normal text-[#0E1330]">
          Discovery
        </span>
      </>
    ),
    body: (
      <>
        Along the way, I discovered another side of myself: working with AI. I
        wasn&apos;t satisfied with simply asking questions; I started exploring{" "}
        <LimeHighlight delay={0.22}>AI AGENTS</LimeHighlight>, automation and
        AI-assisted development.
      </>
    ),
    gridClass:
      "md:col-span-2 md:row-start-4 lg:col-start-1 lg:col-span-5 lg:row-start-3",
    cardClass:
      "bg-[#F5F6FA] border border-[#0E1330]/15 p-5 sm:p-6 lg:p-7 shadow-[0_4px_20px_rgba(14,19,48,0.04)] hover:border-[#3B3BFF]/45 hover:shadow-[0_14px_34px_rgba(14,19,48,0.08)]",
    headingClass:
      "font-display text-2xl lg:text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.1] text-[#0E1330]",
    bodyClass:
      "mt-3.5 text-[0.9375rem] sm:text-base leading-[1.68] text-[#3A3F60]",
    featuredNote: "AI agents & automation",
  },
  {
    id: "exploring-to-building",
    heading: (
      <>
        From Exploring to <LimeHighlight delay={0.28}>BUILDING</LimeHighlight>
      </>
    ),
    body: (
      <>
        I began connecting these interests — using technology, AI and automation
        to experiment with ideas and turn them into working projects.
      </>
    ),
    gridClass:
      "md:col-start-1 md:row-start-5 lg:col-start-6 lg:col-span-4 lg:row-start-3",
    cardClass:
      "bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 shadow-[0_2px_10px_rgba(14,19,48,0.03)] hover:border-[#3B3BFF]/40 hover:shadow-[0_10px_28px_rgba(14,19,48,0.06)]",
    headingClass:
      "font-display text-lg lg:text-[1.22rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#0E1330]",
    bodyClass: "mt-3 text-sm lg:text-[0.9375rem] leading-[1.65] text-[#3A3F60]",
  },
  {
    id: "still-exploring",
    heading: (
      <span className="font-serif italic font-normal text-[#0E1330]">
        Still Exploring
      </span>
    ),
    body: (
      <>
        Today, I&apos;m still learning, experimenting and building. I don&apos;t
        see technology as something to simply use, but as something to
        understand, challenge and create with.
      </>
    ),
    gridClass:
      "md:col-start-2 md:row-start-5 lg:col-start-10 lg:col-span-3 lg:row-start-3",
    cardClass:
      "bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 shadow-[0_2px_10px_rgba(14,19,48,0.03)] hover:border-[#3B3BFF]/40 hover:shadow-[0_10px_28px_rgba(14,19,48,0.06)]",
    headingClass:
      "font-display text-[1.45rem] lg:text-[1.6rem] tracking-[-0.015em] leading-[1.12] text-[#0E1330]",
    bodyClass: "mt-3 text-sm lg:text-[0.9375rem] leading-[1.64] text-[#3A3F60]",
  },
];

/** Oversized editorial highlighter statement introducing the Curiosity arc. */
export function CuriosityStatement({
  className = "pt-10 pb-10 md:pt-12 md:pb-12",
}: {
  className?: string;
}) {
  return (
    <Reveal delay={0.05} className={className}>
      <h2 className="font-display text-[clamp(2.15rem,5.4vw,4.5rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#0E1330] max-w-5xl">
        Before software,
        <br />
        <LimeHighlight delay={0.12}>HARDWARE</LimeHighlight> came first.
        <br />
        From <LimeHighlight delay={0.22}>CURIOSITY</LimeHighlight> to{" "}
        <LimeHighlight delay={0.3}>CLOUD</LimeHighlight>
        <br className="hidden sm:block" /> and{" "}
        <LimeHighlight delay={0.38}>BUILDING</LimeHighlight> with AI.
      </h2>
    </Reveal>
  );
}

/** Asymmetric eight-card editorial bento composition for Sarathy's origin story. */
export function CuriosityBentoGrid() {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-5 items-stretch"
      aria-label="Curiosity story moments"
    >
      {STORY_CARDS.map((card, idx) => (
        <BentoReveal
          key={card.id}
          delay={Math.min(idx * 0.035, 0.21)}
          className={`flex ${card.gridClass}`}
        >
          <article
            className={`w-full h-full rounded-2xl flex flex-col justify-between transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${card.cardClass}`}
          >
            <div>
              {card.featuredNote ? (
                <div
                  aria-hidden="true"
                  className="w-10 h-[3px] bg-[#D6F25B] mb-4"
                />
              ) : null}
              <h3 className={card.headingClass}>{card.heading}</h3>
              <p className={card.bodyClass}>{card.body}</p>
            </div>

            {card.featuredNote ? (
              <div className="mt-5 pt-4 border-t border-[#DCDFEC] flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#55597A]">
                  {card.featuredNote}
                </span>
                <span
                  aria-hidden="true"
                  className="w-2 h-2 bg-[#D6F25B] border border-[#0E1330]/20 shrink-0"
                />
              </div>
            ) : null}
          </article>
        </BentoReveal>
      ))}
    </div>
  );
}
