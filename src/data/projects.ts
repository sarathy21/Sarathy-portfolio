export interface ProjectCaseStudy {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: "Documented" | "Concept" | "In Progress" | "Placeholder";
  statusNote: string;
  role: string;
  summary: string;
  overview: string;
  motivation: string;
  objective: string;
  approach: string;
  implementationDetails: string;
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
    statusNote: "Concept & product workflow documented; repository details being documented.",
    role: "Creator & Fullstack Builder (Personal Project)",
    featured: true,
    summary:
      "Upload a resume and transform its structured information into a personal portfolio website.",
    overview:
      "PortfolioForge explores how static resume documents can be converted into structured, publishable personal websites. Instead of manually assembling layouts from scratch, a user uploads a resume and generates a portfolio from its information.",
    motivation:
      "Many students and early-career builders have strong project histories locked inside PDF resumes while lacking the time to design and deploy a dedicated personal site.",
    objective:
      "Streamline the transition from a static resume document to a structured, editable personal web portfolio.",
    approach:
      "The experience centers on a guided upload-to-preview flow: parsing resume sections, organizing experience and projects into structured fields, and rendering a clean web presentation.",
    implementationDetails:
      "Details being documented — core design centers on Next.js, TypeScript, Tailwind CSS, and cloud storage integration for resume ingestion and structured field output.",
    workflowSteps: [
      {
        label: "01. Upload",
        detail: "User uploads a resume document into the platform interface.",
      },
      {
        label: "02. Structure",
        detail:
          "Key sections (summary, skills, projects, education) are mapped into editable fields.",
      },
      {
        label: "03. Review",
        detail: "User inspects and refines the structured portfolio content.",
      },
      {
        label: "04. Generate",
        detail:
          "A personal portfolio website is generated from the confirmed information.",
      },
    ],
    architectureType: "portfolioforge",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Cloud Storage"],
    challengesAndLearning:
      "Details being documented — primary focus areas include document parsing consistency, layout flexibility, and keeping generated sections easy to refine.",
    futureDirection:
      "Expanding layout variety, finer editorial control over generated sections, and smoother custom publishing options.",
    screenshotsNote:
      "Details being documented — verified product interface screenshots will be added once captured from the active build.",
  },
  {
    slug: "openbot",
    number: "02",
    title: "OpenBot — Multi-Agent System",
    subtitle: "Coordinated specialized agents operating within strict boundaries.",
    category: "Multi-Agent Systems",
    status: "In Progress",
    statusNote:
      "Active exploration & architecture design — distinguishing explored multi-agent patterns from confirmed operational production integrations.",
    role: "System Designer & Explorer (Personal Project)",
    featured: true,
    summary:
      "A personal AI workforce vision composed of specialized agents that coordinate tasks, tools, and workflows.",
    overview:
      "OpenBot explores the concept of a personal AI workforce: rather than relying on one monolithic prompt, work is routed through an orchestrator to specialized agents that operate inside a cloud-hosted environment within explicit limits.",
    motivation:
      "Single-turn chat interfaces break down when workflows require multi-step coordination, bounded tool usage, and asynchronous follow-ups.",
    objective:
      "Design an orchestration model where specialized agents coordinate tasks with high autonomy inside strict operational boundaries and human visibility.",
    approach:
      "Separating explored direction (cloud-hosted agent environment, orchestrator-to-agent delegation, and messaging-based notifications) into clear stages: User → Orchestrator → Specialized Agents → Tools / Tasks → Results.",
    implementationDetails:
      "Concept / exploration — current documentation covers the architectural boundary model and task delegation flow; production external integrations are not claimed as operational.",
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
        detail:
          "Focused agents execute domain-specific reasoning within strict limits.",
      },
      {
        label: "Tools / Tasks",
        detail:
          "Bounded tool execution explored inside a cloud-hosted agent environment.",
      },
      {
        label: "Results",
        detail:
          "Outputs and messaging-based notifications delivered back to the user.",
      },
    ],
    architectureType: "openbot",
    tech: [
      "Multi-Agent Orchestration",
      "Cloud Environment",
      "AI Workflows",
      "Messaging",
    ],
    challengesAndLearning:
      "Balancing autonomy with strict safety limits, designing predictable handoffs between agents, and keeping messaging-based notifications clear.",
    futureDirection:
      "Refining agent coordination boundaries, task state tracking, and verified tool sandboxing.",
    screenshotsNote:
      "Details being documented — interface captures will be added once the interactive workspace reaches a verified milestone.",
  },
  {
    slug: "personal-ai-course",
    number: "03",
    title: "Personal AI Course",
    subtitle: "An AI learning initiative currently in early structuring.",
    category: "AI Learning Initiative",
    status: "Placeholder",
    statusNote:
      "Concept / exploration — curriculum, modules, target audience, and publication status have not yet been confirmed.",
    role: "Details being documented",
    summary:
      "A personal initiative exploring how artificial intelligence concepts could be organized into an accessible learning path.",
    overview:
      "Details being documented — overview, module structure, and intended audience for the Personal AI Course are not yet confirmed and will be added once finalized.",
    motivation:
      "Structuring foundational AI ideas clearly helps bridge the gap between fast-moving tools and core mental models.",
    objective:
      "Details being documented — learning objectives and curriculum scope are awaiting confirmation.",
    approach:
      "Concept / exploration — reserving space for an editable curriculum outline without assuming unpublished modules.",
    implementationDetails:
      "Details being documented — no published course platform or finalized modules are claimed at this stage.",
    workflowSteps: [
      {
        label: "01. Foundations",
        detail: "Details being documented — core concepts awaiting confirmation.",
      },
      {
        label: "02. Practice",
        detail: "Details being documented — practical exercises awaiting confirmation.",
      },
      {
        label: "03. Outcomes",
        detail: "Details being documented — learning milestones awaiting confirmation.",
      },
    ],
    architectureType: "course",
    tech: ["Curriculum Design", "AI Concepts", "Documentation"],
    challengesAndLearning:
      "Details being documented — reflections will be added as the initiative takes shape.",
    futureDirection:
      "Details being documented — format and release plans remain unconfirmed.",
    screenshotsNote:
      "Details being documented — no course screenshots or curriculum previews exist yet.",
  },
  {
    slug: "job-portal",
    number: "04",
    title: "Job Portal System",
    subtitle:
      "Fullstack web application with separated Next.js and Spring Boot layers.",
    category: "Fullstack Application",
    status: "Documented",
    statusNote:
      "Architecture documented (Next.js frontend, Spring Boot backend, MySQL database); specific feature inventory being documented.",
    role: "Fullstack Developer (Personal Project)",
    summary:
      "A job portal application pairing a Next.js frontend with a Spring Boot backend and MySQL persistence.",
    overview:
      "The Job Portal System is built around a clean separation between a modern React/Next.js client interface and a structured Spring Boot REST backend backed by MySQL.",
    motivation:
      "Exploring fullstack application architecture by combining TypeScript-driven frontend ergonomics with Java Spring Boot service design and relational data modeling.",
    objective:
      "Connect a responsive Next.js user interface to a structured Spring Boot API layer persisted in MySQL.",
    approach:
      "Decoupling presentation from business logic through well-defined REST API contracts so frontend views and backend services stay cleanly separated.",
    implementationDetails:
      "Uses Next.js for the client interface, Spring Boot for REST endpoints and service logic, and MySQL for relational persistence. Detailed role and screen-level features are being documented.",
    workflowSteps: [
      {
        label: "Next.js Client",
        detail: "Handles routing, UI state, and responsive web views.",
      },
      {
        label: "REST API Layer",
        detail:
          "Spring Boot controllers validate requests and handle service logic.",
      },
      {
        label: "MySQL Database",
        detail: "Relational schema stores structured portal records.",
      },
    ],
    architectureType: "job-portal",
    tech: ["Next.js", "Spring Boot", "MySQL", "REST API"],
    challengesAndLearning:
      "Designing clean API boundaries between Next.js and Spring Boot, managing relational data integrity in MySQL, and structuring fullstack error handling.",
    futureDirection:
      "Details being documented — search refinements and verified deployment notes will be added when confirmed.",
    screenshotsNote:
      "Details being documented — verified screenshots of the portal interface will be placed here.",
  },
  {
    slug: "thirukkural-ai",
    number: "05",
    title: "Thirukkural AI Chatbot",
    subtitle:
      "Bringing classical Tamil literature to life through conversational AI.",
    category: "Conversational AI & Culture",
    status: "Documented",
    statusNote:
      "Documented serverless architecture (Amazon Lex, AWS Lambda, DynamoDB, API Gateway, Twilio API).",
    role: "Creator & Cloud Developer (Personal Project)",
    summary:
      "A conversational chatbot helping users explore Thirukkural in Tamil or English via WhatsApp and serverless AWS.",
    overview:
      "Developed a conversational chatbot that helps users explore Thirukkural by asking questions in Tamil or English. The bot responds with relevant Kurals and their meanings, making classical Tamil literature more accessible through modern AI.",
    motivation:
      "Classical Tamil wisdom in the Thirukkural is timeless, yet discovering relevant couplets for everyday questions often requires navigating dense indexes.",
    objective:
      "Make classical Thirukkural couplets and meanings discoverable through natural Tamil and English conversation on WhatsApp.",
    approach:
      "Pairing conversational intent handling with WhatsApp via Twilio API for real-time interaction, backed by an AWS serverless architecture for scalability and cost-efficiency.",
    implementationDetails:
      "Built using Amazon Lex for conversational intent handling, AWS Lambda for serverless compute, API Gateway for webhook routing, DynamoDB for storing Kural records, and Twilio API for WhatsApp messaging.",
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
        detail:
          "Processes conversational intent and queries stored Kural records.",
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
      "Details being documented — expanded commentary exploration and web interface experiments.",
    screenshotsNote:
      "Details being documented — verified WhatsApp conversation captures will be added here.",
  },
  {
    slug: "billing-software",
    number: "06",
    title: "Billing Software",
    subtitle: "A desktop billing interface built with Electron and Tailwind CSS.",
    category: "Desktop Application",
    status: "Concept",
    statusNote:
      "Concept / exploration — focused on desktop invoice workflows using Electron and Tailwind CSS.",
    role: "Desktop UI & Application Builder (Personal Project)",
    summary:
      "Desktop billing application concept focused on structured invoice workflows and clean local UI.",
    overview:
      "This project explores building a dedicated desktop billing application using Electron and Tailwind CSS, prioritizing keyboard-friendly entry, clear invoice hierarchy, and responsive desktop layouts.",
    motivation:
      "Many small-scale billing tools feel cluttered and dated. Applying modern web typography and layout discipline inside Electron creates a calmer, faster workflow.",
    objective:
      "Explore clean desktop UI ergonomics and structured invoice presentation within an Electron shell.",
    approach:
      "Combining Electron's desktop shell with Tailwind CSS utility styling to structure invoice creation and line-item views without claiming unverified tax or payment gateway integrations.",
    implementationDetails:
      "Concept / exploration — built around Electron and Tailwind CSS for the desktop interface; no external payment gateway or tax compliance integrations are claimed.",
    workflowSteps: [
      {
        label: "Item Entry",
        detail: "Structured line-item input inside a focused desktop window.",
      },
      {
        label: "Invoice Preview",
        detail:
          "Clear typographic layout for reviewing totals and bill details.",
      },
      {
        label: "Desktop Shell",
        detail: "Packaged with Electron for native-like desktop execution.",
      },
    ],
    architectureType: "billing",
    tech: ["Electron", "Tailwind CSS", "TypeScript"],
    challengesAndLearning:
      "Designing desktop-appropriate density, clear visual hierarchy for tabular numbers, and Electron window responsiveness.",
    futureDirection:
      "Details being documented — local persistence structure and printable layout refinements.",
    screenshotsNote:
      "Details being documented — desktop application window screenshots will be placed here.",
  },
  {
    slug: "linkedin-automation",
    number: "07",
    title: "LinkedIn Automation",
    subtitle:
      "Human-approved workflow orchestration for LinkedIn-related activities.",
    category: "Workflow Automation",
    status: "Concept",
    statusNote:
      "Concept / exploration — designed explicitly around human approval checkpoints and responsible automation boundaries.",
    role: "Workflow Designer (Concept Exploration)",
    summary:
      "Structured automation workflows for LinkedIn-related preparation tasks with explicit human approval and reliability guardrails.",
    overview:
      "LinkedIn Automation explores how repetitive preparation and organization tasks around LinkedIn content workflows can be structured while keeping human judgment in full control.",
    motivation:
      "Maintaining thoughtful professional communication requires drafting and organization—steps that can be assisted systematically without surrendering authenticity or violating platform rules.",
    objective:
      "Explore reliable, approval-gated workflow orchestration where preparation is assisted and every external action requires explicit human sign-off.",
    approach:
      "Designing an approval-gated workflow: context preparation and drafting steps are structured, while final actions are blocked until reviewed and approved by a human.",
    implementationDetails:
      "Concept / exploration — emphasizes human-in-the-loop control, rate awareness, and explicit boundaries rather than unrestricted automated account activity.",
    workflowSteps: [
      {
        label: "Trigger & Prep",
        detail: "Workflow gathers context or prepares a structured draft.",
      },
      {
        label: "Human Approval",
        detail:
          "Explicit review checkpoint before any external step proceeds.",
      },
      {
        label: "Controlled Execution",
        detail: "Bounded, transparent status logging under user control.",
      },
    ],
    architectureType: "linkedin",
    tech: [
      "Workflow Orchestration",
      "Automation Design",
      "Human-in-the-Loop",
    ],
    challengesAndLearning:
      "Respecting platform boundaries, preventing unintended automated actions, and designing clear human-approval checkpoints.",
    futureDirection:
      "Details being documented — further workflow reliability patterns and draft-assistance explorations.",
    screenshotsNote:
      "Details being documented — conceptual workflow views will be added when ready.",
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
