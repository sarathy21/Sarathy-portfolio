"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    year: "2023 - Present",
    role: "Senior Full-Stack Developer",
    company: "Tech Innovations Inc.",
    description: "Leading the development of highly scalable microservices architecture and modern frontends."
  },
  {
    year: "2021 - 2023",
    role: "Frontend Engineer",
    company: "Creative Studio",
    description: "Built award-winning web interfaces using React and Framer Motion."
  },
  {
    year: "2019 - 2021",
    role: "Junior Developer",
    company: "StartUp Node",
    description: "Maintained and added features to a huge monolithic application, optimizing performance."
  }
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container px-4 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-gradient">Journey</span>
          </h2>
        </motion.div>

        <div className="relative border-l border-zinc-800 ml-3 md:ml-0 md:pl-0">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-12 relative pl-8 md:pl-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)] md:left-1/2 md:-ml-[6px]" />
              
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'}`}>
                <div className="text-cyan-400 font-mono text-sm mb-1">{exp.year}</div>
                <h3 className="text-xl font-bold text-zinc-100">{exp.role}</h3>
                <div className="text-zinc-500 font-medium mb-3">{exp.company}</div>
                <p className="text-zinc-400">{exp.description}</p>
              </div>
            </motion.div>
          ))}
          
          {/* Centered vertical line on desktop */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-[1px] bg-zinc-800 -translate-x-1/2" />
        </div>
      </div>
    </section>
  );
}
