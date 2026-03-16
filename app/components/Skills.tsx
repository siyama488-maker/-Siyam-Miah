"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "./SectionWrapper";

const skills = [
  {
    title: "Networking Fundamentals",
    description: "OSI model, TCP/IP, routing, switching, subnetting.",
    tag: "Core",
  },
  {
    title: "Fiber Optic Communication",
    description: "Optical fibers, connectors, splicing, signal loss basics.",
    tag: "Telecom",
  },
  {
    title: "Satellite & Wireless",
    description: "Satellite links and wireless system fundamentals.",
    tag: "Telecom",
  },
  {
    title: "Electronics Basics",
    description: "Circuit theory, components, and hands-on practice.",
    tag: "Electronics",
  },
  {
    title: "Python",
    description: "Scripting, automation, and problem solving.",
    tag: "Programming",
  },
  {
    title: "JavaScript",
    description: "Web basics, interactivity, and frontend foundations.",
    tag: "Programming",
  },
] as const;

export function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="flex items-baseline justify-between gap-4">
        <motion.h2
          className="text-2xl sm:text-3xl font-semibold tracking-tight"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          Skills &amp; Focus
        </motion.h2>
        <motion.p
          className="text-xs uppercase tracking-[0.2em] text-slate-400"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Telecom • Networking • Code
        </motion.p>
      </div>

      <motion.div
        className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {skills.map((skill) => (
          <motion.div
            key={skill.title}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative overflow-hidden rounded-xl border border-slate-800/80 bg-cyber-card/70 p-4 sm:p-5 shadow-[0_0_0_1px_rgba(15,23,42,0.9)]"
          >
            <div className="absolute inset-px rounded-xl bg-gradient-to-br from-cyan-500/10 via-transparent to-emerald-500/10 pointer-events-none" />
            <div className="relative space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm sm:text-base font-semibold text-slate-50">
                  {skill.title}
                </h3>
                <span className="text-[10px] uppercase tracking-[0.2em] text-cyan-300/80">
                  {skill.tag}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                {skill.description}
              </p>
              <div className="mt-2 h-[2px] w-16 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

