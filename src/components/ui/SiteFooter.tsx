import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MetadataLabel } from "@/components/ui/MetadataLabel";

const footerNavigation = [
  { label: "Home", href: "/" },
  { label: "My Story", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experiments", href: "/experiments" },
  { label: "Skills", href: "/skills" },
  { label: "Journey", href: "/journey" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#141413] text-[#F7F4EF] border-t border-[#DEDAD0]/20">
      <div className="editorial-container py-14 md:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#DEDAD0]/20">
          <div className="lg:col-span-6 space-y-4">
            <Link
              href="/"
              className="font-serif text-2xl tracking-[-0.02em] text-[#F7F4EF] hover:text-[#D9533F] transition-colors"
            >
              Sarathy<span className="text-[#D9533F]">.</span>me
            </Link>
            <p className="max-w-[46ch] text-sm text-[#DEDAD0]/75 leading-relaxed">
              A personal digital publication documenting curiosity, software
              engineering, cloud architecture, and experiments in AI and
              automation.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:justify-between gap-8">
            <div>
              <MetadataLabel className="mb-4 block">Index</MetadataLabel>
              <ul className="space-y-2">
                {footerNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#DEDAD0]/80 hover:text-[#D9533F] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <MetadataLabel className="mb-4 block">Direct</MetadataLabel>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="mailto:sarathy2319@gmail.com"
                    className="inline-flex items-center gap-1 text-[#DEDAD0]/80 hover:text-[#D9533F] transition-colors"
                  >
                    sarathy2319@gmail.com <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/sarathy-s-profile"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#DEDAD0]/80 hover:text-[#D9533F] transition-colors"
                  >
                    LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="/documents/sarathy.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#DEDAD0]/80 hover:text-[#D9533F] transition-colors"
                  >
                    Resume (PDF) <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#8C8980]">
            © {new Date().getFullYear()} Sarathy S · Coimbatore, India
          </p>
          <p className="font-mono text-xs text-[#8C8980]">
            Sarathy.me — Digital Identity
          </p>
        </div>
      </div>
    </footer>
  );
}
