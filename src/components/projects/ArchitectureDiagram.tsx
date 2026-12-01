"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MetadataLabel } from "@/components/ui/MetadataLabel";

type ArchitectureType =
  | "portfolioforge"
  | "openbot"
  | "job-portal"
  | "thirukkural"
  | "billing"
  | "linkedin"
  | "course";

interface ArchitectureDiagramProps {
  type: ArchitectureType;
}

const diagrams: Record<
  ArchitectureType,
  { title: string; nodes: { label: string; detail: string }[]; flow: string }
> = {
  portfolioforge: {
    title: "Resume → Portfolio Conceptual Pipeline",
    nodes: [
      { label: "Resume Upload", detail: "User uploads document" },
      { label: "Parser", detail: "Extracts structured fields" },
      { label: "Editor", detail: "User reviews & refines" },
      { label: "Generator", detail: "Builds portfolio site" },
    ],
    flow: "Conceptual pipeline",
  },
  openbot: {
    title: "Multi-Agent Delegation Architecture (Explored)",
    nodes: [
      { label: "User", detail: "Sets goal & constraints" },
      { label: "Orchestrator", detail: "Decomposes & routes tasks" },
      { label: "Specialized Agents", detail: "Scoped domain agents" },
      { label: "Tools / Tasks", detail: "Cloud-hosted environment" },
      { label: "Results", detail: "Outputs & notifications" },
    ],
    flow: "User → Orchestrator → Agents → Tools → Results",
  },
  "job-portal": {
    title: "Fullstack Layer Separation",
    nodes: [
      { label: "Next.js Frontend", detail: "UI & routing layer" },
      { label: "REST API", detail: "Spring Boot controllers" },
      { label: "MySQL", detail: "Relational persistence" },
    ],
    flow: "Client → API → Database",
  },
  thirukkural: {
    title: "Serverless Conversational Flow",
    nodes: [
      { label: "WhatsApp", detail: "User sends message" },
      { label: "Twilio", detail: "Webhook relay" },
      { label: "API Gateway", detail: "Request routing" },
      { label: "Lambda + Lex", detail: "Intent & retrieval" },
      { label: "DynamoDB", detail: "Kural records" },
    ],
    flow: "Event-driven serverless",
  },
  billing: {
    title: "Desktop Application Architecture (Concept)",
    nodes: [
      { label: "Electron Shell", detail: "Desktop window" },
      { label: "Tailwind UI", detail: "Invoice interface" },
      { label: "Local Layer", detail: "Client-side workflow" },
    ],
    flow: "Single-process desktop",
  },
  linkedin: {
    title: "Approval-Gated Automation (Concept)",
    nodes: [
      { label: "Trigger", detail: "Manual or scheduled start" },
      { label: "Preparation", detail: "Draft & context gathering" },
      { label: "Human Review", detail: "Approval checkpoint" },
      { label: "Execution", detail: "Bounded action" },
    ],
    flow: "Human-in-the-loop pipeline",
  },
  course: {
    title: "Curriculum Structure (Details Being Documented)",
    nodes: [
      { label: "Foundations", detail: "Core AI concepts (TBD)" },
      { label: "Practice", detail: "Guided exercises (TBD)" },
      { label: "Outcomes", detail: "Applied learning (TBD)" },
    ],
    flow: "Concept / exploration",
  },
};

export function ArchitectureDiagram({ type }: ArchitectureDiagramProps) {
  const diagram = diagrams[type];
  const prefersReducedMotion = useReducedMotion();

  if (!diagram) return null;

  return (
    <div className="rounded-3xl border border-[#DCDFEC] bg-[#FFFFFF] p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <MetadataLabel accent>Conceptual Workflow Schematic</MetadataLabel>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#F5F6FA] border border-[#DCDFEC] text-[#55597A]">
          {diagram.flow}
        </span>
      </div>

      <h3 className="font-display text-xl md:text-2xl font-bold text-[#0E1330] mb-8">
        {diagram.title}
      </h3>

      {/* Animated Node & Path Flow */}
      <div className="relative overflow-x-auto pb-2">
        <div className="flex flex-col md:flex-row md:items-stretch gap-3 md:gap-0 min-w-0 md:min-w-max">
          {diagram.nodes.map((node, idx) => (
            <div
              key={node.label}
              className="flex flex-col md:flex-row items-center"
            >
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full md:w-[168px] rounded-2xl border border-[#DCDFEC] bg-[#F5F6FA] hover:border-[#3B3BFF] transition-colors px-4 py-4 text-left md:text-center"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#3B3BFF] mb-1.5">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <div className="text-sm font-semibold text-[#0E1330] mb-1">
                  {node.label}
                </div>
                <div className="text-[11px] text-[#55597A] leading-snug">
                  {node.detail}
                </div>
              </motion.div>

              {/* Animated SVG connector */}
              {idx < diagram.nodes.length - 1 && (
                <>
                  <svg
                    aria-hidden="true"
                    width="40"
                    height="16"
                    viewBox="0 0 40 16"
                    className="hidden md:block shrink-0"
                  >
                    <motion.line
                      x1="2"
                      y1="8"
                      x2="32"
                      y2="8"
                      stroke="#3B3BFF"
                      strokeWidth="1.5"
                      initial={
                        prefersReducedMotion ? false : { pathLength: 0 }
                      }
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.4,
                        delay: prefersReducedMotion ? 0 : idx * 0.08 + 0.15,
                      }}
                    />
                    <polygon points="31,4 38,8 31,12" fill="#3B3BFF" />
                  </svg>

                  <div
                    aria-hidden="true"
                    className="md:hidden h-5 w-[2px] bg-[#DCDFEC] relative my-0.5"
                  >
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#3B3BFF]" />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* OpenBot: Explicitly distinguish explored direction vs operational status */}
      {type === "openbot" && (
        <div className="mt-8 pt-6 border-t border-[#DCDFEC] grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#3B3BFF]/25 bg-[#3B3BFF]/5 p-4">
            <MetadataLabel accent className="mb-1.5 block">
              Explored Architecture
            </MetadataLabel>
            <div className="text-sm font-semibold text-[#0E1330]">
              Multi-Agent Delegation &amp; Cloud Boundary
            </div>
            <p className="mt-1 text-xs text-[#3A3F60] leading-relaxed">
              Specialized agent routing, strict autonomy limits, cloud-hosted
              environment exploration, and messaging-based notifications.
            </p>
          </div>
          <div className="rounded-2xl border border-[#DCDFEC] bg-[#F5F6FA] p-4">
            <MetadataLabel className="mb-1.5 block">
              Operational Distinction
            </MetadataLabel>
            <div className="text-sm font-semibold text-[#0E1330]">
              Concept / Exploration Stage
            </div>
            <p className="mt-1 text-xs text-[#55597A] leading-relaxed">
              No live production third-party integrations or autonomous external
              deployments are claimed as currently operational.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
