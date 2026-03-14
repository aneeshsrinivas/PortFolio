"use client";

import { motion } from "framer-motion";
import { BsGithub, BsArrowUpRight } from "react-icons/bs";
import Link from "next/link";

const projects = [
  {
    num: "01",
    category: "Full Stack Web App",
    title: "Indian Chess Academy Operations Platform",
    badge: "Hackathon Winner — Jan 2026",
    description:
      "Addressed fragmented communication and manual tracking challenges across 200+ students, coaches, and parents by building a centralized academy management system with role-based dashboards and automated workflows. Delivered a 30% reduction in administrative overhead. Awarded 1st place at the hackathon.",
    stack: ["Spring Boot", "PostgreSQL", "React", "Docker", "REST APIs", "JWT"],
    github: "https://github.com/aneeshsrinivas/VJAI",
    live: "",
  },
  {
    num: "02",
    category: "Distributed Systems",
    title: "Distributed Task Scheduler",
    badge: "Dec 2025",
    description:
      "Designed and implemented a job scheduling system with priority queuing and automatic retry mechanisms. Created a monitoring dashboard for job metrics and queue health with comprehensive API documentation. Deployed using Docker containers with load balancing, handling over 1000 concurrent job requests.",
    stack: ["Java", "Spring Boot", "RabbitMQ", "PostgreSQL", "Docker"],
    github: "https://github.com/aneeshsrinivas/task-scheduler",
    live: "",
  },
  {
    num: "03",
    category: "AI / Machine Learning",
    title: "MentorMatch — Mentor-Mentee Matching System",
    badge: "Take-Home Assignment",
    description:
      "An intelligent matching system that pairs mentees with mentors based on research domain and subdomain similarity using a weighted scoring algorithm (0–100 scale). Uses TF-IDF and Cosine Similarity for semantic matching. Built with a Python/FastAPI backend, Next.js/TypeScript frontend, and a CLI utility for batch processing.",
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "scikit-learn", "TF-IDF"],
    github: "https://github.com/aneeshsrinivas/MentorMatch",
    live: "",
  },
];

export default function ProjectsPage() {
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
        <h2 className="h2 text-accent mb-2">Projects</h2>
        <p className="text-white/60 mb-12 max-w-[600px]">
          A selection of projects I&apos;ve built — from award-winning full-stack
          platforms to distributed systems and AI-powered tools.
        </p>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col gap-4 border border-white/10 rounded-2xl p-6 hover:border-accent/50 transition-all bg-white/5 group"
            >
              {/* Number and links */}
              <div className="flex justify-between items-center">
                <span className="text-5xl font-extrabold text-white/20 group-hover:text-accent transition-all duration-500">
                  {project.num}
                </span>
                <div className="flex gap-3">
                  {project.github && (
                    <Link
                      href={project.github}
                      target="_blank"
                      className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-accent hover:text-accent transition-all"
                    >
                      <BsGithub className="text-lg" />
                    </Link>
                  )}
                  {project.live && (
                    <Link
                      href={project.live}
                      target="_blank"
                      className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-accent hover:text-accent transition-all"
                    >
                      <BsArrowUpRight className="text-lg" />
                    </Link>
                  )}
                </div>
              </div>

              {/* Badge */}
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent bg-accent/10 border border-accent/20 rounded-full px-3 py-1 w-fit">
                {project.badge}
              </span>

              {/* Title & category */}
              <div>
                <p className="text-accent text-sm mb-1">{project.category}</p>
                <h3 className="text-xl font-semibold text-white group-hover:text-accent transition-all">
                  {project.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-white/60 text-sm leading-relaxed">
                {project.description}
              </p>

              {/* Stack */}
              <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-white/10">
                {project.stack.map((tech, i) => (
                  <span
                    key={i}
                    className="text-accent text-xs font-medium px-2 py-1 border border-accent/30 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
