import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import type { ProjectCaseStudy } from "@/data/projects";

interface ProjectNavigationProps {
  prev?: ProjectCaseStudy;
  next?: ProjectCaseStudy;
}

export function ProjectNavigation({ prev, next }: ProjectNavigationProps) {
  return (
    <section className="py-14 md:py-20 bg-[#F5F6FA] border-t border-[#DCDFEC]">
      <div className="request-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="group flex items-center gap-4 p-6 rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] hover:border-[#3B3BFF] transition-colors"
            >
              <ArrowLeft
                className="w-5 h-5 text-[#55597A] group-hover:text-[#3B3BFF] shrink-0 transition-colors"
                aria-hidden="true"
              />
              <div>
                <MetadataLabel className="mb-1.5 block">
                  Previous Project · {prev.number}
                </MetadataLabel>
                <span className="font-display text-lg font-bold text-[#0E1330] group-hover:text-[#3B3BFF] transition-colors">
                  {prev.title}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group flex items-center justify-end gap-4 p-6 rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] hover:border-[#3B3BFF] transition-colors text-right"
            >
              <div>
                <MetadataLabel className="mb-1.5 block">
                  Next Project · {next.number}
                </MetadataLabel>
                <span className="font-display text-lg font-bold text-[#0E1330] group-hover:text-[#3B3BFF] transition-colors">
                  {next.title}
                </span>
              </div>
              <ArrowRight
                className="w-5 h-5 text-[#55597A] group-hover:text-[#3B3BFF] shrink-0 transition-colors"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <div />
          )}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>All Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
