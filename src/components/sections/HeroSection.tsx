"use client";

import { motion } from "framer-motion";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { ArrowRight, Mail, MapPin, Sparkles } from "lucide-react";

export function HeroSection() {
  const { heroTagline } = usePortfolioStore();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/40 pt-16">
      {/* Decorative elements */}
      <div className="absolute top-20 left-[10%] w-72 h-72 bg-blue-100/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-[5%] w-96 h-96 bg-purple-100/30 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/3 w-48 h-48 bg-amber-100/20 rounded-full blur-[80px] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[80vh]">

          {/* LEFT — Text Content */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold uppercase tracking-wider mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Available for opportunities
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="text-slate-500 text-base font-medium mb-2">Hello, I&apos;m</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-2">
                Sarathy S
                <span className="block bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">

                </span>
              </h1>
            </motion.div>

            {/* Role */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 font-medium mt-4 mb-3 flex items-center gap-2"
            >
              Cloud & Fullstack Developer
            </motion.p>

            {/* Location */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-sm text-slate-400 flex items-center gap-1.5 mb-6"
            >
              <MapPin className="w-3.5 h-3.5" />
              Coimbatore, India
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base text-slate-500 leading-relaxed max-w-lg mb-8"
            >
              {heroTagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group flex items-center gap-2 px-7 py-3.5 bg-slate-900 text-white rounded-full font-semibold text-sm hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 hover:shadow-xl hover:shadow-slate-900/20 hover:scale-[1.02] active:scale-[0.98]"
              >
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="group flex items-center gap-2 px-7 py-3.5 bg-white text-slate-700 border border-slate-200 rounded-full font-semibold text-sm hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:scale-[1.02] active:scale-[0.98]"
              >
                Contact Me
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-8 mt-10 pt-8 border-t border-slate-100"
            >
              <div>
                <div className="text-2xl font-bold text-slate-900">MCA</div>
                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-0.5">Pursuing</div>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div>
                <div className="text-2xl font-bold text-slate-900">AWS</div>
                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-0.5">Cloud Focus</div>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div>
                <div className="text-2xl font-bold text-slate-900">AI</div>
                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-0.5">Integration</div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-blue-200/30 via-purple-200/20 to-amber-200/30 blur-sm" />

              {/* Decorative dots */}
              <div className="absolute -top-6 -right-6 w-12 h-12 grid grid-cols-3 gap-1.5 opacity-30">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-blue-400" />
                ))}
              </div>
              <div className="absolute -bottom-4 -left-4 w-10 h-10 grid grid-cols-3 gap-1 opacity-20">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                ))}
              </div>

              {/* Main image container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-[22rem] lg:h-[22rem] rounded-full overflow-hidden border-4 border-white shadow-2xl ring-1 ring-slate-100">
                <img
                  src="/profile.png"
                  alt="Sarathy S"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-2 -left-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-slate-100 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Fresher</div>
                  <div className="text-[10px] text-slate-400">Ready to Build</div>
                </div>
              </motion.div>

              {/* Floating tech badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -top-2 -left-8 bg-white rounded-xl px-3 py-2 shadow-lg border border-slate-100"
              >
                <div className="text-xs font-bold text-slate-700">☁️ AWS</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute top-12 -right-8 bg-white rounded-xl px-3 py-2 shadow-lg border border-slate-100"
              >
                <div className="text-xs font-bold text-slate-700">⚛️ React</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
