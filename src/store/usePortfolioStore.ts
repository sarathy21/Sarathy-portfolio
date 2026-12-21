import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Project {
  id: string;
  slug?: string;
  title: string;
  description: string;
  link: string;
  github?: string;
  tech: string[];
  features: string[];
  isPlaceholder?: boolean;
}

export interface Education {
  id: string;
  year: string;
  degree: string;
  institution: string;
  details: string;
}

export interface SkillCategory {
  title: string;
  proficiency: "Project Experience" | "Working Knowledge" | "Currently Exploring";
  items: string[];
}

export interface ExperimentNote {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  status: "Exploring" | "In progress" | "Prototype" | "Completed";
  isPlaceholder?: boolean;
}

export interface PortfolioState {
  heroTagline: string;
  heroSubheadline: string;
  aboutBio: string;
  skills: SkillCategory[];
  projects: Project[];
  education: Education[];
  experiments: ExperimentNote[];

  setHeroTagline: (val: string) => void;
  setHeroSubheadline: (val: string) => void;
  setAboutBio: (val: string) => void;
  setSkills: (skills: SkillCategory[]) => void;

  addProject: (project: Project) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  removeProject: (id: string) => void;

  addEducation: (edu: Education) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
}

const PREVIOUS_DEFAULT_BIO = `I'm Sarathy — someone whose curiosity about technology began long before computer science became a subject in school.

What started as an interest in understanding how things work gradually grew into a desire to explore, experiment and create. Technology became more than something to use; it became a space to ask questions, solve problems and turn ideas into working experiences.

As I moved through my academic journey, that curiosity expanded into web development, cloud technologies, artificial intelligence and automation. Each project became an opportunity to explore a different idea, understand a new tool and discover how technology could make everyday work simpler.

Today, I'm continuing that journey through building digital products, experimenting with AI-powered systems and exploring the possibilities of intelligent automation. I'm still learning, still experimenting and always looking for the next interesting problem to solve.`;

