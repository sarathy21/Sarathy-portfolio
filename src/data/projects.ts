export interface ProjectCaseStudy {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: "Documented" | "Concept" | "In Progress" | "Placeholder";
  summary: string;
  overview: string;
  motivation: string;
  approach: string;
  workflowSteps: { label: string; detail: string }[];
  architectureType:
    | "portfolioforge"
    | "openbot"
    | "job-portal"
    | "thirukkural"
    | "billing"
    | "linkedin"
    | "course";
  tech: string[];
  challengesAndLearning: string;
  futureDirection: string;
  screenshotsNote: string;
  link?: string;
  github?: string;
  featured?: boolean;
}

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    slug: "portfolioforge",
    number: "01",
    title: "PortfolioForge",
    subtitle: "A resume-to-portfolio generation platform.",
    category: "Product / Web Platform",
    status: "Documented",
    featured: true,
    summary:
      "Upload a resume and transform its structured information into a personal portfolio website.",
    overview:
      "PortfolioForge explores how static resume documents can be converted into structured, publishable personal websites. Instead of manually assembling layouts from scratch, a user uploads a resume and generates a portfolio from its information.",
    motivation:
      "Many students and early-career builders have strong project histories locked inside PDF resumes while lacking the time to design and deploy a dedicated personal site.",
    approach:
      "The experience centers on a guided upload-to-preview flow: parsing resume sections, organizing experience and projects into structured fields, and rendering a clean web presentation.",
    workflowSteps: [
      {
        label: "01. Upload",
        detail: "User uploads a resume document into the platform interface.",
      },
      {
        label: "02. Structure",
        detail: "Key sections (summary, skills, projects, education) are extracted into editable fields.",
      },
      {
        label: "03. Review",
        detail: "User inspects and refines the structured portfolio content.",
      },
      {
        label: "04. Generate",
        detail: "A personal portfolio website is generated from the confirmed information.",
      },
    ],
    architectureType: "portfolioforge",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Cloud Storage"],
    challengesAndLearning:
      "[Placeholder: Key technical trade-offs in document parsing accuracy, layout flexibility, and preview rendering will be documented here.]",
    futureDirection:
      "Expanding template variety, finer editorial control over generated sections, and smoother custom domain publishing.",
    screenshotsNote:
      "[Placeholder: Verified product interface screenshots of the upload flow and generated portfolio preview will be placed here.]",
  },
  {
    slug: "openbot",
    number: "02",
    title: "OpenBot — Multi-Agent AI Workforce",
    subtitle: "Coordinated specialized agents operating within clear boundaries.",
    category: "Multi-Agent Systems",
    status: "In Progress",
    featured: true,
    summary:
      "A personal AI workforce vision composed of specialized agents that coordinate tasks, tools, and workflows.",
    overview:
      "OpenBot explores the concept of a personal AI employee: rather than a single monolithic prompt, work is routed through an orchestrator to specialized agents that execute bounded tasks inside a cloud-hosted environment.",
    motivation:
      "Single-turn chat interfaces break down when tasks require multi-step coordination, tool usage, and asynchronous follow-ups.",
    approach:
      "Designing a structured delegation pipeline where the user sets intent, an orchestrator decomposes and assigns work, specialized agents interact with tools, and messaging-based notifications keep the user informed.",
    workflowSteps: [
      {
        label: "User",
        detail: "Defines the goal, constraints, and approval boundaries.",
      },
      {
        label: "Orchestrator",
        detail: "Decomposes intent and routes subtasks to the appropriate agent.",
      },
      {
        label: "Specialized Agents",
        detail: "Focused agents execute domain-specific reasoning within strict limits.",
      },
      {
        label: "Tools / Tasks",
        detail: "Sandboxed tool execution inside a cloud-hosted agent environment.",
      },
      {
        label: "Results",
        detail: "Verified outputs and messaging-based notifications delivered back to the user.",
      },
    ],
    architectureType: "openbot",
    tech: ["Multi-Agent Orchestration", "Cloud Environment", "AI Workflows", "Messaging"],
    challengesAndLearning:
      "Balancing high autonomy with strict operational limits, predictable handoffs between agents, and clear human-in-the-loop visibility.",
    futureDirection:
      "Refining agent coordination protocols, persistent task memory, and richer notification channels.",
    screenshotsNote:
      "[Placeholder: System interface captures and execution trace views will be added once finalized.]",
  },
  {
    slug: "personal-ai-course",
    number: "03",
    title: "Personal AI Course",
    subtitle: "An AI learning initiative structured around practical understanding.",
    category: "AI Learning Initiative",
    status: "Placeholder",
    summary:
      "A personal initiative exploring how artificial intelligence concepts can be organized into an accessible learning path.",
    overview:
      "[Placeholder: Detailed overview, target audience, and pedagogical approach for the Personal AI Course are awaiting confirmation.]",
    motivation:
      "Documenting and structuring AI concepts in a clear, approachable format helps bridge the gap between rapid tooling changes and foundational understanding.",
    approach:
      "[Placeholder: Curriculum structure, module breakdown, and learning format will be populated here once finalized.]",
    workflowSteps: [
      {
        label: "01. Foundations",
        detail: "[Placeholder: Core concepts and mental models — awaiting confirmation.]",
      },
      {
        label: "02. Applied Practice",
        detail: "[Placeholder: Hands-on exercises and guided explorations — awaiting confirmation.]",
      },
      {
        label: "03. Outcomes",
        detail: "[Placeholder: Learning outcomes and project milestones — awaiting confirmation.]",
      },
    ],
    architectureType: "course",
    tech: ["Curriculum Design", "AI Concepts", "Documentation"],
    challengesAndLearning:
      "[Placeholder: Reflections on structuring complex AI topics for clarity will be added here.]",
    futureDirection:
      "[Placeholder: Publication format and platform plans are yet to be confirmed.]",
    screenshotsNote:
      "[Placeholder: Course outline previews and visual materials will be added when available.]",
  },
  {
    slug: "job-portal",
    number: "04",
    title: "Job Portal System",
    subtitle: "Fullstack web application with separated Next.js and Spring Boot layers.",
    category: "Fullstack Application",
    status: "Documented",
    summary:
      "A job portal application pairing a Next.js frontend with a Spring Boot backend and MySQL persistence.",
    overview:
      "The Job Portal System is built around a clean separation between a modern React/Next.js client interface and a structured Spring Boot REST backend backed by MySQL.",
    motivation:
      "Exploring enterprise-style fullstack architecture by combining TypeScript-driven frontend ergonomics with Java Spring Boot service design and relational data modeling.",
    approach:
      "Decoupling presentation from business logic through well-defined API contracts, allowing the Next.js frontend and Spring Boot backend to evolve independently.",
    workflowSteps: [
      {
        label: "Next.js Client",
        detail: "Handles routing, UI state, and responsive candidate/listing views.",
      },
      {
        label: "REST API Layer",
        detail: "Spring Boot controllers validate requests and enforce domain rules.",
      },
      {
        label: "MySQL Database",
        detail: "Relational schema stores structured listings and application records.",
      },
    ],
    architectureType: "job-portal",
    tech: ["Next.js", "Spring Boot", "MySQL", "REST API"],
    challengesAndLearning:
      "Designing clean API boundaries between Next.js and Spring Boot, managing relational data integrity in MySQL, and structuring fullstack error handling.",
    futureDirection:
      "[Placeholder: Additional filtering, search refinements, and deployment notes will be documented here.]",
    screenshotsNote:
      "[Placeholder: Verified screenshots of the portal interface and listing views will be placed here.]",
  },
  {
    slug: "thirukkural-ai",
    number: "05",
    title: "Thirukkural AI Chatbot",
    subtitle: "Bringing classical Tamil literature to life through conversational AI.",
    category: "Conversational AI & Culture",
    status: "Documented",
    summary:
      "A conversational chatbot helping users explore Thirukkural in Tamil or English via WhatsApp and serverless AWS.",
    overview:
      "Developed a conversational chatbot that helps users explore Thirukkural by asking questions in Tamil or English. The bot responds with relevant Kurals and their meanings, making classical Tamil literature more accessible through modern AI.",
    motivation:
      "Classical Tamil wisdom in the Thirukkural is timeless, yet discovering relevant couplets for everyday questions often requires navigating dense indexes.",
    approach:
      "Pairing conversational intent handling with WhatsApp via Twilio API for familiar, real-time interaction, backed by an AWS serverless architecture for scalability and cost-efficiency.",
    workflowSteps: [
      {
        label: "User Query",
        detail: "User asks a question in Tamil or English on WhatsApp.",
      },
      {
        label: "Twilio & API Gateway",
        detail: "Routes incoming messages into the serverless backend.",
      },
      {
        label: "Amazon Lex & Lambda",
        detail: "Processes conversational intent and queries stored Kural records.",
      },
      {
        label: "DynamoDB Response",
        detail: "Returns relevant Kurals and meanings back to the user.",
      },
    ],
    architectureType: "thirukkural",
    tech: [
      "Amazon Lex",
      "AWS Lambda",
      "DynamoDB",
      "API Gateway",
      "Twilio API",
    ],
    challengesAndLearning:
      "Supporting bilingual (Tamil and English) literary queries within a lightweight serverless flow while keeping responses clear and culturally respectful.",
    futureDirection:
      "[Placeholder: Expanded commentary exploration and web interface experiments will be added here.]",
    screenshotsNote:
      "[Placeholder: Conversational WhatsApp interaction captures will be added here.]",
  },
  {
    slug: "billing-software",
    number: "06",
    title: "Billing Software",
    subtitle: "A desktop billing interface built with Electron and Tailwind CSS.",
    category: "Desktop Application",
    status: "Concept",
    summary:
      "Desktop billing application concept focused on fast invoice workflows and clean local UI.",
    overview:
      "This project explores building a dedicated desktop billing application using Electron and Tailwind CSS, prioritizing keyboard-friendly entry, clear invoice hierarchy, and responsive desktop layouts.",
    motivation:
      "Many small-scale billing tools feel cluttered and dated. Applying modern web typography and layout discipline inside Electron creates a calmer, faster daily workflow.",
    approach:
      "Combining Electron's desktop shell with Tailwind CSS utility styling to deliver a structured invoice creation and line-item calculation interface.",
    workflowSteps: [
      {
        label: "Item Entry",
        detail: "Structured line-item input inside a focused desktop window.",
      },
      {
        label: "Invoice Preview",
        detail: "Clear typographic layout for reviewing totals and bill details.",
      },
      {
        label: "Local Desktop Shell",
        detail: "Packaged with Electron for native-like desktop execution.",
      },
    ],
    architectureType: "billing",
    tech: ["Electron", "Tailwind CSS", "TypeScript"],
    challengesAndLearning:
      "Designing desktop-appropriate density, clear visual hierarchy for tabular numbers, and Electron window/UI responsiveness.",
    futureDirection:
      "[Placeholder: Local storage format and printable export refinements will be documented here.]",
    screenshotsNote:
      "[Placeholder: Desktop application window screenshots will be placed here.]",
  },
  {
    slug: "linkedin-automation",
    number: "07",
    title: "LinkedIn Automation",
    subtitle: "Human-approved workflow orchestration for LinkedIn activities.",
    category: "Workflow Automation",
    status: "Concept",
    summary:
      "Structured automation workflows for LinkedIn-related tasks with explicit human approval and reliability guardrails.",
    overview:
      "LinkedIn Automation explores how repetitive preparation and scheduling tasks around LinkedIn content and outreach workflows can be orchestrated while keeping human judgment in control.",
    motivation:
      "Consistent professional presence requires preparation, drafting, and organization—tasks that benefit from structured automation without sacrificing authenticity.",
    approach:
      "Designing an approval-gated workflow: drafting and preparation steps are automated, but final actions require explicit human review and confirmation.",
    workflowSteps: [
      {
        label: "Trigger & Prep",
        detail: "Workflow gathers context or prepares a structured draft.",
      },
      {
        label: "Human Approval",
        detail: "Explicit review checkpoint before any external action proceeds.",
      },
      {
        label: "Controlled Execution",
        detail: "Rate-aware, reliable execution with clear status logging.",
      },
    ],
    architectureType: "linkedin",
    tech: ["Workflow Orchestration", "Automation Design", "Human-in-the-Loop"],
    challengesAndLearning:
      "Ensuring reliability, respecting platform boundaries, and designing frictionless human-approval checkpoints so automation remains responsible.",
    futureDirection:
      "[Placeholder: Further workflow reliability patterns and scheduling explorations will be added here.]",
    screenshotsNote:
      "[Placeholder: Workflow graph and approval interface captures will be added here.]",
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECT_CASE_STUDIES.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = PROJECT_CASE_STUDIES.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  const prev =
    index > 0 ? PROJECT_CASE_STUDIES[index - 1] : undefined;
  const next =
    index < PROJECT_CASE_STUDIES.length - 1
      ? PROJECT_CASE_STUDIES[index + 1]
      : undefined;
  return { prev, next };
}
