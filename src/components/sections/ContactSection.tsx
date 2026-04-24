"use client";

import { motion } from "framer-motion";
import { Mail, Briefcase, FileDown, MessageCircle, Phone } from "lucide-react";

const contactLinks = [
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Email",
    value: "sarathy2319@gmail.com",
    href: "mailto:sarathy2319@gmail.com",
  },
  {
    icon: <Briefcase className="w-5 h-5" />,
    label: "LinkedIn",
    value: "sarathy-s-profile",
    href: "https://www.linkedin.com/in/sarathy-s-profile",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    label: "Phone",
    value: "+91 8148834081",
    href: "tel:+918148834081",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-white relative">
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
            <MessageCircle className="w-3.5 h-3.5" /> Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-4">
            Get In Touch
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base leading-relaxed">
            Feel free to reach out if you&apos;re looking to collaborate, have questions, or just want to connect. I&apos;m always open to new opportunities!
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
          {contactLinks.map((contact, index) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex flex-col items-center gap-3 p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:shadow-lg hover:border-slate-200 hover:-translate-y-1 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 group-hover:text-blue-600 group-hover:border-blue-100 group-hover:bg-blue-50 transition-colors shadow-sm">
                {contact.icon}
              </div>
              <div className="text-center">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  {contact.label}
                </div>
                <div className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors break-all">
                  {contact.value}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Resume Download */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <a
            href="/documents/sarathy.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-slate-900 text-white text-sm font-semibold rounded-full hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10"
          >
            <FileDown className="w-4 h-4" />
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-24 border-t border-slate-100 pt-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              {["#about", "#skills", "#projects", "#education", "#contact"].map((href) => (
                <a
                  key={href}
                  href={href}
                  className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {href.replace("#", "").charAt(0).toUpperCase() + href.replace("#", "").slice(1)}
                </a>
              ))}
            </div>
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} Sarathy S. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