export const DEFAULT_ABOUT_BIO = `I'm Sarathy — someone whose curiosity about technology began long before computer science became a subject in school.

What started as an interest in understanding how things work gradually grew into a desire to explore, experiment and create.

Technology became more than something to use; it became a space to ask questions, solve problems and turn ideas into working experiences.

Today, I'm continuing that journey through building digital products, exploring cloud technologies, experimenting with AI-powered systems and discovering the possibilities of intelligent automation.`;

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      heroTagline:
        "I'm Sarathy — exploring technology, building digital experiences and experimenting with AI and automation.",
      heroSubheadline:
        "Curiosity started it. Technology became the journey.",

      aboutBio: DEFAULT_ABOUT_BIO,

      skills: [
        {
          title: "Frontend Development",
          proficiency: "Project Experience",
          items: [
            "HTML",
            "CSS",
            "Tailwind CSS",
            "JavaScript",
            "TypeScript",
            "React JS",
            "Next.js",
            "Electron",
          ],
        },
        {
          title: "Backend & Databases",
          proficiency: "Project Experience",
          items: [
            "Node.js",
            "Express.js",
            "Spring Boot",
            "MySQL",
            "MongoDB",
            "DynamoDB",
            "Firebase",
            "Supabase",
          ],
        },
        {
          title: "Cloud Technologies",
          proficiency: "Working Knowledge",
          items: [
            "AWS EC2",
            "AWS S3",
            "AWS Lambda",
            "AWS IAM",
            "AWS VPC",
            "API Gateway",
            "Amazon Lex",
          ],
        },
        {
          title: "AI & Automation",
          proficiency: "Currently Exploring",
          items: [
            "Multi-Agent Systems",
            "Gemini API",
            "NVIDIA NIM",
            "Workflow Automation",
            "Twilio API",
          ],
        },
        {
          title: "DevOps & Infrastructure",
          proficiency: "Working Knowledge",
          items: ["Vercel", "Render", "Microsoft Azure", "GitHub"],
        },
        {
          title: "Tools & Platforms",
          proficiency: "Working Knowledge",
          items: [
            "VS Code",
            "Cursor",
            "GitHub Copilot",
            "Google AI Studio",
          ],
        },
      ],

      education: [
        {
          id: "1",
          year: "2025 - 2027",
          degree: "MCA (Master of Computer Applications)",
          institution: "Karpagam Academy of Higher Education, Coimbatore",
          details:
            "Currently pursuing — specializing in Cloud Computing and AI. CGPA: 7.1 (first semester).",
        },
        {
          id: "2",
          year: "2022 - 2025",
          degree: "BCA (Bachelor of Computer Applications)",
          institution: "National College, Trichy",
          details: "CGPA: 7.13",
        },
        {
          id: "3",
          year: "2021 - 2022",
          degree: "HSC (Higher Secondary)",
          institution: "St. James Matric. Higher Secondary School, Trichy",
          details: "Percentage: 68.5",
        },
        {
          id: "4",
          year: "2019 - 2020",
          degree: "SSLC (Secondary School)",
          institution: "St. James Matric. Higher Secondary School, Trichy",
          details: "Percentage: 58",
        },
      ],

      projects: [
        {
          id: "1",
          slug: "portfolioforge",
          title: "PortfolioForge",
          description:
            "Live AI-powered resume-to-portfolio builder where users upload a PDF resume and customize a personal portfolio website.",
          link: "/projects/portfolioforge",
          tech: ["Next.js", "TypeScript", "Tailwind CSS", "AWS S3", "Supabase", "NVIDIA NIM"],
          features: [
            "Resume PDF upload & structured AI extraction",
            "Split-pane Visual Editor, AI Copilot & Supabase persistence",
          ],
          isPlaceholder: false,
        },
        {
          id: "2",
          slug: "openbot",
          title: "OpenBot — Multi-Agent System",
          description:
            "Working personal AI workforce composed of specialized agents that coordinate tasks and workflows within strict limits.",
          link: "/projects/openbot",
          tech: ["Multi-Agent Orchestration", "Cloud-Hosted Environment", "Messaging Notifications"],
          features: [
            "User → Orchestrator → Specialized Agents → Tools → Results",
            "Messaging-based notifications and private cloud execution",
          ],
          isPlaceholder: false,
        },
        {
          id: "3",
          slug: "job-portal",
          title: "Job Portal System",
          description:
            "Fullstack job portal application pairing a Next.js frontend with a Spring Boot backend and MySQL database.",
          link: "/projects/job-portal",
          tech: ["Next.js", "Spring Boot", "MySQL", "REST API"],
          features: [
            "Separated frontend and backend architecture",
            "REST API integration and relational persistence",
          ],
          isPlaceholder: false,
        },
        {
          id: "4",
          slug: "thirukkural-ai",
          title: "Thirukkural AI Chatbot",
          description:
            "Conversational chatbot helping users explore Thirukkural in Tamil or English via WhatsApp and AWS serverless.",
          link: "/projects/thirukkural-ai",
          tech: ["Amazon Lex", "AWS Lambda", "DynamoDB", "API Gateway", "Twilio API"],
          features: [
            "AI-powered Kural search in Tamil & English",
            "Real-time WhatsApp integration via Twilio",
          ],
          isPlaceholder: false,
        },
        {
          id: "5",
          slug: "billing-software",
          title: "Billing Software",
          description:
            "Working locally running desktop billing application built with Electron and Tailwind CSS.",
          link: "/projects/billing-software",
          tech: ["Electron", "Tailwind CSS"],
          features: [
            "Locally running desktop invoice workflow",
            "Clean typographic billing interface",
          ],
          isPlaceholder: false,
        },
        {
          id: "6",
          slug: "linkedin-automation",
          title: "LinkedIn Automation",
          description:
            "Operational LinkedIn-related automation workflows running on a VPS with human approval and reliability guardrails.",
          link: "/projects/linkedin-automation",
          tech: ["VPS Hosting", "Workflow Orchestration", "Human-in-the-Loop Approval"],
          features: [
            "Approval-gated task orchestration on VPS",
            "Reliability guardrails and controlled execution",
          ],
          isPlaceholder: false,
        },
      ],

      experiments: [
        {
          id: "exp-1",
          index: "EXP—01",
          category: "Multi-Agent Systems",
          title: "Bounded Agent Delegation & Orchestration",
          summary:
            "Exploring how an orchestrator can delegate tasks to specialized agents while enforcing strict operational limits and human-in-the-loop checkpoints.",
          status: "In progress",
          isPlaceholder: false,
        },
        {
          id: "exp-2",
          index: "EXP—02",
          category: "AI Experiments",
          title: "Bilingual Literary Retrieval (Tamil & English)",
          summary:
            "Investigating conversational interfaces that bridge classical Tamil literature and modern natural-language queries.",
          status: "Prototype",
          isPlaceholder: false,
        },
        {
          id: "exp-3",
          index: "EXP—03",
          category: "Workflow Automation",
          title: "Approval-First Social & Content Workflows",
          summary:
            "Designing automation pipelines where preparation is automated but external publishing remains gated by human confirmation.",
          status: "Exploring",
          isPlaceholder: false,
        },
        {
          id: "exp-4",
          index: "EXP—04",
          category: "Cloud & Infrastructure",
          title: "Serverless Event & Notification Patterns",
          summary:
            "Experimenting with lightweight AWS Lambda, API Gateway, and DynamoDB patterns for low-maintenance personal tools.",
          status: "Exploring",
          isPlaceholder: false,
        },
        {
          id: "exp-5",
          index: "EXP—05",
          category: "Product Ideas",
          title: "Structured Resume-to-Web Publishing",
          summary:
            "Exploring how static career documents can be transformed into living, well-typeset digital identities.",
          status: "Prototype",
          isPlaceholder: false,
        },
        {
          id: "exp-6",
          index: "EXP—06",
          category: "Future Experiments",
          title: "[Placeholder — Next Exploration]",
          summary:
            "[Placeholder: Reserved for upcoming experiments in intelligent automation, cloud architecture, and interactive web craft.]",
          status: "Exploring",
          isPlaceholder: true,
        },
      ],

      setHeroTagline: (val) => set({ heroTagline: val }),
      setHeroSubheadline: (val) => set({ heroSubheadline: val }),
      setAboutBio: (val) => set({ aboutBio: val }),
      setSkills: (skills) => set({ skills }),

      addProject: (project) =>
        set((state) => ({ projects: [...state.projects, project] })),
      updateProject: (id, newProject) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...newProject } : p
          ),
        })),
      removeProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
        })),

      addEducation: (edu) =>
        set((state) => ({ education: [...state.education, edu] })),
      updateEducation: (id, newEdu) =>
        set((state) => ({
          education: state.education.map((e) =>
            e.id === id ? { ...e, ...newEdu } : e
          ),
        })),
      removeEducation: (id) =>
        set((state) => ({
          education: state.education.filter((e) => e.id !== id),
        })),
    }),
    {
      name: "portfolio-storage-v7",
      version: 3,
      migrate: (persistedState: unknown) => {
        if (!persistedState || typeof persistedState !== "object") {
          return persistedState as PortfolioState;
        }
        const state = persistedState as Partial<PortfolioState>;
        const nextBio =
          state.aboutBio === PREVIOUS_DEFAULT_BIO
            ? DEFAULT_ABOUT_BIO
            : state.aboutBio;
        const nextProjects = Array.isArray(state.projects)
          ? state.projects.filter((p) => p.slug !== "personal-ai-course")
          : state.projects;
        return {
          ...state,
          aboutBio: nextBio,
          projects: nextProjects,
        } as PortfolioState;
      },
    }
  )
);
