"use client";

import Image from "next/image";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";

const chapters = [
  {
    index: "01",
    title: "The Curiosity",
    content:
      "I'm Sarathy — someone whose curiosity about technology began long before computer science became a subject in school. What started as an interest in understanding how things work gradually grew into a desire to explore, experiment and create.",
  },
  {
    index: "02",
    title: "The Beginning",
    content:
      "Technology became more than something to use; it became a space to ask questions, solve problems and turn ideas into working experiences. The classroom gave structure, but it was self-directed experimentation that made the concepts real.",
  },
  {
    index: "03",
    title: "The Learning Journey",
    content:
      "As I moved through my academic journey, that curiosity expanded into web development, cloud technologies, artificial intelligence and automation. Each project became an opportunity to explore a different idea, understand a new tool and discover how technology could make everyday work simpler.",
  },
  {
    index: "04",
    title: "Building & Experimenting",
    content:
      "Today, I'm continuing that journey through building digital products, experimenting with AI-powered systems and exploring the possibilities of intelligent automation. I'm still learning, still experimenting and always looking for the next interesting problem to solve.",
  },
  {
    index: "05",
    title: "The Direction Ahead",
    content:
      "[Placeholder: Extended reflection on future engineering ambitions, areas of deepening focus, and what comes next — awaiting personal narrative from Sarathy.]",
  },
];

export default function AboutPage() {
  // aboutBio is consumed from store; chapters currently hold the narrative
  void usePortfolioStore.getState().aboutBio;

  return (
    <PageTransition>
      <main>
        {/* Page Header */}
        <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F7F4EF]">
          <div className="editorial-container">
            <Reveal className="mb-6">
              <MetadataLabel accent>
                <span>About</span>
                <span className="text-[#DEDAD0]">/</span>
                <span className="text-[#57554E]">Personal Story</span>
              </MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10">
              <Reveal delay={0.05} className="lg:col-span-7">
                <h1 className="font-serif text-[clamp(2.5rem,5.5vw,5rem)] font-normal tracking-[-0.025em] leading-[1.02] text-[#141413]">
                  A journey shaped
                  <br />
                  <span className="italic text-[#57554E]">
                    by curiosity.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.12} className="lg:col-span-5 flex items-end">
                <p className="text-base md:text-lg text-[#57554E] leading-relaxed max-w-[46ch]">
                  Every project, every cloud experiment, every conversation with
                  an AI — it all started with wanting to understand how things
                  work.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Portrait Band */}
        <section className="bg-[#EFECE5] py-12 md:py-16">
          <div className="editorial-container">
            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <figure className="md:col-span-5 border border-[#DEDAD0] bg-[#EFECE5] p-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src="/profile.png"
                      alt="Portrait of Sarathy S"
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="pt-3 pb-1 flex items-center justify-between">
                    <MetadataLabel>Sarathy S</MetadataLabel>
                    <MetadataLabel>Coimbatore, India</MetadataLabel>
                  </figcaption>
                </figure>

                <div className="md:col-span-7 md:pl-8">
                  <blockquote className="font-serif italic text-2xl md:text-3xl lg:text-4xl text-[#141413] leading-snug border-l-2 border-[#D9533F] pl-6">
                    &ldquo;Technology became a space to ask questions, solve
                    problems and turn ideas into working experiences.&rdquo;
                  </blockquote>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Chapter Narrative */}
        <section className="py-20 md:py-28 bg-[#F7F4EF]">
          <div className="editorial-container">
            {chapters.map((chapter, idx) => (
              <Reveal
                key={chapter.index}
                delay={Math.min(idx * 0.06, 0.24)}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-10 md:py-14 border-b border-[#DEDAD0] first:border-t">
                  <div className="lg:col-span-4">
                    <MetadataLabel accent className="mb-3 block">
                      Chapter {chapter.index}
                    </MetadataLabel>
                    <h2 className="font-serif text-2xl md:text-3xl font-normal text-[#141413]">
                      {chapter.title}
                    </h2>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-base md:text-lg text-[#141413]/90 leading-[1.78] max-w-[62ch]">
                      {chapter.content}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
