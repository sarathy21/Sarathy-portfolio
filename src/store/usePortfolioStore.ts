import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Project {
  id: string;
  title: string;
  description: string;
  link: string;
  github?: string;
  tech: string[];
  features: string[];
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
  items: string[];
}

export interface PortfolioState {
  heroTagline: string;
  heroSubheadline: string;
  aboutBio: string;
  skills: SkillCategory[];
  projects: Project[];
  education: Education[];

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

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      heroTagline: "It's as simple as learning something new today that I didn't know yesterday.",
      heroSubheadline: "Aspiring Cloud & Fullstack Developer building real-world solutions with AWS, React, and AI.",

      aboutBio: "I am Sarathy S — a passionate developer driven by curiosity and the desire to build things that matter. My journey began with a BCA and now continues through my MCA at Karpagam Academy of Higher Education. I'm deeply interested in Cloud Computing (AWS), AI Integration, and modern web technologies. I love turning complex problems into elegant, accessible solutions — like my AI-powered Thirukkural chatbot that brings classical Tamil literature to life through WhatsApp.",

      skills: [
        {
          title: "Frontend",
          items: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "TypeScript", "React JS", "Next JS"]
        },
        {
          title: "Backend & DB",
          items: ["Node.js", "Express.js", "MongoDB", "Firebase", "Supabase"]
        },
        {
          title: "Cloud & AWS",
          items: ["AWS EC2", "AWS S3", "AWS Lambda", "AWS IAM", "AWS VPC", "API Gateway", "Amazon Lex", "DynamoDB"]
        },
        {
          title: "DevOps & Cloud",
          items: ["Vercel", "Render", "Microsoft Azure", "GitHub"]
        },
        {
          title: "AI Integration",
          items: ["Gemini API", "NVIDIA NIM"]
        },
        {
          title: "Dev Tools",
          items: ["VS Code", "Cursor", "GitHub Copilot", "Google AI Studio"]
        }
      ],

      education: [
        {
          id: "1",
          year: "2025 - 2027",
          degree: "MCA (Master of Computer Applications)",
          institution: "Karpagam Academy of Higher Education",
          details: "Currently pursuing — specializing in Cloud Computing and AI."
        },
        {
          id: "2",
          year: "2022 - 2025",
          degree: "BCA (Bachelor of Computer Applications)",
          institution: "National College (Autonomous)",
          details: "Grade: 68.5%"
        },
        {
          id: "3",
          year: "2020 - 2022",
          degree: "HSC (Higher Secondary)",
          institution: "St. James Matric. Higher Secondary School",
          details: "CGPA: 7.0"
        },
        {
          id: "4",
          year: "2020",
          degree: "SSLC (Secondary School)",
          institution: "St. James Matric. Higher Secondary School",
          details: "Completed secondary education."
        }
      ],

      projects: [
        {
          id: "1",
          title: "Bringing Thirukkural to Life – Through AI",
          description: "Developed a conversational chatbot that helps users explore Thirukkural by asking questions in Tamil or English. The bot responds instantly with relevant Kurals and their meanings, making classical Tamil literature more accessible through modern AI. Integrated the chatbot with WhatsApp via Twilio API for real-time interaction and built the backend using AWS serverless architecture for scalability and cost-efficiency.",
          link: "#",
          tech: ["Amazon Lex", "AWS Lambda", "DynamoDB", "API Gateway", "Twilio API"],
          features: [
            "AI-powered Kural search in Tamil & English",
            "Real-time WhatsApp integration via Twilio",
            "AWS Serverless backend for scalability"
          ]
        }
      ],

      setHeroTagline: (val) => set({ heroTagline: val }),
      setHeroSubheadline: (val) => set({ heroSubheadline: val }),
      setAboutBio: (val) => set({ aboutBio: val }),
      setSkills: (skills) => set({ skills }),

      addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
      updateProject: (id, newProject) => set((state) => ({
        projects: state.projects.map(p => p.id === id ? { ...p, ...newProject } : p)
      })),
      removeProject: (id) => set((state) => ({
        projects: state.projects.filter(p => p.id !== id)
      })),

      addEducation: (edu) => set((state) => ({ education: [...state.education, edu] })),
      updateEducation: (id, newEdu) => set((state) => ({
        education: state.education.map(e => e.id === id ? { ...e, ...newEdu } : e)
      })),
      removeEducation: (id) => set((state) => ({
        education: state.education.filter(e => e.id !== id)
      })),
    }),
    {
      name: 'portfolio-storage-v4',
    }
  )
);
