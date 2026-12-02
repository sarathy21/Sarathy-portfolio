export type ProjectStatusLabel =
  | "Live"
  | "Completed"
  | "Operational"
  | "Deployed"
  | "Local Desktop Application"
  | "Prototype"
  | "In Development";

export interface TechCategoryGroup {
  category:
    | "Frontend"
    | "Backend"
    | "Database"
    | "APIs & Integrations"
    | "AI / ML"
    | "Cloud Infrastructure"
    | "Deployment & DevOps"
    | "Development Tools";
  items: string[];
}

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: ProjectStatusLabel;
  hostingEnvironment: string;
  statusNote: string;
  role: string;
  roleResponsibilities: string[];
  summary: string;
  overview: string;
  motivation: string;
  problemStatement: string;
  useCases: {
    intendedUsers: string;
    scenarios: string[];
    valueDelivered: string;
  };
  tech: string[];
  techCategories: TechCategoryGroup[];
  architectureType:
    | "portfolioforge"
    | "openbot"
    | "job-portal"
    | "thirukkural"
    | "billing"
    | "linkedin";
  architectureOverview: {
    isConceptual: boolean;
    summary: string;
    components: string[];
    dataFlow: string;
    environment: string;
  };
  workflowSteps: { label: string; detail: string }[];
  implementation: {
    completed: string[];
    partial: string[];
    experimental: string[];
    planned: string[];
  };
  challengesAndSolutions: string;
  screenshotsNote: string;
  screenshotsNeeded: string[];
  learnings: string;
  futureImprovements: string[];
  productVision?: string;
  coreFeatures?: string[];
  aiProcessingDetails?: {
    stage: string;
    detail: string;
  }[];
  customizationCapabilities?: {
    area: string;
    detail: string;
  }[];
  publishingStatusNote?: string;
  engineeringDecisions?: {
    title: string;
    problem: string;
    whyItMattered: string;
    solution: string;
    decision: string;
  }[];
  securityEngineering?: {
    summary: string;
    controls: string[];
    scopeNote: string;
  };
  link?: string;
  github?: string;
  featured?: boolean;
}

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    slug: "portfolioforge",
    number: "01",
    title: "PortfolioForge",
    subtitle: "From a static resume to an editable digital identity.",
    category: "AI-Powered Career Platform",
    status: "Live",
    hostingEnvironment:
      "Vercel Production (Next.js 16 App Router & API Route Handlers · portfolioforge.sarathy.me)",
    statusNote:
      "Implemented locally, configured with Neon Managed Auth, Neon PostgreSQL, and AWS S3, and deployed on Vercel at portfolioforge.sarathy.me (HTTP 200 verified). Authenticated in-app flows require sign-up/login; genuine product screenshots and further UI refinements are still pending.",
    role: "Creator & Fullstack Engineer (Personal Product)",
    roleResponsibilities: [
      "Unified Next.js 16 App Router frontend and serverless API Route Handlers (/api/*) deployed on Vercel",
      "Email/password authentication, HTTP-only session cookies, and route protection via Neon Managed Auth (Better Auth / @neondatabase/auth)",
      "Owner-scoped Neon PostgreSQL schema (profiles, resumes, portfolios, portfolio_events) with @neondatabase/serverless and versioned SQL migrations",
      "Private AWS S3 PDF upload pipeline (up to 4 MB) using user-specific object keys and short-lived presigned URLs",
      "NVIDIA Nemotron AI pipeline (unpdf text extraction, Zod-validated resume parsing, portfolio specification generation, and AI writing copilot)",
      "Visual editor for editing personal info, career sections, project content, section ordering, visibility, and owner-controlled publishing",
    ],
    featured: true,
    link: "https://portfolioforge.sarathy.me",
    github: "https://github.com/sarathy21/portfolioforge-ai",
    summary:
      "A personal AI-powered career platform built to simplify turning a PDF resume into an editable digital portfolio—combining Next.js 16, Neon Managed Auth, Neon PostgreSQL, private AWS S3 storage, and NVIDIA Nemotron.",
    overview:
      "PortfolioForge is a personal product built to simplify turning a static PDF resume into a customizable personal portfolio website. Users create an account, upload their PDF resume to private S3 storage, let NVIDIA Nemotron extract structured career data and design an initial portfolio specification, then preview, edit sections, control visibility, and save privately or publish on their own terms.",
    motivation:
      "A resume contains structured professional information, but presenting it as a personal website usually requires manual content organization, design decisions, and implementation.",
    problemStatement:
      "A resume contains structured professional information, but presenting it as a personal website usually requires manual content organization, design decisions and implementation. PortfolioForge explores a more streamlined workflow using AI-assisted resume extraction and customizable portfolio generation.",
    productVision:
      "Eliminate blank-page setup by extracting grounded resume details into an AI-assisted portfolio specification while keeping the human author in control—free to select templates, edit personal and project content, rearrange sections, toggle visibility, save privately, and publish explicitly.",
    useCases: {
      intendedUsers:
        "Students, software developers, and job seekers who already maintain a PDF resume and want a customizable portfolio site without coding from scratch.",
      scenarios: [
        "Signing up and uploading a PDF resume to generate structured career data and an initial portfolio presentation.",
        "Previewing templates, refining personal info, career entries, and project descriptions, and reordering or hiding sections.",
        "Saving private drafts in Neon PostgreSQL to revisit later and explicitly publishing when ready.",
      ],
      valueDelivered:
        "Bridges static PDF resumes and editable web portfolios through schema-validated AI extraction, private-by-default storage, and structured editing.",
    },
    coreFeatures: [
      "Neon Managed Auth (Better Auth via @neondatabase/auth) supporting email/password signup, login, email verification, password reset, and protected routes",
      "Private AWS S3 PDF upload (up to 4 MB) stored under user-specific keys (resumes/<userId>/<uuid>.pdf) with server-side ownership checks and short-lived presigned URLs",
      "PDF text extraction via unpdf and NVIDIA Nemotron structured extraction + portfolio specification design validated with Zod schemas",
      "Template selection and portfolio preview prior to saving or publishing",
      "Visual editor for updating personal info, career sections, and project content alongside section reordering and visibility toggles",
      "AI writing copilot integrated inside the editor with bounded timeouts and deterministic fallbacks",
      "Neon PostgreSQL persistence (profiles, resumes, portfolios, portfolio_events) with private-by-default portfolios and explicit owner-controlled publishing",
      "Original standalone Express backend preserved in backend/ for reference while production runs on Next.js API Route Handlers",
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Motion",
      "Lucide Icons",
      "Neon Managed Auth",
      "Neon PostgreSQL",
      "NVIDIA Nemotron",
      "AWS S3",
      "Zod",
      "Vercel",
    ],
    techCategories: [
      {
        category: "Frontend",
        items: [
          "Next.js 16 (App Router)",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "Motion",
          "Lucide Icons",
        ],
      },
      {
        category: "Backend",
        items: [
          "Next.js API Route Handlers (/api/*)",
          "Neon Managed Auth (Better Auth via @neondatabase/auth)",
          "unpdf & Zod validation",
          "Legacy Express backend (preserved in repository backend/ only)",
        ],
      },
      {
        category: "Database",
        items: [
          "Neon PostgreSQL (@neondatabase/serverless)",
          "profiles, resumes, portfolios, portfolio_events tables",
          "UUID-based user ownership (neon_auth.user foreign keys)",
        ],
      },
      {
        category: "AI / ML",
        items: [
          "NVIDIA Nemotron (nvidia/nemotron-3.5-lightning-30b-a3b)",
          "OpenAI-compatible SDK integration",
          "Structured resume extraction, portfolio design spec & AI writing copilot",
        ],
      },
      {
        category: "Cloud Infrastructure",
        items: [
          "AWS S3 (@aws-sdk/client-s3, @aws-sdk/s3-request-presigner)",
          "Private user-specific object keys & short-lived presigned URLs",
        ],
      },
      {
        category: "Deployment & DevOps",
        items: [
          "Vercel (auto-deployed from main)",
          "Production domain: portfolioforge.sarathy.me",
        ],
      },
    ],
    architectureType: "portfolioforge",
    architectureOverview: {
      isConceptual: false,
      summary:
        "Full-stack Next.js 16 App Router application deployed on Vercel serving UI pages, SSR views, and serverless API Route Handlers (/api/*). Neon Managed Auth (Better Auth) validates user sessions, Neon PostgreSQL persists owner-scoped relational data via UUID keys, AWS S3 stores private uploaded PDFs behind short-lived presigned URLs, and NVIDIA Nemotron runs structured extraction and design generation. The original Express server in backend/ is preserved only as legacy reference.",
      components: [
        "Next.js 16 Application & API Route Handlers (UI, middleware.ts, /api/*)",
        "Neon Managed Auth / Better Auth (@neondatabase/auth, requireAuthenticatedUser)",
        "Private AWS S3 Storage (resumes/<userId>/<uuid>.pdf + ownership-checked presigned URLs)",
        "AI Processing Layer (unpdf + NVIDIA Nemotron + Zod schema validation)",
        "Neon PostgreSQL (@neondatabase/serverless — profiles, resumes, portfolios, portfolio_events)",
        "Visual Editor & Owner-Controlled Publishing (private by default, explicit /p/[slug] publish)",
      ],
      dataFlow:
        "User → Next.js Application → Neon Managed Auth → Authenticated Session → Resume Upload → Private AWS S3 → AI Processing with NVIDIA Nemotron → Structured Resume Data → Neon PostgreSQL → Portfolio Specification → Template Rendering → Visual Editor → Private Saved Portfolio → Optional Owner-Controlled Publishing",
      environment:
        "Vercel Production (portfolioforge.sarathy.me) with Neon Managed Auth, Neon PostgreSQL, and AWS S3",
    },
    workflowSteps: [
      {
        label: "01. Account Creation & Auth",
        detail:
          "Users register or sign in via Neon Managed Auth (Better Auth) with signed HTTP-only session cookies and protected dashboard/API access.",
      },
      {
        label: "02. PDF Resume Upload",
        detail:
          "Authenticated users upload a PDF resume (up to 4 MB) directly to private user-scoped AWS S3 object keys using short-lived presigned URLs.",
      },
      {
        label: "03. Text Extraction & AI Analysis",
        detail:
          "Server API handlers parse PDF text with unpdf and send extracted text to NVIDIA Nemotron for structured career analysis.",
      },
      {
        label: "04. Structured Resume Data",
        detail:
          "Extracted resume fields are validated against Zod schemas and saved to owner-scoped Neon PostgreSQL tables.",
      },
      {
        label: "05. AI-Assisted Portfolio Design",
        detail:
          "NVIDIA Nemotron produces a structured portfolio specification to organize sections and initial presentation.",
      },
      {
        label: "06. Template Selection",
        detail:
          "Users choose from available portfolio templates aligned with their extracted resume data.",
      },
      {
        label: "07. Portfolio Preview",
        detail:
          "Users preview the generated portfolio layout and rendered sections before committing changes.",
      },
      {
        label: "08. Editing Content",
        detail:
          "Users edit personal information, career sections, and project descriptions directly inside the editor.",
      },
      {
        label: "09. Section Order & Visibility",
        detail:
          "Users rearrange section ordering and toggle individual section visibility controls.",
      },
      {
        label: "10. Save & Return Later",
        detail:
          "Portfolios save privately by default in Neon PostgreSQL so users can return anytime to iterate or explicitly publish.",
      },
    ],
    aiProcessingDetails: [
      {
        stage: "PDF Text Extraction (unpdf)",
        detail:
          "Extracts selectable text from user-owned PDF buffers stored in private AWS S3 before invoking the model.",
      },
      {
        stage: "Structured Resume Extraction (NVIDIA Nemotron + Zod)",
        detail:
          "Uses NVIDIA Nemotron (nvidia/nemotron-3.5-lightning-30b-a3b) via the OpenAI-compatible SDK with Zod schema validation and bounded timeouts.",
      },
      {
        stage: "Portfolio Specification & AI Copilot",
        detail:
          "Generates an editable portfolio specification from structured resume data and provides bounded writing copilot assistance with deterministic fallbacks.",
      },
    ],
    customizationCapabilities: [
      {
        area: "Personal Information",
        detail:
          "Edit headline, summary, bio, and contact fields directly inside the editor without re-uploading a PDF.",
      },
      {
        area: "Career & Project Sections",
        detail:
          "Update extracted education, experience, skills, and project content inside dedicated structured sections.",
      },
      {
        area: "Section Ordering & Visibility",
        detail:
          "Rearrange section order and toggle visibility switches to control what renders in preview and published views.",
      },
      {
        area: "Template Switching & Saving",
        detail:
          "Switch templates and save private revisions in Neon PostgreSQL to return and refine later.",
      },
    ],
    securityEngineering: {
      summary:
        "PortfolioForge enforces server-side session identity, owner-scoped database queries, private S3 storage, and private-by-default publishing boundaries across its Next.js API Route Handlers.",
      controls: [
        "Email/password authentication with signup, login, verification, and password reset via Neon Managed Auth (Better Auth / @neondatabase/auth)",
        "Session-based server-side authentication (requireAuthenticatedUser) and protected dashboard/API routes (middleware.ts)",
        "User identity derived strictly from the authenticated server session rather than trusting client-supplied IDs",
        "Parameterized Neon PostgreSQL queries filtered by user_id and validated UUID parameters (assertValidUuid)",
        "Private AWS S3 resume keys (resumes/<userId>/<uuid>.pdf) with server-side ownership checks before generating presigned download URLs",
        "Private-by-default portfolios (is_published = FALSE) with explicit owner-controlled publishing (PATCH /api/portfolios/[portfolioId]/publish)",
        "Public routes (/p/[slug], /api/portfolios/slug/[slug]) return 404 unless published and omit internal user_id, extracted_text, and s3_key fields",
      ],
      scopeNote:
        "Repository includes automated security and isolation tests (scripts/security-isolation.test.ts). The application is not claimed to have undergone an external penetration test or independent security audit.",
    },
    implementation: {
      completed: [
        "Implemented locally & configured in Neon/Vercel: Next.js 16 App Router UI and serverless API Route Handlers (/api/*)",
        "Neon Managed Auth (Better Auth) with protected dashboard routes and session-validated APIs",
        "Neon PostgreSQL relational schema (001_init.sql: profiles, resumes, portfolios, portfolio_events) with UUID ownership",
        "Private AWS S3 PDF storage with server-side ownership checks and short-lived presigned URLs",
        "NVIDIA Nemotron structured extraction, Zod validation, portfolio specification, visual editor, and owner-controlled publishing",
        "Deployed to Vercel production at https://portfolioforge.sarathy.me (HTTP 200 verified)",
      ],
      partial: [
        "Authenticated in-app user journeys in production require user login and were not interactively exercised without credentials during this portfolio review",
      ],
      experimental: [
        "Original standalone Express backend preserved in backend/ for repository reference only (not used by production)",
      ],
      planned: [
        "Capture and embed genuine product screenshots across upload, editor, and published portfolio views",
        "Continue iterative template and publishing refinements based on usage",
      ],
    },
    challengesAndSolutions:
      "Key engineering concerns addressed across data structuring, identity isolation, private storage, and serverless constraints.",
    engineeringDecisions: [
      {
        title: "Structuring Inconsistent Resume Content",
        problem:
          "Uploaded PDF resumes vary widely in formatting, section naming, and line breaks before reaching downstream templates.",
        whyItMattered:
          "Unstructured or unpredictable fields make reliable template rendering and section editing fragile.",
        solution:
          "Paired unpdf text extraction with NVIDIA Nemotron structured parsing and strict Zod schema validation before writing records to Neon PostgreSQL.",
        decision:
          "Store normalized structured resume JSON separately from presentation layout specs so templates stay decoupled from parsing.",
      },
      {
        title: "Keeping AI-Generated Portfolios Editable",
        problem:
          "One-shot generated sites can trap users if layout and text are baked into static HTML.",
        whyItMattered:
          "Real users need to fix phrasing, update project details, reorder sections, and hide entries over time.",
        solution:
          "Generated a structured portfolio specification persisted in Neon PostgreSQL and rendered it through an editor supporting content edits, section reordering, and visibility toggles.",
        decision:
          "Treat AI generation as the editable starting specification rather than a locked final output.",
      },
      {
        title: "Identity Isolation, Private S3 & Publishing Boundaries",
        problem:
          "Multi-user resume uploads and saved drafts require strict boundaries between private owner data and public portfolio pages.",
        whyItMattered:
          "Preventing cross-user access to uploaded PDFs, extracted resume text, or unpublished drafts is critical in a multi-user platform.",
        solution:
          "Derived user_id strictly from Neon Auth sessions, filtered SQL by owner UUID, stored resumes under private user keys with ownership-checked presigned URLs, and defaulted portfolios to is_published = FALSE.",
        decision:
          "Require explicit owner publishing actions and strip internal fields (user_id, extracted_text, s3_key) from public slug responses.",
      },
      {
        title: "Serverless Constraints & Full-Stack Consolidation",
        problem:
          "Splitting Next.js and a standalone Express backend introduced extra deployment complexity and cold/timeout constraints.",
        whyItMattered:
          "Running unified serverless Route Handlers on Vercel requires bounded AI request timeouts and clean DB connection handling.",
        solution:
          "Consolidated production APIs into Next.js 16 Route Handlers using @neondatabase/serverless, bounded NVIDIA NIM timeouts with fallbacks, and kept the original Express server in backend/ for reference.",
        decision:
          "Adopt a single Vercel + Neon serverless architecture while keeping legacy backend/ untouched as historical reference.",
      },
    ],
    screenshotsNote:
      "Product screenshots are pending — genuine captures of the authenticated upload workflow, visual editor, and published portfolio view have not yet been added to this repository.",
    screenshotsNeeded: [
      "Authenticated dashboard and PDF resume upload screen",
      "Visual editor showing editable career sections, reordering, and visibility controls",
      "Published portfolio view on portfolioforge.sarathy.me",
    ],
    learnings:
      "Building and migrating PortfolioForge to Next.js Route Handlers, Neon Managed Auth, Neon PostgreSQL, and private AWS S3 highlighted how closely data modeling, session-derived ownership, bounded serverless AI calls, and editable UI state depend on each other.",
    futureImprovements: [
      "Add verified screenshots once authenticated flow captures are prepared",
      "Continue refining template options and editor ergonomics",
    ],
  },
  {
    slug: "openbot",
    number: "02",
    title: "OpenBot — Multi-Agent System",
    subtitle: "Coordinated specialized agents operating within strict boundaries.",
    category: "Multi-Agent Systems",
    status: "Completed",
    hostingEnvironment:
      "Personal Cloud-Hosted Environment (Private Working System)",
    statusNote:
      "Completed and working for personal use. Routes tasks from an orchestrator to specialized agents inside a personal cloud-hosted environment; kept private rather than publicly hosted.",
    role: "Creator & Systems Builder (Personal Project)",
    roleResponsibilities: [
      "Multi-agent orchestration architecture and task routing",
      "Boundary and autonomy limit enforcement",
      "Personal cloud environment and messaging notification workflow",
    ],
    featured: true,
    summary:
      "A working personal AI workforce composed of specialized agents that coordinate tasks and workflows within strict limits.",
    overview:
      "OpenBot is a completed, working personal multi-agent system: tasks are routed through an orchestrator to specialized agents inside a personal cloud-hosted environment with bounded autonomy and messaging-based notifications.",
    motivation:
      "Single-turn chat interfaces break down when tasks require multi-step coordination, scoped tool execution, and asynchronous status updates.",
    problemStatement:
      "Conventional single-prompt AI chats struggle to delegate multi-step work cleanly, enforce strict operational limits, or notify users asynchronously when background tasks finish.",
    useCases: {
      intendedUsers:
        "Personal multi-agent workflow system operated privately by Sarathy.",
      scenarios: [
        "Delegating a multi-step personal goal to an orchestrator that splits work across specialized agents.",
        "Receiving messaging-based notifications when bounded tasks complete or require human confirmation.",
      ],
      valueDelivered:
        "Delivers coordinated multi-step agent execution safely inside explicit personal operational boundaries.",
    },
    tech: [
      "Multi-Agent Orchestration",
      "Cloud-Hosted Environment",
      "Messaging Notifications",
    ],
    techCategories: [
      {
        category: "AI / ML",
        items: ["Multi-Agent Orchestration", "Specialized Agent Delegation"],
      },
      {
        category: "Cloud Infrastructure",
        items: ["Personal Cloud-Hosted Agent Environment"],
      },
      {
        category: "APIs & Integrations",
        items: ["Messaging-Based Notifications"],
      },
    ],
    architectureType: "openbot",
    architectureOverview: {
      isConceptual: false,
      summary:
        "Working personal orchestration pipeline where user intent passes through an orchestrator to specialized agents invoking bounded tools inside a personal cloud environment, returning outputs via messaging.",
      components: [
        "User interface / messaging entry point",
        "Orchestrator for task decomposition and routing",
        "Specialized agents with scoped responsibilities",
        "Tools / Tasks execution boundary inside personal cloud environment",
      ],
      dataFlow:
        "User → Orchestrator → Specialized Agents → Tools / Tasks → Results",
      environment: "Personal cloud-hosted agent environment (private use)",
    },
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
          "Bounded task execution running inside a personal cloud-hosted agent environment.",
      },
      {
        label: "Results",
        detail:
          "Outputs and messaging-based notifications delivered back to the user.",
      },
    ],
    implementation: {
      completed: [
        "Orchestrator-to-agent delegation model and strict boundary enforcement",
        "Working personal cloud-hosted agent environment",
        "Messaging-based task notifications and bounded multi-agent execution",
      ],
      partial: [],
      experimental: [],
      planned: [
        "Additional specialized agent capabilities for personal workflows (future iterations)",
      ],
    },
    challengesAndSolutions: "Development challenges to be documented.",
    screenshotsNote:
      "Private personal system — sanitized execution or interface captures may be added without exposing personal workspace credentials or data.",
    screenshotsNeeded: [
      "Sanitized orchestrator task routing view or execution log",
      "Messaging notification interaction capture",
    ],
    learnings:
      "Designing and running OpenBot reinforced that autonomy is only practical when paired with explicit boundaries, predictable handoffs, and clear human visibility.",
    futureImprovements: [
      "Expand personal workflow tools as new tasks arise (planned)",
      "Add sanitized execution trace captures for case-study documentation",
    ],
  },
  {
    slug: "job-portal",
    number: "03",
    title: "Job Portal System",
    subtitle:
      "Fullstack web application with separated Next.js and Spring Boot layers.",
    category: "Fullstack Web Application",
    status: "Completed",
    hostingEnvironment: "Local / Fullstack Architecture (Deployment to be confirmed)",
    statusNote:
      "Documented fullstack architecture combining Next.js frontend, Spring Boot backend, and MySQL database. Public deployment URL to be confirmed.",
    role: "Fullstack Developer (Personal Project)",
    roleResponsibilities: [
      "Frontend application development with Next.js",
      "REST API backend implementation with Spring Boot",
      "Relational database schema design with MySQL",
      "Frontend-to-backend API integration",
    ],
    summary:
      "A job portal web application pairing a Next.js frontend with a Spring Boot REST backend and MySQL persistence.",
    overview:
      "The Job Portal System is a fullstack web application built around a clean separation between a Next.js client interface and a Spring Boot REST API backed by a MySQL relational database.",
    motivation:
      "Practicing multi-tier fullstack engineering by pairing modern React/Next.js frontend ergonomics with Java Spring Boot backend services and relational SQL persistence.",
    problemStatement:
      "Needed a structured fullstack project to practice clean separation of concerns between client UI, RESTful business logic, and relational database persistence.",
    useCases: {
      intendedUsers: "Job seekers and listing administrators (Details to be confirmed).",
      scenarios: [
        "Browsing and interacting with job listings through a Next.js web interface.",
        "Persisting and querying structured portal records through Spring Boot REST APIs backed by MySQL.",
      ],
      valueDelivered:
        "Provides a decoupled, maintainable fullstack architecture where frontend and backend layers evolve independently.",
    },
    tech: ["Next.js", "Spring Boot", "MySQL", "REST API"],
    techCategories: [
      {
        category: "Frontend",
        items: ["Next.js"],
      },
      {
        category: "Backend",
        items: ["Spring Boot", "REST API"],
      },
      {
        category: "Database",
        items: ["MySQL"],
      },
    ],
    architectureType: "job-portal",
    architectureOverview: {
      isConceptual: false,
      summary:
        "Three-tier separated architecture: Next.js client communicates over HTTP REST endpoints with a Spring Boot service layer, which persists data in MySQL.",
      components: [
        "Next.js frontend for routing and user interface",
        "Spring Boot REST controllers and service layer",
        "MySQL relational database",
      ],
      dataFlow: "Next.js Client → HTTP REST API → Spring Boot → MySQL Database",
      environment: "Separated frontend and backend services (hosting details to be confirmed)",
    },
    workflowSteps: [
      {
        label: "01. Next.js Client",
        detail: "Handles routing, UI state, and responsive web views.",
      },
      {
        label: "02. REST API Layer",
        detail:
          "Spring Boot controllers validate requests and execute backend logic.",
      },
      {
        label: "03. MySQL Persistence",
        detail: "Relational tables store structured portal records.",
      },
    ],
    implementation: {
      completed: [
        "Frontend and backend separation between Next.js and Spring Boot",
        "REST API integration connecting UI views to MySQL persistence",
      ],
      partial: ["Details to be confirmed — full inventory of user roles and authentication"],
      experimental: [],
      planned: [
        "Advanced search and filtering refinements (planned)",
        "Confirmed public deployment notes (planned)",
      ],
    },
    challengesAndSolutions: "Development challenges to be documented.",
    screenshotsNote:
      "Details to be confirmed — verified screenshots of the Job Portal web interface are needed.",
    screenshotsNeeded: [
      "Job listings interface in Next.js",
      "API / database schema or admin view",
    ],
    learnings:
      "Strengthened practical understanding of REST API contracts, CORS/integration boundaries between Next.js and Spring Boot, and relational modeling in MySQL.",
    futureImprovements: [
      "Document full role-based workflows and verified screenshots (planned)",
      "Add public deployment configuration if hosted online (planned)",
    ],
  },
  {
    slug: "thirukkural-ai",
    number: "04",
    title: "Thirukkural AI Chatbot",
    subtitle:
      "Bilingual Tamil & English conversational chatbot on WhatsApp and serverless AWS.",
    category: "Conversational AI & Cloud",
    status: "Completed",
    hostingEnvironment: "AWS Serverless + WhatsApp (Twilio API)",
    statusNote:
      "Documented working project combining Amazon Lex, AWS Lambda, API Gateway, DynamoDB, and Twilio WhatsApp integration.",
    role: "Creator & Cloud Developer (Personal Project)",
    roleResponsibilities: [
      "Conversational intent design in Amazon Lex",
      "Serverless backend logic in AWS Lambda",
      "DynamoDB data modeling for Kural storage",
      "API Gateway & Twilio WhatsApp webhook integration",
    ],
    summary:
      "A conversational chatbot helping users explore Thirukkural in Tamil or English via WhatsApp and serverless AWS.",
    overview:
      "Developed a conversational chatbot that helps users explore Thirukkural by asking questions in Tamil or English. The bot responds instantly with relevant Kurals and their meanings, making classical Tamil literature more accessible through WhatsApp and AWS serverless architecture.",
    motivation:
      "Classical Tamil wisdom in the Thirukkural is timeless, yet finding relevant couplets for everyday questions often requires searching dense literary indexes.",
    problemStatement:
      "Readers wanting quick, meaningful Thirukkural couplets in either Tamil or English lacked a frictionless conversational interface inside everyday messaging.",
    useCases: {
      intendedUsers:
        "Tamil literature enthusiasts, students, and everyday readers exploring Thirukkural in Tamil or English.",
      scenarios: [
        "Sending a natural-language question in Tamil or English on WhatsApp.",
        "Receiving relevant Thirukkural couplets and explanations in real time.",
      ],
      valueDelivered:
        "Makes classical Tamil literature immediately accessible inside WhatsApp with serverless scalability and cost efficiency.",
    },
    tech: [
      "Amazon Lex",
      "AWS Lambda",
      "DynamoDB",
      "API Gateway",
      "Twilio API",
      "WhatsApp",
    ],
    techCategories: [
      {
        category: "AI / ML",
        items: ["Amazon Lex (Conversational Intent Handling)"],
      },
      {
        category: "Cloud Infrastructure",
        items: ["AWS Lambda", "API Gateway", "DynamoDB"],
      },
      {
        category: "APIs & Integrations",
        items: ["Twilio API (WhatsApp Integration)"],
      },
    ],
    architectureType: "thirukkural",
    architectureOverview: {
      isConceptual: false,
      summary:
        "Event-driven AWS serverless pipeline bridging WhatsApp messaging via Twilio through API Gateway into AWS Lambda, Amazon Lex, and DynamoDB.",
      components: [
        "WhatsApp client interface",
        "Twilio API for real-time WhatsApp message relay",
        "AWS API Gateway for webhook ingestion",
        "Amazon Lex & AWS Lambda for intent handling and query execution",
        "Amazon DynamoDB for Kural and meaning records",
      ],
      dataFlow:
        "WhatsApp User → Twilio API → API Gateway → AWS Lambda + Amazon Lex → DynamoDB → WhatsApp Reply",
      environment: "AWS Serverless Architecture",
    },
    workflowSteps: [
      {
        label: "01. User Query",
        detail: "User sends a question in Tamil or English on WhatsApp.",
      },
      {
        label: "02. Twilio & API Gateway",
        detail: "Twilio forwards the WhatsApp message to API Gateway.",
      },
      {
        label: "03. Lex & Lambda",
        detail:
          "Amazon Lex and AWS Lambda interpret intent and query Kural records.",
      },
      {
        label: "04. DynamoDB Reply",
        detail:
          "Matching Kural and meaning are returned back to WhatsApp in real time.",
      },
    ],
    implementation: {
      completed: [
        "Bilingual (Tamil & English) Kural search",
        "Real-time WhatsApp integration via Twilio API",
        "AWS Serverless backend using Lambda, API Gateway, Amazon Lex, and DynamoDB",
      ],
      partial: [],
      experimental: [],
      planned: [
        "Expanded commentary exploration (planned)",
        "Web interface companion (planned)",
      ],
    },
    challengesAndSolutions: "Development challenges to be documented.",
    screenshotsNote:
      "Details to be confirmed — verified WhatsApp conversation screenshots and AWS architecture console captures are needed.",
    screenshotsNeeded: [
      "WhatsApp conversation screenshot showing Tamil & English Kural queries",
      "AWS Lambda / Lex / DynamoDB flow capture",
    ],
    learnings:
      "Gained hands-on experience wiring event-driven AWS serverless components (API Gateway, Lambda, Lex, DynamoDB) to an external messaging webhook (Twilio).",
    futureImprovements: [
      "Add web-based exploration UI alongside WhatsApp (planned)",
      "Support richer thematic commentary lookups (planned)",
    ],
  },
  {
    slug: "billing-software",
    number: "05",
    title: "Billing Software",
    subtitle:
      "Locally running desktop billing application built with Electron and Tailwind CSS.",
    category: "Desktop Application",
    status: "Local Desktop Application",
    hostingEnvironment: "Local Desktop (Electron — Not an online web app)",
    statusNote:
      "Completed, working locally running desktop application built with Electron and Tailwind CSS. Not deployed as an online web application.",
    role: "Creator & Desktop UI Developer (Personal Project)",
    roleResponsibilities: [
      "Desktop application shell setup with Electron",
      "Billing interface and invoice workflow design with Tailwind CSS",
      "Local desktop UI responsiveness and tabular layout",
    ],
    summary:
      "A working locally running desktop billing application built with Electron and Tailwind CSS.",
    overview:
      "Billing Software is a working desktop application built with Electron and Tailwind CSS. Designed to run locally on a desktop machine rather than in a public browser, it provides a focused interface for billing and invoice workflows.",
    motivation:
      "Many small-scale billing utilities feel cluttered and slow. Packaging a clean web-styled interface inside Electron delivers a dedicated, distraction-free local desktop tool.",
    problemStatement:
      "Everyday billing tasks require a responsive, locally available desktop window with clear invoice hierarchy rather than relying on an internet connection or cluttered legacy forms.",
    useCases: {
      intendedUsers:
        "Local shop/desk operators or users needing a dedicated offline-capable desktop billing window.",
      scenarios: [
        "Launching the Electron desktop application locally without requiring a browser tab.",
        "Entering line items and reviewing structured invoice totals cleanly.",
      ],
      valueDelivered:
        "Runs locally as a native-style desktop window with clean Tailwind CSS typography and fast keyboard-friendly billing workflows.",
    },
    tech: ["Electron", "Tailwind CSS"],
    techCategories: [
      {
        category: "Frontend",
        items: ["Electron", "Tailwind CSS"],
      },
    ],
    architectureType: "billing",
    architectureOverview: {
      isConceptual: false,
      summary:
        "Single-machine Electron desktop application rendering a Tailwind CSS billing and invoice workflow inside a dedicated desktop window.",
      components: [
        "Electron main & renderer desktop shell",
        "Tailwind CSS billing and invoice UI",
      ],
      dataFlow:
        "Desktop Launch → Electron Window → Item Entry & Calculation → Invoice View",
      environment: "Local Desktop Operating System (Not hosted online)",
    },
    workflowSteps: [
      {
        label: "01. Launch Desktop App",
        detail: "Runs locally inside an Electron desktop window.",
      },
      {
        label: "02. Item Entry",
        detail: "User enters billing line items in a structured local form.",
      },
      {
        label: "03. Invoice Review",
        detail:
          "Clear typographic invoice layout displays line items and totals.",
      },
    ],
    implementation: {
      completed: [
        "Working Electron desktop application shell",
        "Billing interface and invoice workflow styled with Tailwind CSS",
      ],
      partial: ["Details to be confirmed — local storage/export specifics"],
      experimental: [],
      planned: [
        "Printable invoice export refinements (planned)",
        "Note: Tax/GST compliance or online payment gateways are not claimed",
      ],
    },
    challengesAndSolutions: "Development challenges to be documented.",
    screenshotsNote:
      "Desktop application screenshots are prioritized here since Billing Software runs locally and has no public web URL.",
    screenshotsNeeded: [
      "Desktop window screenshot of the billing entry screen",
      "Invoice preview / summary view screenshot",
    ],
    learnings:
      "Learned how desktop window sizing, tabular number alignment, and Electron packaging differ from standard browser web apps.",
    futureImprovements: [
      "Capture and embed verified desktop application screenshots (planned)",
      "Document local persistence and export options once finalized (planned)",
    ],
  },
  {
    slug: "linkedin-automation",
    number: "06",
    title: "LinkedIn Automation",
    subtitle:
      "Operational VPS-hosted automation workflows with human approval and reliability guardrails.",
    category: "Workflow Automation / VPS",
    status: "Operational",
    hostingEnvironment: "VPS-Hosted Automation Environment",
    statusNote:
      "Operational and running on a VPS. Built around explicit human approval checkpoints and reliability guardrails.",
    role: "Creator & Automation Builder (Personal Project)",
    roleResponsibilities: [
      "Workflow orchestration and approval-gate design",
      "VPS deployment and operational setup",
      "Reliability guardrail design",
    ],
    summary:
      "Operational LinkedIn-related automation workflows running on a VPS with human approval and reliability guardrails.",
    overview:
      "LinkedIn Automation is an operational workflow system running on a VPS that assists with LinkedIn-related activities while enforcing human approval checkpoints and reliability guardrails before external actions proceed.",
    motivation:
      "Consistent LinkedIn workflows involve repetitive preparation and scheduling steps that benefit from reliable VPS execution, provided human judgment remains in control.",
    problemStatement:
      "Manual LinkedIn workflow preparation is repetitive, yet fully unsupervised automation risks poor quality, reliability failures, or unintended account activity.",
    useCases: {
      intendedUsers: "Personal workflow orchestration operated by Sarathy.",
      scenarios: [
        "Running background preparation workflows continuously on a VPS.",
        "Reviewing and approving prepared actions before controlled execution.",
      ],
      valueDelivered:
        "Combines 24/7 VPS availability with explicit human-in-the-loop approval and reliability guardrails.",
    },
    tech: [
      "VPS Hosting",
      "Workflow Orchestration",
      "Human-in-the-Loop Approval",
      "Reliability Guardrails",
    ],
    techCategories: [
      {
        category: "Deployment & DevOps",
        items: ["VPS Environment (Operational)"],
      },
      {
        category: "APIs & Integrations",
        items: [
          "Workflow Orchestration (specific runtime/libraries to be confirmed)",
        ],
      },
    ],
    architectureType: "linkedin",
    architectureOverview: {
      isConceptual: false,
      summary:
        "VPS-hosted workflow pipeline where preparation steps run on the server, pause at an explicit human approval gate, and execute under reliability guardrails.",
      components: [
        "VPS execution environment",
        "Workflow orchestrator & preparation step",
        "Human approval checkpoint",
        "Guardrail-bounded execution & logging",
      ],
      dataFlow:
        "VPS Trigger → Workflow Prep → Human Approval Gate → Guardrail-Checked Execution → Output / Log",
      environment: "Virtual Private Server (VPS)",
    },
    workflowSteps: [
      {
        label: "01. VPS Trigger & Prep",
        detail:
          "Workflow runs on the VPS to gather context and prepare a structured draft.",
      },
      {
        label: "02. Human Approval",
        detail:
          "Execution pauses at a human approval checkpoint before any external step proceeds.",
      },
      {
        label: "03. Guardrail Execution",
        detail:
          "Approved actions proceed with reliability guardrails and status logging.",
      },
    ],
    implementation: {
      completed: [
        "Operational workflow execution running on a VPS",
        "Human approval checkpoint and reliability guardrail structure",
      ],
      partial: [
        "Details to be confirmed — exact programming language, scheduler, and supported LinkedIn action scope",
      ],
      experimental: [],
      planned: [
        "Enhanced execution log visibility and scheduling controls (planned)",
      ],
    },
    challengesAndSolutions: "Development challenges to be documented.",
    screenshotsNote:
      "VPS environment, workflow structure, execution logs, and actual output screenshots are needed as operational evidence.",
    screenshotsNeeded: [
      "VPS environment / process status capture",
      "Automation workflow & human approval interface",
      "Execution logs and actual output sample",
    ],
    learnings:
      "Operating an automation workflow on a VPS highlighted the importance of explicit human approval gates, predictable error handling, and conservative guardrails.",
    futureImprovements: [
      "Document exact VPS runtime stack and supported action list once confirmed (planned)",
      "Attach verified execution logs and output screenshots (planned)",
    ],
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
