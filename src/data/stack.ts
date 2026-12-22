export type TechIconKey =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwindcss"
  | "shadcn"
  | "nodejs"
  | "express"
  | "springboot"
  | "fastapi"
  | "mysql"
  | "postgresql"
  | "supabase"
  | "dynamodb"
  | "s3"
  | "aws"
  | "azure"
  | "docker"
  | "linux"
  | "vps"
  | "vercel"
  | "render"
  | "openai"
  | "nvidianim"
  | "langgraph"
  | "n8n"
  | "openbot"
  | "hermes"
  | "git"
  | "github"
  | "vscode"
  | "antigravity"
  | "claudecode"
  | "clerk"
  | "zorcha"
  | "composio"
  | "mcp";

export interface StackTechnology {
  name: string;
  icon: TechIconKey;
  context?: string;
}

export interface StackCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  items: StackTechnology[];
}

export const STACK_HEADING = "TECHNOLOGIES I'VE WORKED WITH";

export const STACK_DESCRIPTION =
  "A collection of technologies, platforms and tools I've explored and worked with across projects, experiments and development workflows.";

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend Development",
    subtitle: "Interfaces, component systems, and web application foundations.",
    items: [
      { name: "HTML", icon: "html", context: "Semantic web markup" },
      { name: "CSS", icon: "css", context: "Responsive styling & layout" },
      { name: "JavaScript", icon: "javascript", context: "Interactive web logic" },
      {
        name: "TypeScript",
        icon: "typescript",
        context: "PortfolioForge & sarathy.me",
      },
      { name: "React", icon: "react", context: "UI component architecture" },
      {
        name: "Next.js",
        icon: "nextjs",
        context: "PortfolioForge, Job Portal & sarathy.me",
      },
      {
        name: "Tailwind CSS",
        icon: "tailwindcss",
        context: "PortfolioForge, Billing Software & sarathy.me",
      },
      { name: "Shadcn UI", icon: "shadcn", context: "PortfolioForge UI primitives" },
    ],
  },
  {
    id: "backend",
    number: "02",
    title: "Backend Development",
    subtitle: "APIs, server runtimes, and application services.",
    items: [
      { name: "Node.js", icon: "nodejs", context: "Backend JavaScript runtime" },
      { name: "Express.js", icon: "express", context: "PortfolioForge REST API" },
      { name: "Spring Boot", icon: "springboot", context: "Job Portal REST backend" },
      { name: "FastAPI", icon: "fastapi", context: "Smart Agriculture RAG Lab" },
      { name: "Clerk", icon: "clerk", context: "Authentication & user management" },
    ],
  },
  {
    id: "databases",
    number: "03",
    title: "Databases & Storage",
    subtitle: "Relational, NoSQL, vector storage, and cloud object buckets.",
    items: [
      { name: "MySQL", icon: "mysql", context: "Job Portal relational data" },
      {
        name: "PostgreSQL",
        icon: "postgresql",
        context: "PortfolioForge & RAG pgvector Lab",
      },
      { name: "Supabase", icon: "supabase", context: "PortfolioForge auth & DB" },
      { name: "DynamoDB", icon: "dynamodb", context: "Thirukkural AI storage" },
      { name: "Amazon S3", icon: "s3", context: "PortfolioForge PDF uploads" },
    ],
  },
  {
    id: "cloud",
    number: "04",
    title: "Cloud & Infrastructure",
    subtitle: "Serverless services, containers, virtual machines, and hosting.",
    items: [
      {
        name: "AWS",
        icon: "aws",
        context: "Lambda, API Gateway, Lex, S3 & EC2",
      },
      { name: "Microsoft Azure", icon: "azure", context: "Virtual machines exploration" },
      { name: "Docker", icon: "docker", context: "PortfolioForge & container lab" },
      { name: "Linux", icon: "linux", context: "Server administration playground" },
      {
        name: "VPS Hosting",
        icon: "vps",
        context: "LinkedIn Automation & Lab experiments",
      },
      { name: "Vercel", icon: "vercel", context: "Frontend web deployments" },
      { name: "Render", icon: "render", context: "PortfolioForge web services" },
    ],
  },
  {
    id: "ai-automation",
    number: "05",
    title: "AI & Automation",
    subtitle: "LLM APIs, agent workflows, and browser/task orchestration.",
    items: [
      {
        name: "OpenAI",
        icon: "openai",
        context: "OpenAI-compatible tool calling SDK",
      },
      {
        name: "NVIDIA NIM",
        icon: "nvidianim",
        context: "PortfolioForge & RAG embeddings",
      },
      {
        name: "LangGraph",
        icon: "langgraph",
        context: "Multi-agent workflow exploration",
      },
      { name: "n8n", icon: "n8n", context: "Workflow automation lab" },
      { name: "OpenBot", icon: "openbot", context: "Personal multi-agent system" },
      { name: "Hermes", icon: "hermes", context: "Personal AI assistant exploration" },
      { name: "MCP", icon: "mcp", context: "Model Context Protocol tool servers" },
      { name: "Composio", icon: "composio", context: "App integrations for AI agents" },
      { name: "Zorcha", icon: "zorcha", context: "Instagram comment & DM automation" },
    ],
  },
  {
    id: "tools",
    number: "06",
    title: "Development Tools & Platforms",
    subtitle: "Version control, hosting, and daily development environment.",
    items: [
      { name: "Git", icon: "git", context: "Source version control" },
      { name: "GitHub", icon: "github", context: "Repositories & collaboration" },
      { name: "VS Code", icon: "vscode", context: "Primary code editor" },
      { name: "Claude Code", icon: "claudecode", context: "Agentic coding in the terminal" },
      {
        name: "Antigravity",
        icon: "antigravity",
        context: "Agentic development workspace",
      },
    ],
  },
];
