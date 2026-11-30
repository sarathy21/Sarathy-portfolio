"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { PROJECT_CASE_STUDIES } from "@/data/projects";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PageTransition } from "@/components/ui/PageTransition";

export default function HomePage() {
  return (
    <PageTransition>
      <main>
        <HeroCover />
        <PersonalIntro />
        <SelectedProjects />
        <WhatIExplore />
        <SkillsOverview />
        <JourneyPreview />
        <ContactInvitation />
      </main>
    </PageTransition>
  );
}

/* ─────────── 01 — Cover / Hero ─────────── */
function HeroCover() {
  const { heroTagline } = usePortfolioStore();

  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[#F7F4EF]">
      <div className="editorial-container">
        <Reveal className="flex flex-wrap items-center justify-between gap-4 pb-6">
          <MetadataLabel accent>
            <span>01</span>
            <span className="text-[#DEDAD0]">/</span>
            <span className="text-[#57554E]">Cover</span>
          </MetadataLabel>
          <MetadataLabel>
            <span>Coimbatore, India</span>
            <span className="text-[#DEDAD0]">·</span>
            <span>Cloud &amp; Fullstack</span>
          </MetadataLabel>
        </Reveal>

        <EditorialRule className="mb-12 md:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left — Display Typography */}
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h1 className="font-serif text-[clamp(2.75rem,6.8vw,6rem)] font-normal tracking-[-0.03em] leading-[0.96] text-[#141413]">
                Curiosity
                <br />
                started it.
                <span className="block italic text-[#57554E] text-[clamp(1.6rem,3.2vw,2.75rem)] mt-3 leading-[1.12] tracking-[-0.015em]">
                  Technology became the journey.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-10 max-w-[52ch] text-lg md:text-xl text-[#141413]/90 leading-relaxed">
                {heroTagline}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#141413] text-[#F7F4EF] text-sm font-medium tracking-wide hover:bg-[#D9533F] transition-colors"
                >
                  <span>Read My Story</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] border-b border-[#141413] pb-1 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
                >
                  <span>Selected Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>

            {/* Index Strip */}
            <Reveal delay={0.26}>
              <div className="mt-14 pt-6 border-t border-[#DEDAD0] grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8980]">
                    Education
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#141413]">
                    MCA (2025–27)
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8980]">
                    Focus
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#141413]">
                    AWS &amp; Serverless
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8980]">
                    Practice
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#141413]">
                    Fullstack &amp; AI
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right — Framed Portrait */}
          <Reveal delay={0.12} className="lg:col-span-5 lg:pl-6">
            <figure className="border border-[#DEDAD0] bg-[#EFECE5] p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE5]">
                <Image
                  src="/profile.png"
                  alt="Portrait of Sarathy S"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="pt-3 pb-1 flex items-center justify-between gap-4">
                <MetadataLabel>Sarathy S — Coimbatore</MetadataLabel>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8C8980]">
                  FIG. 01
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─────────── 02 — Short Personal Introduction ─────────── */
function PersonalIntro() {
  return (
    <section className="py-20 md:py-28 bg-[#EFECE5]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <MetadataLabel accent className="mb-5 block">
              <span>02</span>
              <span className="text-[#DEDAD0]">/</span>
              <span className="text-[#57554E]">Introduction</span>
            </MetadataLabel>
            <p className="font-serif italic text-2xl md:text-3xl text-[#141413] leading-snug">
              &ldquo;I love turning complex problems into elegant, accessible
              solutions.&rdquo;
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <p className="text-lg md:text-xl text-[#141413]/90 leading-[1.75] max-w-[62ch]">
              What started as an interest in understanding how things work
              gradually grew into a desire to explore, experiment and create.
              Technology became a space to ask questions, solve problems and turn
              ideas into working experiences.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 mt-8 text-sm font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
            >
              Read the full story <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─────────── 03 — Selected Projects ─────────── */
function SelectedProjects() {
  const featured = PROJECT_CASE_STUDIES.filter((p) => p.featured);
  const rest = PROJECT_CASE_STUDIES.filter((p) => !p.featured);

  return (
    <section className="py-20 md:py-28 bg-[#F7F4EF]">
      <div className="editorial-container">
        <SectionHeader
          index="03"
          label="Selected Work"
          title="Projects that shaped the practice."
        />

        {/* Featured — large editorial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 mb-10">
          {featured.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.08}>
              <Link
                href={`/projects/${project.slug}`}
                className="group block border border-[#DEDAD0] p-6 md:p-8 hover:border-[#141413] transition-colors bg-[#F7F4EF]"
              >
                <div className="flex items-center justify-between gap-4 mb-5">
                  <MetadataLabel accent>{project.number}</MetadataLabel>
                  <MetadataLabel>{project.category}</MetadataLabel>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-normal text-[#141413] leading-snug group-hover:text-[#D9533F] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-[#57554E] leading-relaxed max-w-[52ch]">
                  {project.summary}
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-1 border border-[#DEDAD0] text-[#57554E]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] group-hover:text-[#D9533F] transition-colors">
                  View Case Study{" "}
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Remaining — compact editorial rows */}
        <div className="border-t border-[#DEDAD0]">
          {rest.map((project, idx) => (
            <Reveal key={project.slug} delay={Math.min(idx * 0.04, 0.2)}>
              <Link
                href={`/projects/${project.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 md:py-7 border-b border-[#DEDAD0] items-baseline hover:bg-[#EFECE5]/40 px-2 -mx-2 transition-colors"
              >
                <div className="md:col-span-1">
                  <span className="font-mono text-xs text-[#D9533F] tracking-[0.14em]">
                    {project.number}
                  </span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-serif text-xl md:text-2xl font-normal text-[#141413] group-hover:text-[#D9533F] transition-colors leading-snug">
                    {project.title}
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="text-sm text-[#57554E] leading-relaxed">
                    {project.subtitle}
                  </p>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8980]">
                    {project.status}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
            >
              View all projects <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── 04 — What I Explore ─────────── */
function WhatIExplore() {
  const { experiments } = usePortfolioStore();
  const displayed = experiments.filter((e) => !e.isPlaceholder).slice(0, 3);

  return (
    <section className="py-20 md:py-28 bg-[#EFECE5]">
      <div className="editorial-container">
        <SectionHeader
          index="04"
          label="Explorations"
          title="What I&rsquo;m currently exploring."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#DEDAD0]">
          {displayed.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.08}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 md:border-r last:border-r-0 border-[#DEDAD0]"
            >
              <MetadataLabel accent className="mb-4 block">
                {item.index}
              </MetadataLabel>
              <h3 className="font-serif text-xl md:text-2xl font-normal text-[#141413] leading-snug">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-[#57554E] leading-relaxed">
                {item.summary}
              </p>
              <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8980]">
                {item.status}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 text-center">
            <Link
              href="/experiments"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
            >
              All experiments <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── 05 — Skills Overview ─────────── */
function SkillsOverview() {
  const { skills } = usePortfolioStore();

  return (
    <section className="py-20 md:py-28 bg-[#F7F4EF]">
      <div className="editorial-container">
        <SectionHeader
          index="05"
          label="Technical Index"
          title="Tools &amp; systems I work with."
        />

        <div className="border-t border-[#DEDAD0]">
          {skills.slice(0, 4).map((cat, idx) => (
            <Reveal
              key={cat.title}
              delay={Math.min(idx * 0.05, 0.2)}
              className="py-5 md:py-6 border-b border-[#DEDAD0] grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
            >
              <div className="md:col-span-4 flex items-center gap-4">
                <MetadataLabel accent>
                  {String(idx + 1).padStart(2, "0")}
                </MetadataLabel>
                <h3 className="font-serif text-lg md:text-xl font-normal text-[#141413]">
                  {cat.title}
                </h3>
              </div>
              <div className="md:col-span-8 flex flex-wrap gap-x-5 gap-y-1.5">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm text-[#57554E]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 text-center">
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
            >
              View all capabilities <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── 06 — Journey Preview ─────────── */
function JourneyPreview() {
  const { education } = usePortfolioStore();

  return (
    <section className="py-20 md:py-28 bg-[#EFECE5]">
      <div className="editorial-container">
        <SectionHeader
          index="06"
          label="Journey"
          title="Academic foundations."
        />

        <div className="border-t border-[#DEDAD0]">
          {education.slice(0, 2).map((edu, idx) => (
            <Reveal
              key={edu.id}
              delay={idx * 0.06}
              className="py-7 md:py-8 border-b border-[#DEDAD0] grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
            >
              <div className="md:col-span-3">
                <MetadataLabel accent>{edu.year}</MetadataLabel>
              </div>
              <div className="md:col-span-5">
                <h3 className="font-serif text-xl md:text-2xl font-normal text-[#141413] leading-snug">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-[#57554E]">
                  {edu.institution}
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <p className="text-sm text-[#57554E]">{edu.details}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 text-center">
            <Link
              href="/journey"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
            >
              Full journey <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── 07 — Contact Invitation ─────────── */
function ContactInvitation() {
  return (
    <section className="py-20 md:py-28 bg-[#141413] text-[#F7F4EF]">
      <div className="editorial-container text-center">
        <Reveal>
          <MetadataLabel accent className="mb-6 justify-center">
            <span>07</span>
            <span className="text-[#57554E]">/</span>
            <span className="text-[#8C8980]">Get in Touch</span>
          </MetadataLabel>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] leading-[1.06] text-[#F7F4EF] max-w-3xl mx-auto">
            Let&apos;s build something{" "}
            <span className="italic text-[#D9533F]">worth remembering.</span>
          </h2>
          <p className="mt-6 max-w-[46ch] mx-auto text-base md:text-lg text-[#DEDAD0]/80 leading-relaxed">
            Open to collaborations, engineering conversations, and new
            opportunities.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#F7F4EF] text-[#141413] text-sm font-medium hover:bg-[#D9533F] hover:text-[#F7F4EF] transition-colors"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="mailto:sarathy2319@gmail.com"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F7F4EF] border-b border-[#F7F4EF]/40 pb-0.5 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
            >
              sarathy2319@gmail.com{" "}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
