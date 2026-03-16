"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "./SectionWrapper";

export function Contact() {
  return (
    <SectionWrapper id="contact">
      <motion.h2
        className="text-2xl sm:text-3xl font-semibold tracking-tight"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        Contact
      </motion.h2>

      <motion.div
        className="mt-4 grid md:grid-cols-[1.2fr,1fr] gap-8 text-sm sm:text-base"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-slate-300">
          Want to collaborate, share ideas, or just say hi? I&apos;m always
          happy to connect with people interested in{" "}
          <span className="font-medium text-cyan-300">
            networking, electronics, and modern communication technology
          </span>
          .
        </p>

        <div className="rounded-xl border border-slate-800/80 bg-cyber-card/60 p-4 space-y-2">
          <p className="text-slate-400 text-sm">
            Replace these with your real contact info:
          </p>
          <div className="text-sm text-slate-300 space-y-1">
            <p>
              Email:{" "}
              <span className="font-mono text-cyan-300">
                your.email@example.com
              </span>
            </p>
            <p>LinkedIn / GitHub</p>
            <p>WhatsApp (optional)</p>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

