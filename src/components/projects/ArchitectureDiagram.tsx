"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import type { ProjectCaseStudy } from "@/data/projects";

interface ArchitectureDiagramProps {
  type: ProjectCaseStudy["architectureType"];
  isConceptual?: boolean;
}

const PORTFOLIOFORGE_LAYERS: {
  layer: string;
  accent: string;
  steps: { label: string; detail: string }[];
}[] = [
  {
    layer: "01 · Frontend & Authentication",
    accent: "border-[#3B3BFF]/30 bg-[#3B3BFF]/[0.04]",
    steps: [
      { label: "User", detail: "Browser visitor or returning owner" },
      { label: "Next.js Application", detail: "App Router UI, SSR & middleware" },
      { label: "Neon Managed Auth", detail: "Better Auth (@neondatabase/auth)" },
      { label: "Authenticated Session", detail: "Server-validated HTTP-only session" },
    ],
  },
  {
    layer: "02 · Private Storage & AI Processing",
    accent: "border-[#0E1330]/20 bg-[#F5F6FA]",
    steps: [
      { label: "Resume Upload", detail: "PDF upload (up to 4 MB)" },
      { label: "Private AWS S3", detail: "User-scoped keys & presigned URLs" },
      { label: "AI Processing with NVIDIA Nemotron", detail: "unpdf + Nemotron + Zod validation" },
      { label: "Structured Resume Data", detail: "Validated career & project JSON" },
    ],
  },
  {
    layer: "03 · Database & Specification",
    accent: "border-[#12A064]/30 bg-[#12A064]/[0.04]",
    steps: [
      { label: "Neon PostgreSQL", detail: "Owner-scoped relational storage" },
      { label: "Portfolio Specification", detail: "AI-assisted section & layout spec" },
      { label: "Template Rendering", detail: "Structured portfolio preview" },
    ],
  },
  {
    layer: "04 · Editor & Controlled Publishing",
    accent: "border-[#D6F25B]/80 bg-[#D6F25B]/20",
    steps: [
      { label: "Visual Editor", detail: "Edit content, order & visibility" },
      { label: "Private Saved Portfolio", detail: "Private by default (is_published = FALSE)" },
      { label: "Optional Owner-Controlled Publishing", detail: "Explicit owner publish to /p/[slug]" },
    ],
  },
];

const diagrams: Record<
  ProjectCaseStudy["architectureType"],
  { title: string; nodes: { label: string; detail: string }[]; flow: string }
> = {
  portfolioforge: {
    title: "Next.js 16 + Neon Auth + Neon PostgreSQL + Private AWS S3 + NVIDIA Nemotron",
    nodes: [
      { label: "Neon Auth", detail: "Better Auth sessions" },
      { label: "Private AWS S3", detail: "Presigned PDF storage" },
      { label: "NVIDIA Nemotron", detail: "unpdf + Zod AI pipeline" },
      { label: "Neon PostgreSQL", detail: "Owner-scoped DB" },
      { label: "Editor & Publish", detail: "Private default / optional live" },
    ],
    flow: "Serverless Full-Stack Pipeline",
  },
  openbot: {
    title: "Multi-Agent Delegation Architecture",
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
    title: "Separated Fullstack Architecture",
    nodes: [
      { label: "Next.js Frontend", detail: "Client routing & UI" },
      { label: "Spring Boot API", detail: "REST controllers & logic" },
      { label: "MySQL Database", detail: "Relational persistence" },
    ],
    flow: "Client → REST API → Database",
  },
  thirukkural: {
    title: "AWS Serverless Conversational Flow",
    nodes: [
      { label: "WhatsApp", detail: "Tamil / English query" },
      { label: "Twilio API", detail: "Webhook relay" },
      { label: "API Gateway", detail: "Request ingestion" },
      { label: "Lambda + Lex", detail: "Intent & query logic" },
      { label: "DynamoDB", detail: "Kural & meaning store" },
    ],
    flow: "Event-driven AWS Serverless",
  },
  billing: {
    title: "Local Desktop Application Architecture",
    nodes: [
      { label: "Electron Shell", detail: "Local desktop window" },
      { label: "Tailwind CSS UI", detail: "Billing & invoice forms" },
      { label: "Local Workflow", detail: "Offline-capable desktop run" },
    ],
    flow: "Single-machine Electron App",
  },
  ecommerce: {
    title: "Next.js Storefront on Vercel",
    nodes: [
      { label: "Catalogue", detail: "~750 products, search & filters" },
      { label: "Cart", detail: "Minimum order ₹200" },
      { label: "COD Checkout", detail: "GST bill" },
      { label: "Order Tracking", detail: "Home delivery" },
    ],
    flow: "Browse → Cart → Checkout → Delivery",
  },
  linkedin: {
    title: "VPS-Hosted Approval-Gated Workflow",
    nodes: [
      { label: "VPS Trigger", detail: "Scheduled / server run" },
      { label: "Workflow Prep", detail: "Context & draft prep" },
      { label: "Human Approval", detail: "Manual review checkpoint" },
      { label: "Guarded Action", detail: "Execution + log output" },
    ],
    flow: "VPS → Prep → Approval → Guardrails",
  },
};

