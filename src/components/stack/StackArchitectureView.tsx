"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type StackGroup = "Frontend" | "Backend" | "Cloud" | "AI & Automation";

interface StackNode {
  id: string;
  label: string;
  group: StackGroup;
  x: number; // 0..1000 SVG coordinate
  y: number; // 0..440 SVG coordinate
  explanation: string;
}

interface StackEdge {
  id: string;
  from: string;
  to: string;
}

const GROUPS: { name: StackGroup }[] = [
  { name: "Frontend" },
  { name: "Backend" },
  { name: "Cloud" },
  { name: "AI & Automation" },
];

const STACK_NODES: StackNode[] = [
  {
    id: "nextjs",
    label: "Next.js",
    group: "Frontend",
    x: 125,
    y: 72,
    explanation:
      "App Router foundation for Sarathy.me, PortfolioForge, and the Job Portal System frontend.",
  },
  {
    id: "react",
    label: "React JS",
    group: "Frontend",
    x: 125,
    y: 152,
    explanation:
      "Component-driven UI layer powering interactive state and responsive views.",
  },
  {
    id: "typescript",
    label: "TypeScript",
    group: "Frontend",
    x: 125,
    y: 232,
    explanation:
      "Strict type safety across frontend interfaces, stores, and desktop/web builds.",
  },
  {
    id: "tailwind",
    label: "Tailwind CSS",
    group: "Frontend",
    x: 125,
    y: 312,
    explanation:
      "Utility-first styling used across web applications and the Billing Software concept.",
  },
  {
    id: "electron",
    label: "Electron",
    group: "Frontend",
    x: 125,
    y: 388,
    explanation:
      "Desktop shell pairing with Tailwind CSS for the Billing Software application concept.",
  },
  {
    id: "springboot",
    label: "Spring Boot",
    group: "Backend",
    x: 375,
    y: 72,
    explanation:
      "Separated REST API layer for the Job Portal System connected to Next.js and MySQL.",
  },
  {
    id: "mysql",
    label: "MySQL",
    group: "Backend",
    x: 375,
    y: 152,
    explanation:
      "Relational database persistence layer for the Job Portal System.",
  },
  {
    id: "nodejs",
    label: "Node.js",
    group: "Backend",
    x: 375,
    y: 232,
    explanation:
      "JavaScript server runtime explored alongside Express.js for web APIs and tooling.",
  },
  {
    id: "express",
    label: "Express.js",
    group: "Backend",
    x: 375,
    y: 312,
    explanation:
      "Lightweight Node.js HTTP routing and backend experimentation.",
  },
  {
    id: "dynamodb",
    label: "DynamoDB",
    group: "Backend",
    x: 375,
    y: 388,
    explanation:
      "Serverless NoSQL storage backing the Thirukkural AI Chatbot Kural records.",
  },
  {
    id: "awss3",
    label: "AWS S3",
    group: "Cloud",
    x: 625,
    y: 72,
    explanation:
      "Object storage layer explored for cloud asset and document handling.",
  },
  {
    id: "apigateway",
    label: "API Gateway",
    group: "Cloud",
    x: 625,
    y: 152,
    explanation:
      "Routes webhook requests between Twilio/WhatsApp and AWS Lambda for Thirukkural AI.",
  },
  {
    id: "awslambda",
    label: "AWS Lambda",
    group: "Cloud",
    x: 625,
    y: 232,
    explanation:
      "Serverless compute executing Thirukkural AI Chatbot logic and event workflows.",
  },
  {
    id: "amazonlex",
    label: "Amazon Lex",
    group: "Cloud",
    x: 625,
    y: 312,
    explanation:
      "Conversational intent handling for Tamil and English queries in Thirukkural AI.",
  },
  {
    id: "vercel",
    label: "Vercel · Render",
    group: "Cloud",
    x: 625,
    y: 388,
    explanation:
      "Cloud deployment platforms explored alongside Microsoft Azure in skill practice.",
  },
  {
    id: "multiagent",
    label: "Multi-Agent Systems",
    group: "AI & Automation",
    x: 875,
    y: 88,
    explanation:
      "Core direction of OpenBot — orchestrator delegating scoped tasks to specialized agents.",
  },
  {
    id: "gemini",
    label: "Gemini API",
    group: "AI & Automation",
    x: 875,
    y: 176,
    explanation:
      "Generative AI API explored for language workflows and intelligent assistants.",
  },
  {
    id: "nvidianim",
    label: "NVIDIA NIM",
    group: "AI & Automation",
    x: 875,
    y: 264,
    explanation:
      "Inference endpoints explored in AI integration experiments.",
  },
  {
    id: "twilio",
    label: "Twilio API",
    group: "AI & Automation",
    x: 875,
    y: 344,
    explanation:
      "Connects WhatsApp messaging in real time to the Thirukkural AI serverless flow.",
  },
  {
    id: "workflows",
    label: "Workflow Automation",
    group: "AI & Automation",
    x: 875,
    y: 404,
    explanation:
      "Approval-gated orchestration explored in LinkedIn Automation and personal tooling.",
  },
];

const STACK_EDGES: StackEdge[] = [
  { id: "e1", from: "nextjs", to: "springboot" },
  { id: "e2", from: "nextjs", to: "awss3" },
  { id: "e3", from: "nextjs", to: "vercel" },
  { id: "e4", from: "react", to: "nextjs" },
  { id: "e5", from: "typescript", to: "nodejs" },
  { id: "e6", from: "tailwind", to: "electron" },
  { id: "e7", from: "springboot", to: "mysql" },
  { id: "e8", from: "nodejs", to: "express" },
  { id: "e9", from: "apigateway", to: "awslambda" },
  { id: "e10", from: "awslambda", to: "amazonlex" },
  { id: "e11", from: "dynamodb", to: "awslambda" },
  { id: "e12", from: "apigateway", to: "twilio" },
  { id: "e13", from: "awslambda", to: "gemini" },
  { id: "e14", from: "multiagent", to: "gemini" },
  { id: "e15", from: "multiagent", to: "nvidianim" },
  { id: "e16", from: "multiagent", to: "workflows" },
];

