import { ArrowUpRight } from "lucide-react";
import { MetadataLabel } from "./MetadataLabel";
import { Reveal } from "./Reveal";
import type { Project } from "@/store/usePortfolioStore";

interface ProjectIndexRowProps {
  project: Project;
  index: number;
}

/** Editorial index row for a single project or placeholder case-study slot. */
export function ProjectIndexRow({ project, index }: ProjectIndexRowProps) {
  const numberLabel = String(index + 1).padStart(2, "0");
  const hasLiveLink = Boolean(project.link && project.link !== "#");
  const hasGithubLink = Boolean(project.github && project.github !== "#");

  return (
    <Reveal delay={Math.min(index * 0.05, 0.25)}>
      <article className="group border-t border-[#DEDAD0] py-8 md:py-10 transition-colors hover:bg-[#EFECE5]/45 px-2 -mx-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Index & Status */}
          <div className="lg:col-span-2 flex lg:flex-col justify-between gap-2">
            <span className="font-mono text-xs tracking-[0.14em] text-[#D9533F]">
              {numberLabel}
            </span>
            {project.isPlaceholder ? (
              <MetadataLabel className="text-[10px]">
                Placeholder Slot
              </MetadataLabel>
            ) : (
              <MetadataLabel className="text-[10px]">
                Selected Work
              </MetadataLabel>
            )}
          </div>

          {/* Narrative & Features */}
          <div className="lg:col-span-6">
            <h3 className="font-serif text-2xl md:text-3xl font-normal tracking-[-0.015em] leading-[1.18] text-[#141413] group-hover:text-[#D9533F] transition-colors">
              {project.title}
            </h3>
            <p className="mt-3 text-sm md:text-base text-[#57554E] leading-relaxed max-w-[62ch]">
              {project.description}
            </p>

            {project.features && project.features.length > 0 && (
              <ul className="mt-4 space-y-1.5 border-l border-[#DEDAD0] pl-4">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="text-xs md:text-sm text-[#57554E] leading-snug"
                  >
                    {feat}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Stack & Links */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-5 lg:items-end lg:text-right">
            <div className="flex flex-wrap lg:justify-end gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[11px] px-2.5 py-1 border border-[#DEDAD0] text-[#57554E] bg-[#F7F4EF]"
                >
                  {item}
                </span>
              ))}
            </div>

            {(hasLiveLink || hasGithubLink) && (
              <div className="flex items-center gap-5 pt-1">
                {hasLiveLink && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
                  >
                    Live Project <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {hasGithubLink && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#57554E] border-b border-transparent pb-0.5 hover:text-[#141413] hover:border-[#141413] transition-colors"
                  >
                    Source <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
