"use client";

import { ArrowUpRight } from "lucide-react";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";

const contactChannels = [
  {
    label: "Email",
    value: "sarathy2319@gmail.com",
    href: "mailto:sarathy2319@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sarathy-s-profile",
    href: "https://www.linkedin.com/in/sarathy-s-profile",
  },
  {
    label: "Telephone",
    value: "+91 8148834081",
    href: "tel:+918148834081",
  },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <main>
        <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F7F4EF]">
          <div className="editorial-container">
            <Reveal className="mb-6">
              <MetadataLabel accent>
                <span>Contact</span>
                <span className="text-[#DEDAD0]">/</span>
                <span className="text-[#57554E]">Correspondence</span>
              </MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10">
              <Reveal delay={0.05} className="lg:col-span-7">
                <h1 className="font-serif text-[clamp(2.5rem,5.5vw,5rem)] font-normal tracking-[-0.025em] leading-[1.02] text-[#141413]">
                  Let&apos;s build something{" "}
                  <span className="italic text-[#D9533F]">
                    worth remembering.
                  </span>
                </h1>
                <p className="mt-6 max-w-[52ch] text-base md:text-lg text-[#57554E] leading-relaxed">
                  Open to collaborations, engineering conversations, and new
                  opportunities in Cloud, Fullstack, and AI.
                </p>

                <div className="mt-10">
                  <a
                    href="/documents/sarathy.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#141413] border border-[#DEDAD0] px-5 py-3 hover:border-[#D9533F] hover:text-[#D9533F] transition-colors"
                  >
                    Download Resume (PDF){" "}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </Reveal>

              {/* Contact Channels */}
              <Reveal delay={0.12} className="lg:col-span-5">
                <div className="border border-[#DEDAD0] divide-y divide-[#DEDAD0]">
                  {contactChannels.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group flex items-center justify-between gap-4 p-5 hover:bg-[#EFECE5] transition-colors"
                    >
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C8980]">
                          {item.label}
                        </div>
                        <div className="mt-1 text-base text-[#141413] group-hover:text-[#D9533F] transition-colors break-all">
                          {item.value}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#8C8980] group-hover:text-[#D9533F] shrink-0 transition-colors" />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Map / Location Band */}
        <section className="py-16 md:py-20 bg-[#EFECE5]">
          <div className="editorial-container text-center">
            <Reveal>
              <MetadataLabel className="mb-3 justify-center">
                Location
              </MetadataLabel>
              <p className="font-serif text-3xl md:text-4xl font-normal text-[#141413]">
                Coimbatore, Tamil Nadu, India
              </p>
              <p className="mt-3 text-sm text-[#8C8980]">
                Available for remote collaborations worldwide.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
