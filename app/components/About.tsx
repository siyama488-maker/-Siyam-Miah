"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "./SectionWrapper";

export function About() {
  return (
    <SectionWrapper id="about">
      <motion.h2
        className="text-2xl sm:text-3xl font-semibold tracking-tight"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        About Me
      </motion.h2>

      <motion.div
        className="grid md:grid-cols-2 gap-8 text-sm sm:text-base text-slate-300"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <p>
          I&apos;m a{" "}
          <span className="font-semibold text-sky-300">
            3rd semester Telecommunication Technology student
          </span>{" "}
          at Tangail Polytechnic Institute. I enjoy understanding how signals,
          data, and devices connect people across the world.
        </p>
        <p>
          My interests include{" "}
          <span className="font-medium text-emerald-300">
            networking, routing &amp; switching, fiber optic systems, and
            satellite communication
          </span>
          . I&apos;m also exploring programming with{" "}
          <span className="font-medium text-cyan-300">
            Python and JavaScript
          </span>{" "}
          to build tools that connect software with real-world telecom
          hardware.
        </p>
      </motion.div>
    </SectionWrapper>
  );
}