export function ArchitectureDiagram({
  type,
  isConceptual = false,
}: ArchitectureDiagramProps) {
  const diagram = diagrams[type];
  const prefersReducedMotion = useReducedMotion();

  if (!diagram) return null;

  return (
    <div className="rounded-3xl border border-[#DCDFEC] bg-[#FFFFFF] p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <MetadataLabel accent>
          {isConceptual
            ? "Conceptual Architecture Diagram"
            : "System Architecture Diagram"}
        </MetadataLabel>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#F5F6FA] border border-[#DCDFEC] text-[#55597A]">
          {diagram.flow}
        </span>
      </div>

      <h3 className="font-display text-xl md:text-2xl font-bold text-[#0E1330] mb-8">
        {diagram.title}
      </h3>

      {type === "portfolioforge" ? (
        <div className="space-y-4">
          {PORTFOLIOFORGE_LAYERS.map((group) => (
            <div
              key={group.layer}
              className={`rounded-2xl border p-4 sm:p-5 ${group.accent}`}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#0E1330] font-semibold mb-3">
                {group.layer}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {group.steps.map((step, sIdx) => (
                  <div
                    key={step.label}
                    className="rounded-xl bg-[#FFFFFF] border border-[#DCDFEC] p-3.5 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold text-[#0E1330]">
                        {step.label}
                      </span>
                      {sIdx < group.steps.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="font-mono text-[11px] text-[#3B3BFF]"
                        >
                          →
                        </span>
                      ) : null}
                    </div>
                    <p className="text-[11px] text-[#55597A] leading-snug">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Animated Node & Path Flow */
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
                className="w-full md:w-[162px] rounded-2xl border border-[#DCDFEC] bg-[#F5F6FA] hover:border-[#3B3BFF] transition-colors px-4 py-4 text-left md:text-center"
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

              {idx < diagram.nodes.length - 1 && (
                <>
                  <svg
                    aria-hidden="true"
                    width="36"
                    height="16"
                    viewBox="0 0 36 16"
                    className="hidden md:block shrink-0"
                  >
                    <motion.line
                      x1="2"
                      y1="8"
                      x2="28"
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
                    <polygon points="27,4 34,8 27,12" fill="#3B3BFF" />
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
      )}

      {type === "openbot" && (
        <div className="mt-8 pt-6 border-t border-[#DCDFEC] grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#12A064]/25 bg-[#12A064]/5 p-4">
            <MetadataLabel accent className="mb-1.5 block">
              Completed Architecture
            </MetadataLabel>
            <div className="text-sm font-semibold text-[#0E1330]">
              Multi-Agent Delegation &amp; Cloud Boundary
            </div>
            <p className="mt-1 text-xs text-[#3A3F60] leading-relaxed">
              Specialized agent routing, strict autonomy limits, personal
              cloud-hosted environment, and messaging-based notifications.
            </p>
          </div>
          <div className="rounded-2xl border border-[#DCDFEC] bg-[#F5F6FA] p-4">
            <MetadataLabel className="mb-1.5 block">
              Operational Scope
            </MetadataLabel>
            <div className="text-sm font-semibold text-[#0E1330]">
              Completed — Personal Working System
            </div>
            <p className="mt-1 text-xs text-[#55597A] leading-relaxed">
              Actively working for bounded personal workflows inside a private
              cloud environment rather than a publicly hosted web service.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
