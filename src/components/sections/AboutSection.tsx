"use client";

import { motion } from "framer-motion";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { User } from "lucide-react";

export function AboutSection() {
  const { aboutBio } = usePortfolioStore();

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-badge mb-4">
            <User className="w-3.5 h-3.5" /> About
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
            Who I Am
          </h2>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 md:p-10">
            <p className="text-slate-600 text-lg leading-[1.8] whitespace-pre-line">
              {aboutBio}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