function getConnectedIds(nodeId: string): string[] {
  const connected = new Set<string>();
  for (const edge of STACK_EDGES) {
    if (edge.from === nodeId) connected.add(edge.to);
    if (edge.to === nodeId) connected.add(edge.from);
  }
  return Array.from(connected);
}

/** Shared interactive SVG technology architecture diagram (desktop) + accessible vertical list (mobile). */
export function StackArchitectureView() {
  const [activeId, setActiveId] = useState<string>("nextjs");
  const prefersReducedMotion = useReducedMotion();

  const activeNode =
    STACK_NODES.find((n) => n.id === activeId) ?? STACK_NODES[0];
  const activeConnections = getConnectedIds(activeNode.id);

  const isEdgeHighlighted = (edge: StackEdge) =>
    edge.from === activeNode.id || edge.to === activeNode.id;

  const isNodeConnected = (nodeId: string) =>
    nodeId === activeNode.id || activeConnections.includes(nodeId);

  return (
    <div>
      {/* Inspector Strip */}
      <div className="mb-6 rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#12A064]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#3B3BFF]">
              {activeNode.group}
            </span>
            <span className="text-[#DCDFEC]">·</span>
            <span className="font-display text-base font-bold text-[#0E1330]">
              {activeNode.label}
            </span>
          </div>
          <p className="text-sm text-[#3A3F60] max-w-[68ch]">
            {activeNode.explanation}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {activeConnections.map((connId) => {
            const target = STACK_NODES.find((n) => n.id === connId);
            if (!target) return null;
            return (
              <button
                key={connId}
                type="button"
                onClick={() => setActiveId(connId)}
                className="font-mono text-[10px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-full bg-[#D6F25B]/55 border border-[#0E1330]/15 text-[#0E1330] hover:bg-[#D6F25B] transition-colors"
              >
                ↔ {target.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Visual SVG Technology Architecture Diagram */}
      <div className="hidden md:block rounded-3xl bg-[#FFFFFF] border border-[#DCDFEC] p-6 lg:p-8">
        <div className="grid grid-cols-4 gap-4 mb-4 pb-3 border-b border-[#DCDFEC]">
          {GROUPS.map((group) => (
            <div
              key={group.name}
              className="text-center font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A]"
            >
              {group.name}
            </div>
          ))}
        </div>

        <div className="relative w-full h-[440px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 440"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {STACK_EDGES.map((edge, idx) => {
              const fromNode = STACK_NODES.find((n) => n.id === edge.from);
              const toNode = STACK_NODES.find((n) => n.id === edge.to);
              if (!fromNode || !toNode) return null;

              const active = isEdgeHighlighted(edge);
              const midX = (fromNode.x + toNode.x) / 2;
              const pathD = `M ${fromNode.x} ${fromNode.y} C ${midX} ${fromNode.y}, ${midX} ${toNode.y}, ${toNode.x} ${toNode.y}`;

              return (
                <motion.path
                  key={edge.id}
                  d={pathD}
                  fill="none"
                  stroke={active ? "#3B3BFF" : "#DCDFEC"}
                  strokeWidth={active ? 2.5 : 1.5}
                  strokeOpacity={active ? 1 : 0.75}
                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.7,
                    delay: prefersReducedMotion ? 0 : idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              );
            })}
          </svg>

          {STACK_NODES.map((node) => {
            const isSelected = node.id === activeNode.id;
            const isConnected = isNodeConnected(node.id);

            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                aria-pressed={isSelected}
                style={{
                  left: `${(node.x / 1000) * 100}%`,
                  top: `${(node.y / 440) * 100}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-3.5 py-2 rounded-full font-mono text-xs transition-all border whitespace-nowrap ${
                  isSelected
                    ? "bg-[#3B3BFF] border-[#3B3BFF] text-[#FFFFFF] shadow-[0_8px_20px_rgba(59,59,255,0.28)] scale-105 z-20"
                    : isConnected
                    ? "bg-[#D6F25B] border-[#0E1330] text-[#0E1330] font-medium z-10"
                    : "bg-[#FFFFFF] border-[#DCDFEC] text-[#3A3F60] hover:border-[#3B3BFF]"
                }`}
              >
                {node.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Accessible Vertical Interactive List */}
      <div className="md:hidden space-y-4">
        {GROUPS.map((group) => {
          const nodes = STACK_NODES.filter((n) => n.group === group.name);
          return (
            <div
              key={group.name}
              className="rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-4 space-y-3"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A]">
                {group.name}
              </div>
              <div className="flex flex-wrap gap-2">
                {nodes.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  const isConnected = isNodeConnected(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveId(node.id)}
                      aria-pressed={isSelected}
                      className={`px-3 py-2 rounded-full font-mono text-xs border transition-colors ${
                        isSelected
                          ? "bg-[#3B3BFF] border-[#3B3BFF] text-[#FFFFFF]"
                          : isConnected
                          ? "bg-[#D6F25B]/70 border-[#0E1330]/30 text-[#0E1330]"
                          : "bg-[#F5F6FA] border-[#DCDFEC] text-[#3A3F60]"
                      }`}
                    >
                      {node.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
