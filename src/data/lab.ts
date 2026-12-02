export type LabStatusLabel =
  | "Evolving"
  | "Foundation implemented"
  | "Experimental"
  | "Exploring"
  | "Hands-on exploration";

export interface LabEntry {
  id: string;
  number: string;
  code: string;
  title: string;
  featuredLabel: string;
  featuredSubject: string;
  description: string;
  details: string[];
  tags: string[];
  status: LabStatusLabel;
  truthNote: string;
  pipelineMotif?: string;
  verifiedLink?: {
    label: string;
    href: string;
  };
}

export const LAB_ENTRIES: LabEntry[] = [
  {
    id: "lab-01",
    number: "LAB 01",
    code: "lab://01-multi-agent",
    title: "Multi-Agent Systems",
    featuredLabel: "Featured experiments",
    featuredSubject: "OpenBot and NexusAI",
    description:
      "Exploring how multiple specialized AI agents can collaborate, delegate tasks and coordinate workflows.",
    details: [
      "Multi-agent orchestration",
      "Specialized agent roles",
      "Task delegation and coordination",
      "LangGraph and agent workflow exploration",
      "VPS-based execution experiments",
    ],
    tags: ["Multi-Agent", "LangGraph", "VPS"],
    status: "Evolving",
    truthNote:
      "OpenBot and NexusAI are separate projects; no shared implementation is implied.",
    pipelineMotif:
      "Orchestrator → Specialized Role Agents → Coordination → VPS Experiments",
    verifiedLink: {
      label: "OpenBot case study",
      href: "/projects/openbot",
    },
  },
  {
    id: "lab-02",
    number: "LAB 02",
    code: "lab://02-research-rag",
    title: "AI Research & RAG",
    featuredLabel: "Featured experiment",
    featuredSubject: "AI Research Assistant for Smart Agriculture",
    description:
      "Exploring how AI can assist research workflows, retrieve relevant knowledge and support technical research-paper generation.",
    details: [
      "Retrieval-Augmented Generation exploration",
      "PostgreSQL and pgvector",
      "NVIDIA NIM embeddings",
      "FastAPI backend",
      "IoT-based smart agriculture research domain",
    ],
    tags: ["RAG", "PostgreSQL", "pgvector", "NVIDIA NIM", "FastAPI"],
    status: "Foundation implemented",
    truthNote:
      "Retrieval and backend foundation explored; not claimed as production-ready.",
    pipelineMotif:
      "Smart Agri / IoT Query → NVIDIA NIM Embeddings → pgvector → FastAPI",
  },
  {
    id: "lab-03",
    number: "LAB 03",
    code: "lab://03-workflow-automation",
    title: "Browser & Workflow Automation",
    featuredLabel: "Featured experiment",
    featuredSubject: "Automated Backlink Submission",
    description:
      "Experimenting with browser automation and workflow orchestration to reduce repetitive web-based tasks.",
    details: [
      "Playwright browser automation",
      "Google Sheets integration",
      "n8n workflow exploration",
      "HTML extraction and website inspection",
      "CAPTCHA and Cloudflare bot-detection limitations",
      "Human intervention when automation cannot safely proceed",
    ],
    tags: ["Playwright", "Google Sheets", "n8n"],
    status: "Experimental",
    truthNote:
      "Honest constraint: pauses for human intervention on CAPTCHA or Cloudflare gates.",
    pipelineMotif:
      "Google Sheets → Playwright + HTML Inspect → Human Gate (CAPTCHA / Cloudflare)",
  },
  {
    id: "lab-04",
    number: "LAB 04",
    code: "lab://04-personal-assistant",
    title: "Personal AI Assistant",
    featuredLabel: "Featured explorations",
    featuredSubject: "Hermes and Local LLMs",
    description:
      "Exploring the idea of a personal AI assistant capable of working with tools, handling tasks and supporting everyday workflows.",
    details: [
      "Hermes agent installation and exploration",
      "Local LLM experimentation",
      "Meta Muse Glimmer 30B research",
      "GGUF quantization exploration",
      "Hardware and GPU memory limitations",
    ],
    tags: ["Hermes", "Local LLMs", "GGUF"],
    status: "Exploring",
    truthNote:
      "Evaluates quantization and GPU memory limits; 30B model was researched, not deployed locally.",
  },
  {
    id: "lab-05",
    number: "LAB 05",
    code: "lab://05-infrastructure",
    title: "Infrastructure Playground",
    featuredLabel: "Featured explorations",
    featuredSubject: "Linux, VPS and Cloud Infrastructure",
    description:
      "Exploring the infrastructure behind applications — from Linux servers and containers to virtual machines and hosting environments.",
    details: [
      "Ubuntu VPS environments",
      "Linux administration exploration",
      "Docker and container management",
      "Azure virtual machines",
      "AWS infrastructure and services",
      "Server hosting and management",
    ],
    tags: ["Ubuntu VPS", "Docker", "Azure", "AWS"],
    status: "Hands-on exploration",
    truthNote:
      "Hands-on experimentation playground across Linux hosts, containers, and VMs.",
  },
];
