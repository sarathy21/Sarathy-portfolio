"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const VERIFIED_EMAIL = "sarathy2319@gmail.com";
const VERIFIED_LINKEDIN = "https://www.linkedin.com/in/sarathy-s-profile";

export function ResponseChapter() {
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
    <section
      id="response"
      className="scroll-mt-24 py-20 md:py-28 bg-[#F5F6FA] border-t border-[#DCDFEC]"
    >
      <div className="request-container">
        {/* Chapter Header */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#DCDFEC]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#12A064]/15 text-[#0B7A4B]">
              06
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55597A]">
              Response — Connection
            </span>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>Open contact page</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* 200 OK Visual Treatment & Call to Action */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-[#D6F25B] border border-[#0E1330] px-4 py-2">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full bg-[#12A064]"
              />
              <span className="font-mono text-sm sm:text-base font-bold tracking-[0.06em] text-[#0E1330]">
                200 OK
              </span>
              <span className="font-mono text-xs text-[#0E1330]/75">
                REQUEST COMPLETE
              </span>
            </div>

            <h2 className="font-display text-[clamp(3rem,6.5vw,5.25rem)] font-bold tracking-[-0.03em] leading-[0.98] text-[#0E1330]">
              Your turn.
            </h2>

            <p className="max-w-[50ch] text-base md:text-lg text-[#3A3F60] leading-relaxed">
              Open to conversations about software development, cloud
              technologies, AI experiments, and new collaborations.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${VERIFIED_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#3B3BFF] text-[#FFFFFF] hover:bg-[#0E1330] transition-colors px-6 py-3.5 text-sm font-medium"
              >
                <span>Email Sarathy</span>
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
                    <Copy className="w-4 h-4 text-[#55597A]" aria-hidden="true" />
                    <span>{VERIFIED_EMAIL}</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>

          {/* Right: Direct Verified Response Channels */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-3xl bg-[#FFFFFF] border border-[#DCDFEC] divide-y divide-[#DCDFEC] overflow-hidden">
              <a
                href={`mailto:${VERIFIED_EMAIL}`}
                className="group flex items-center justify-between gap-4 p-5 sm:p-6 hover:bg-[#F5F6FA] transition-colors"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#55597A]">
                    Email
                  </div>
                  <div className="mt-1 text-base font-medium text-[#0E1330] group-hover:text-[#3B3BFF] transition-colors break-all">
                    {VERIFIED_EMAIL}
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#55597A] group-hover:text-[#3B3BFF] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>

              <a
                href={VERIFIED_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-5 sm:p-6 hover:bg-[#F5F6FA] transition-colors"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#55597A]">
                    LinkedIn
                  </div>
                  <div className="mt-1 text-base font-medium text-[#0E1330] group-hover:text-[#3B3BFF] transition-colors">
                    linkedin.com/in/sarathy-s-profile
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#55597A] group-hover:text-[#3B3BFF] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>

              <a
                href="/documents/sarathy.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-5 sm:p-6 hover:bg-[#F5F6FA] transition-colors"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#55597A]">
                    Resume
                  </div>
                  <div className="mt-1 text-base font-medium text-[#0E1330] group-hover:text-[#3B3BFF] transition-colors">
                    sarathy.pdf
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#55597A] group-hover:text-[#3B3BFF] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
