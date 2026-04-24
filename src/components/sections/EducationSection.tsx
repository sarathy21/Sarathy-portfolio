"use client";

import { motion } from "framer-motion";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

export function EducationSection() {
  const { education } = usePortfolioStore();

  return (
    <section id="education" className="py-24 bg-slate-50 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="section-badge mb-4">
            <GraduationCap className="w-3.5 h-3.5" /> Education
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
            Education & Qualifications
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-[23px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-slate-200" />

          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex items-start mb-10 last:mb-0 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-[16px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-white border-[3px] border-blue-500 z-10 shadow-sm" />

              {/* Card */}
              <div
                className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                }`}
              >
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                      {edu.year}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-1.5 mb-2">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span className="text-sm text-slate-500">{edu.institution}</span>
                  </div>
                  <p className="text-sm text-slate-400">{edu.details}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
