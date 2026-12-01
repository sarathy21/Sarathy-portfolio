import { ArrowUpRight } from "lucide-react";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectCaseStudy } from "@/data/projects";

interface ProjectMetadataProps {
  project: ProjectCaseStudy;
}

export function ProjectMetadata({ project }: ProjectMetadataProps) {
  const hasExternalLink = Boolean(project.link && project.link !== "#");
  const hasGithubLink = Boolean(project.github && project.github !== "#");

  return (
    <section className="bg-[#FFFFFF] border-y border-[#DCDFEC] py-6">
      <div className="request-container">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            <div>
              <MetadataLabel className="mb-1.5 block">Index</MetadataLabel>
              <div className="font-mono text-sm text-[#0E1330]">
                02 Build · Entry {project.number}
              </div>
            </div>
            <div>
              <MetadataLabel className="mb-1.5 block">My Role</MetadataLabel>
              <div className="text-sm text-[#0E1330]">{project.role}</div>
            </div>
            <div>
              <MetadataLabel className="mb-1.5 block">Current Status</MetadataLabel>
              <div className="text-sm font-medium text-[#3B3BFF]">
                {project.status}
              </div>
            </div>
            <div>
              <MetadataLabel className="mb-1.5 block">Category</MetadataLabel>
              <div className="text-sm text-[#0E1330]">{project.category}</div>
              {(hasExternalLink || hasGithubLink) && (
                <div className="mt-2 flex gap-4">
                  {hasExternalLink && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#3B3BFF] border-b border-[#3B3BFF] hover:text-[#0E1330] hover:border-[#0E1330]"
                    >
                      Live <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                  {hasGithubLink && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#3B3BFF] border-b border-[#3B3BFF] hover:text-[#0E1330] hover:border-[#0E1330]"
                    >
                      Source <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
