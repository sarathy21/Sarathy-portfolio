import { ArrowUpRight, Clock } from "lucide-react";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";
import { PROJECT_CASE_STUDIES, type ProjectCaseStudy } from "@/data/projects";

interface ProjectMetadataProps {
  project: ProjectCaseStudy;
}

export function ProjectMetadata({ project }: ProjectMetadataProps) {
  const hasLiveUrl = Boolean(project.link && project.link !== "#");
  const hasGithubUrl = Boolean(project.github && project.github !== "#");
  const isCompletedOrLive =
    project.status === "Live" ||
    project.status === "Completed" ||
    project.status === "Operational" ||
    project.status === "Deployed";

  return (
    <section className="bg-[#FFFFFF] border-y border-[#DCDFEC] py-6">
      <div className="request-container">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            <div>
              <MetadataLabel className="mb-1.5 block">Index</MetadataLabel>
              <div className="font-mono text-sm text-[#0E1330]">
                02 My Works · Entry {project.number} / {String(PROJECT_CASE_STUDIES.length).padStart(2, "0")}
              </div>
            </div>
            <div>
              <MetadataLabel className="mb-1.5 block">My Role</MetadataLabel>
              <div className="text-sm text-[#0E1330]">{project.role}</div>
            </div>
            <div>
              <MetadataLabel className="mb-1.5 block">Current Status</MetadataLabel>
              <div
                className={`text-sm font-medium ${
                  isCompletedOrLive ? "text-[#0B7A4B]" : "text-[#3B3BFF]"
                }`}
              >
                {project.status}
              </div>
            </div>
            <div>
              <MetadataLabel className="mb-1.5 block">
                Execution Environment
              </MetadataLabel>
              <div className="text-sm text-[#0E1330]">
                {project.hostingEnvironment}
              </div>
            </div>
          </div>

          {/* Project Action Area */}
          {(hasLiveUrl ||
            hasGithubUrl ||
            project.status === "Live" ||
            project.publishingStatusNote) && (
            <div className="mt-5 pt-5 border-t border-[#DCDFEC] flex flex-wrap items-center gap-3">
              {hasLiveUrl ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`See Live Project — ${project.title} (opens in a new tab)`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#3B3BFF] text-[#FFFFFF] hover:bg-[#0E1330] transition-colors px-4 py-2 text-xs font-mono uppercase tracking-[0.08em]"
                >
                  <span>See Live Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : project.status === "Live" ? (
                <span className="inline-flex items-center gap-2 rounded-full bg-[#12A064]/10 border border-[#12A064]/30 text-[#0B7A4B] px-4 py-2 text-xs font-mono uppercase tracking-[0.08em]">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#12A064]"
                  />
                  <span>Live Web Application</span>
                </span>
              ) : (
                project.publishingStatusNote && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#F5F6FA] border border-[#DCDFEC] text-[#55597A] px-4 py-2 text-xs font-mono uppercase tracking-[0.08em]">
                    <Clock className="w-3.5 h-3.5 text-[#3B3BFF]" aria-hidden="true" />
                    <span>Live Project URL — Pending Deployment</span>
                  </span>
                )
              )}

              {hasGithubUrl && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub Repository — ${project.title} (opens in a new tab)`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#DCDFEC] text-[#0E1330] hover:border-[#3B3BFF] hover:text-[#3B3BFF] transition-colors px-4 py-2 text-xs font-mono uppercase tracking-[0.08em]"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
