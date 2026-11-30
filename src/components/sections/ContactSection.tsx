"use client";

import { ArrowUpRight } from "lucide-react";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";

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

const footerLinks = [
  { label: "Story", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experiments", href: "#experiments" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#education" },
];

export function ContactSection() {
  return (
    <footer
      id="contact"
      className="pt-20 pb-12 md:pt-28 md:pb-16 bg-[#141413] text-[#F7F4EF]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#DEDAD0]/20">
          {/* Left — Closing Editorial Statement */}
          <Reveal className="lg:col-span-7">
            <MetadataLabel accent className="mb-6">
              <span>07</span>
              <span className="text-[#57554E]">/</span>
              <span className="text-[#8C8980]">Correspondence</span>
            </MetadataLabel>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] leading-[1.06] text-[#F7F4EF]">
              Let&apos;s build something{" "}
              <span className="italic text-[#D9533F]">worth remembering.</span>
            </h2>

            <p className="mt-6 max-w-[52ch] text-base md:text-lg text-[#DEDAD0]/80 leading-relaxed">
              Open to collaborations, engineering conversations, and new
              opportunities in Cloud, Fullstack, and AI.
            </p>

            <div className="mt-8">
              <a
                href="/documents/sarathy.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F7F4EF] border border-[#DEDAD0]/30 px-5 py-3 hover:border-[#D9533F] hover:text-[#D9533F] transition-colors"
              >
                <span>Download Resume (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </Reveal>

          {/* Right — Direct Channels */}
          <Reveal delay={0.1} className="lg:col-span-5 flex flex-col justify-end">
            <div className="divide-y divide-[#DEDAD0]/20 border-t border-b border-[#DEDAD0]/20">
              {contactChannels.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group py-5 flex items-center justify-between gap-4 hover:text-[#D9533F] transition-colors"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C8980]">
                      {item.label}
                    </div>
                    <div className="mt-1 text-base text-[#F7F4EF] group-hover:text-[#D9533F] transition-colors break-all">
                      {item.value}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8C8980] group-hover:text-[#D9533F] shrink-0 transition-colors" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Colophon Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#8C8980] hover:text-[#F7F4EF] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <p className="font-mono text-xs text-[#8C8980]">
            © {new Date().getFullYear()} Sarathy S · Sarathy.me
          </p>
        </div>
      </div>
    </footer>
  );
}
