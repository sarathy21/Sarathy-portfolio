"use client";

import { useState } from "react";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { Lock, Save, Trash2, Plus } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "sarathy2026") {
      setIsAuthenticated(true);
    } else {
      alert("Incorrect password");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 pt-20">
        <div className="bg-white p-8 rounded-2xl max-w-sm w-full border border-slate-200 shadow-xl">
          <div className="flex flex-col items-center mb-6 text-center">
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-5 h-5 text-blue-600" />
            </div>
            <h1 className="text-xl font-bold text-slate-900">Admin Access</h1>
            <p className="text-sm text-slate-500 mt-2">Enter the master password</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              Unlock
            </button>
          </form>
          <div className="mt-4 text-center">
            <Link href="/" className="text-sm text-slate-500 hover:text-slate-700 transition">
              Back to portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <AdminDashboard />;
}

function AdminDashboard() {
  const {
    heroTagline, setHeroTagline,
    heroSubheadline, setHeroSubheadline,
    aboutBio, setAboutBio,
    skills, setSkills,
    projects, updateProject, removeProject, addProject,
    education, updateEducation, removeEducation, addEducation,
  } = usePortfolioStore();

  const handleSave = () => {
    alert("Changes saved to localStorage!");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 pt-24 text-slate-900">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Portfolio Dashboard</h1>
          <div className="flex gap-3">
            <Link
              href="/"
              className="px-4 py-2 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 text-sm font-medium"
            >
              View Site
            </Link>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800"
            >
              <Save className="w-4 h-4" /> Save
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            <Card title="Hero">
              <Field label="Tagline" value={heroTagline} onChange={setHeroTagline} textarea />
              <Field label="Subheadline" value={heroSubheadline} onChange={setHeroSubheadline} textarea />
            </Card>

            <Card title="About">
              <Field label="Bio" value={aboutBio} onChange={setAboutBio} textarea rows={5} />
            </Card>

            <Card title="Skills">
              {skills.map((cat, i) => (
                <Field
                  key={cat.title}
                  label={cat.title}
                  value={cat.items.join(", ")}
                  onChange={(val) => {
                    const updated = [...skills];
                    updated[i] = { ...cat, items: val.split(",").map((s) => s.trim()).filter(Boolean) };
                    setSkills(updated);
                  }}
                />
              ))}
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <Card
              title="Projects"
              action={
                <button
                  onClick={() =>
                    addProject({
                      id: Date.now().toString(),
                      title: "New Project",
                      description: "Description",
                      link: "#",
                      tech: ["React"],
                      features: ["Feature 1"],
                    })
                  }
                  className="p-1 hover:bg-slate-100 rounded text-blue-600"
                >
                  <Plus className="w-5 h-5" />
                </button>
              }
            >
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                {projects.map((p) => (
                  <motion.div layout key={p.id} className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2 relative">
                    <button onClick={() => removeProject(p.id)} className="absolute top-3 right-3 text-red-500 opacity-50 hover:opacity-100">
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <input value={p.title} onChange={(e) => updateProject(p.id, { title: e.target.value })} className="w-full bg-transparent font-semibold border-b border-slate-200 pb-1 focus:outline-none focus:border-blue-500 text-sm" />
                    <textarea value={p.description} onChange={(e) => updateProject(p.id, { description: e.target.value })} rows={2} className="w-full bg-white text-sm border border-slate-200 p-1.5 rounded focus:outline-none focus:border-blue-500" />
                    <input value={p.tech.join(", ")} onChange={(e) => updateProject(p.id, { tech: e.target.value.split(",").map((s) => s.trim()) })} placeholder="Tech" className="w-full bg-white text-sm border border-slate-200 p-1.5 rounded focus:outline-none focus:border-blue-500" />
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card
              title="Education"
              action={
                <button
                  onClick={() =>
                    addEducation({
                      id: Date.now().toString(),
                      year: "YYYY",
                      degree: "Degree",
                      institution: "Institution",
                      details: "Details",
                    })
                  }
                  className="p-1 hover:bg-slate-100 rounded text-blue-600"
                >
                  <Plus className="w-5 h-5" />
                </button>
              }
            >
              <div className="space-y-4 max-h-[400px] overflow-y-auto">
                {education.map((edu) => (
                  <motion.div layout key={edu.id} className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2 relative">
                    <button onClick={() => removeEducation(edu.id)} className="absolute top-3 right-3 text-red-500 opacity-50 hover:opacity-100">
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="flex gap-2">
                      <input value={edu.degree} onChange={(e) => updateEducation(edu.id, { degree: e.target.value })} className="flex-[2] bg-transparent font-semibold border-b border-slate-200 pb-1 focus:outline-none focus:border-blue-500 text-sm" />
                      <input value={edu.year} onChange={(e) => updateEducation(edu.id, { year: e.target.value })} className="flex-1 bg-white text-sm border border-slate-200 p-1.5 rounded focus:outline-none focus:border-blue-500" />
                    </div>
                    <input value={edu.institution} onChange={(e) => updateEducation(edu.id, { institution: e.target.value })} className="w-full bg-white text-sm border border-slate-200 p-1.5 rounded focus:outline-none focus:border-blue-500" />
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Reusable sub-components */

function Card({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
        <h2 className="text-lg font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Field({ label, value, onChange, textarea, rows }: { label: string; value: string; onChange: (v: string) => void; textarea?: boolean; rows?: number }) {
  const cls = "w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 text-slate-900";
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{label}</label>
      {textarea ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows || 3} className={cls} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className={cls} />
      )}
    </div>
  );
}
