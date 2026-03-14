"use client";

import { motion } from "framer-motion";
import { BsBriefcase } from "react-icons/bs";

const experiences = [
  {
    company: "Infosys Springboard",
    role: "Angular Full Stack Developer Intern",
    duration: "Nov 2025 – Jan 2026",
    location: "Remote",
    icon: <BsBriefcase />,
    points: [
      "Developing responsive web applications using Angular, TypeScript, and Node.js with REST API integration.",
      "Collaborating with development teams using Agile methodologies and Git version control.",
      "Gaining experience in enterprise software development practices and code review processes.",
    ],
  },
];

export default function ExperiencePage() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 1.4, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-[80vh] flex flex-col py-12 xl:py-0"
    >
      <div className="container mx-auto">
        <h2 className="h2 text-accent mb-2">Experience</h2>
        <p className="text-white/60 mb-12 max-w-[600px]">
          My professional experience so far — building real-world enterprise
          applications as an intern.
        </p>

        <div className="flex flex-col gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="border border-white/10 rounded-2xl p-6 hover:border-accent/50 transition-all bg-white/5"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-2xl text-accent mt-1">{exp.icon}</div>
                <div>
                  <span className="text-accent text-sm font-medium">
                    {exp.duration} · {exp.location}
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    {exp.role}
                  </h3>
                  <p className="text-white/60">{exp.company}</p>
                </div>
              </div>
              <ul className="list-none flex flex-col gap-2">
                {exp.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-white/70 text-sm leading-relaxed"
                  >
                    <span className="text-accent mt-1">▹</span>
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
