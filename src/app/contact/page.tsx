"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";

const VERIFIED_EMAIL = "sarathy2319@gmail.com";

const contactChannels = [
  {
    label: "Email",
    value: VERIFIED_EMAIL,
    href: `mailto:${VERIFIED_EMAIL}`,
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
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(VERIFIED_EMAIL);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = VERIFIED_EMAIL;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageTransition>
      <main>
        <section className="pt-28 pb-16 md:pt-36 md:pb-24 bg-[#F5F6FA]">
          <div className="request-container">
            <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <MetadataLabel accent>
                <span>06</span>
                <span className="text-[#DCDFEC]">/</span>
                <span className="text-[#55597A]">Response — Contact</span>
              </MetadataLabel>
              <MetadataLabel>Coimbatore, Tamil Nadu, India</MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <Reveal delay={0.05} className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-3 rounded-2xl bg-[#D6F25B] border border-[#0E1330] px-4 py-2">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full bg-[#12A064]"
                  />
                  <span className="font-mono text-sm sm:text-base font-bold tracking-[0.06em] text-[#0E1330]">
                    200 OK
                  </span>
                  <span className="font-mono text-xs text-[#0E1330]/75">
                    READY FOR CONNECTION
                  </span>
                </div>

                <h1 className="font-display text-[clamp(3rem,6.5vw,5.25rem)] font-bold tracking-[-0.03em] leading-[0.98] text-[#0E1330]">
                  Your turn.
                </h1>

                <p className="max-w-[52ch] text-base md:text-lg text-[#3A3F60] leading-relaxed">
                  Open to collaborations, engineering discussions, and
                  opportunities across web development, cloud architecture, and
                  AI automation.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`mailto:${VERIFIED_EMAIL}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#3B3BFF] text-[#FFFFFF] hover:bg-[#0E1330] transition-colors px-6 py-3.5 text-sm font-medium"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#DCDFEC] hover:border-[#3B3BFF] text-[#0E1330] transition-colors px-5 py-3.5 text-sm font-mono"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="w-4 h-4 text-[#12A064]"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="w-4 h-4 text-[#55597A]"
                          aria-hidden="true"
                        />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>

                  <a
                    href="/documents/sarathy.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#DCDFEC] hover:border-[#3B3BFF] text-[#0E1330] transition-colors px-5 py-3.5 text-sm font-medium"
                  >
                    <span>Resume (PDF)</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>

              {/* Verified Contact Channels */}
              <Reveal delay={0.12} className="lg:col-span-5">
                <div className="rounded-3xl bg-[#FFFFFF] border border-[#DCDFEC] divide-y divide-[#DCDFEC] overflow-hidden">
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
                      className="group flex items-center justify-between gap-4 p-5 sm:p-6 hover:bg-[#F5F6FA] transition-colors"
                    >
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#55597A]">
                          {item.label}
                        </div>
                        <div className="mt-1 text-base font-medium text-[#0E1330] group-hover:text-[#3B3BFF] transition-colors break-all">
                          {item.value}
                        </div>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#55597A] group-hover:text-[#3B3BFF] shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
