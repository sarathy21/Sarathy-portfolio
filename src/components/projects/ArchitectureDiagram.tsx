"use client";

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
    title: "Resume → Portfolio Pipeline",
    nodes: [
      { label: "Resume Upload", detail: "User uploads document" },
      { label: "Parser", detail: "Extracts structured fields" },
      { label: "Editor", detail: "User reviews & refines" },
      { label: "Generator", detail: "Builds portfolio site" },
    ],
    flow: "Linear pipeline",
  },
  openbot: {
    title: "Multi-Agent Delegation Architecture",
    nodes: [
      { label: "User", detail: "Sets goal & constraints" },
      { label: "Orchestrator", detail: "Decomposes & routes tasks" },
      { label: "Agent Pool", detail: "Specialized domain agents" },
      { label: "Tools", detail: "Sandboxed execution" },
      { label: "Results", detail: "Verified outputs & notifications" },
    ],
    flow: "Orchestration fan-out",
  },
  "job-portal": {
    title: "Fullstack Architecture",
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
    title: "Desktop Application Architecture",
    nodes: [
      { label: "Electron Shell", detail: "Desktop window" },
      { label: "Tailwind UI", detail: "Invoice interface" },
      { label: "Local Store", detail: "Data persistence" },
    ],
    flow: "Single-process desktop",
  },
  linkedin: {
    title: "Approval-Gated Automation",
    nodes: [
      { label: "Trigger", detail: "Scheduled or manual start" },
      { label: "Preparation", detail: "Draft & context gathering" },
      { label: "Human Review", detail: "Approval checkpoint" },
      { label: "Execution", detail: "Rate-limited action" },
    ],
    flow: "Human-in-the-loop pipeline",
  },
  course: {
    title: "Curriculum Structure",
    nodes: [
      { label: "Foundations", detail: "Core AI concepts" },
      { label: "Practice", detail: "Hands-on exercises" },
      { label: "Outcomes", detail: "Applied understanding" },
    ],
    flow: "Progressive learning",
  },
};

export function ArchitectureDiagram({ type }: ArchitectureDiagramProps) {
  const diagram = diagrams[type];
  if (!diagram) return null;

  return (
    <div className="border border-[#DEDAD0] bg-[#F7F4EF] p-6 md:p-8">
      <div className="flex items-center justify-between gap-4 mb-6">
        <MetadataLabel accent>Architecture</MetadataLabel>
        <MetadataLabel>{diagram.flow}</MetadataLabel>
      </div>

      <h3 className="font-serif text-xl md:text-2xl font-normal text-[#141413] mb-6">
        {diagram.title}
      </h3>

      {/* SVG Flow Diagram */}
      <div className="relative overflow-x-auto">
        <div className="flex items-stretch gap-0 min-w-max">
          {diagram.nodes.map((node, idx) => (
            <div key={node.label} className="flex items-center">
              {/* Node */}
              <div className="border border-[#DEDAD0] bg-white px-5 py-4 min-w-[140px] text-center">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D9533F] mb-1.5">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <div className="text-sm font-medium text-[#141413] mb-1">
                  {node.label}
                </div>
                <div className="text-[11px] text-[#8C8980] leading-snug">
                  {node.detail}
                </div>
              </div>

              {/* Arrow connector */}
              {idx < diagram.nodes.length - 1 && (
                <div className="flex items-center px-2" aria-hidden="true">
                  <div className="w-6 h-px bg-[#DEDAD0]" />
                  <div className="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] border-l-[#D9533F]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
