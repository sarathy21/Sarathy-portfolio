import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { REQUEST_CHAPTERS } from "@/lib/chapters";

export function SiteFooter() {
  return (
    <footer className="bg-[#FFFFFF] text-[#0E1330] border-t border-[#DCDFEC]">
      <div className="request-container pt-14 pb-28 md:pt-16 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-[#DCDFEC]">
          {/* Brand & Closing Line */}
          <div className="lg:col-span-5 space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-xl font-semibold tracking-[-0.02em] text-[#0E1330] hover:text-[#3B3BFF] transition-colors"
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#12A064]"
              />
              <span>sarathy.me</span>
            </Link>
            <p className="max-w-[42ch] text-sm text-[#3A3F60] leading-relaxed">
              Curiosity started it.{" "}
              <span className="font-serif italic text-base text-[#0E1330]">
                Technology became the journey.
              </span>
            </p>
          </div>

          {/* Six Chapters */}
          <div className="lg:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-4">
              Chapters
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {REQUEST_CHAPTERS.map((chapter) => (
                <li key={chapter.href}>
                  <Link
                    href={chapter.href}
                    className="inline-flex items-center gap-2 text-sm text-[#3A3F60] hover:text-[#3B3BFF] transition-colors"
                  >
                    <span className="font-mono text-[11px] text-[#55597A]">
                      {chapter.number}
                    </span>
                    <span>{chapter.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Links & Resume */}
          <div className="lg:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-4">
              Connections
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/documents/sarathy.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
                >
                  <span>Resume (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/sarathy-s-profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#3A3F60] hover:text-[#3B3BFF] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:sarathy2319@gmail.com"
                  className="inline-flex items-center gap-1.5 text-[#3A3F60] hover:text-[#3B3BFF] transition-colors"
                >
                  <span>sarathy2319@gmail.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-mono text-xs text-[#55597A]">
            © {new Date().getFullYear()} Sarathy S · Coimbatore, India
          </p>
          <p className="font-mono text-xs text-[#55597A]">
            THE REQUEST · 01 Curiosity → 06 Response
          </p>
        </div>
      </div>
    </footer>
  );
}
