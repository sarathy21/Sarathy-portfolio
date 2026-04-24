"use client";

import { motion } from "framer-motion";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { Cpu } from "lucide-react";

/* Skill logo mapping — uses CDN icons from devicon and simpleicons */
const skillLogos: Record<string, string> = {
  // Frontend
  "HTML": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  "CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "Tailwind CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  "JavaScript": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  "TypeScript": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  "React JS": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  "Next JS": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",

  // Backend & DB
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  "Express.js": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
  "MongoDB": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  "Firebase": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg",
  "Supabase": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",

  // Cloud & AWS
  "AWS EC2": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  "AWS S3": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  "AWS Lambda": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  "AWS IAM": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  "AWS VPC": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  "API Gateway": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  "Amazon Lex": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  "DynamoDB": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dynamodb/dynamodb-original.svg",

  // DevOps & Cloud
  "Vercel": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
  "Render": "https://cdn.simpleicons.org/render/46E3B7",
  "Microsoft Azure": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "GitHub": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",

  // AI Integration
  "Gemini API": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg",
  "NVIDIA NIM": "https://cdn.simpleicons.org/nvidia/76B900",

  // Dev Tools
  "VS Code": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  "Cursor": "https://cdn.simpleicons.org/cursor/000000",
  "GitHub Copilot": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
  "Google AI Studio": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg",
};

const categoryColors: Record<string, { bg: string; border: string; iconBg: string; iconText: string }> = {
  "Frontend": { bg: "bg-orange-50/60", border: "border-orange-100", iconBg: "bg-orange-100", iconText: "text-orange-600" },
  "Backend & DB": { bg: "bg-green-50/60", border: "border-green-100", iconBg: "bg-green-100", iconText: "text-green-600" },
  "Cloud & AWS": { bg: "bg-amber-50/60", border: "border-amber-100", iconBg: "bg-amber-100", iconText: "text-amber-600" },
  "DevOps & Cloud": { bg: "bg-blue-50/60", border: "border-blue-100", iconBg: "bg-blue-100", iconText: "text-blue-600" },
  "AI Integration": { bg: "bg-purple-50/60", border: "border-purple-100", iconBg: "bg-purple-100", iconText: "text-purple-600" },
  "Dev Tools": { bg: "bg-slate-50", border: "border-slate-200", iconBg: "bg-slate-100", iconText: "text-slate-600" },
};

export function SkillsSection() {
  const { skills } = usePortfolioStore();

  return (
    <section id="skills" className="py-24 bg-slate-50/50 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6"
        >
          <span className="section-badge mb-4">
            <Cpu className="w-3.5 h-3.5" /> Skills
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
            My Skills
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-slate-500 text-center max-w-2xl mx-auto mb-14 text-base leading-relaxed"
        >
          I believe in rolling up my sleeves and diving into projects to master new skills. Below is a showcase of the tools and technologies I&apos;ve explored through my experimentation.
        </motion.p>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category, index) => {
            const colors = categoryColors[category.title] || categoryColors["Dev Tools"];
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`rounded-2xl border p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${colors.bg} ${colors.border}`}
              >
                {/* Category Header */}
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-5 pb-3 border-b border-slate-200/60">
                  {category.title}
                </h3>

                {/* Skills with Logos */}
                <div className="grid grid-cols-2 gap-3">
                  {category.items.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/80 border border-slate-100 hover:bg-white hover:shadow-sm hover:border-slate-200 transition-all group"
                    >
                      {/* Logo */}
                      <div className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-110 transition-transform">
                        {skillLogos[skill] ? (
                          <img
                            src={skillLogos[skill]}
                            alt={skill}
                            className="w-5 h-5 object-contain"
                            loading="lazy"
                          />
                        ) : (
                          <div className={`w-5 h-5 rounded ${colors.iconBg} flex items-center justify-center`}>
                            <span className="text-[8px] font-bold text-slate-500">
                              {skill.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Name */}
                      <span className="text-xs font-medium text-slate-700 leading-tight truncate">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
