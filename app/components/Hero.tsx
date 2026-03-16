"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 flex items-center"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-[1.3fr,1fr] gap-12 items-center">
        <div className="space-y-6">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-xs uppercase tracking-[0.3em] text-cyan-300/80"
          >
            Telecommunication • Networking • Modern Tech
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight"
          >
            Hi, I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-300">
              Md. Siyam Miah
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-base sm:text-lg text-slate-300 max-w-xl"
          >
            I&apos;m a 3rd semester student of{" "}
            <span className="font-medium text-sky-300">
              Telecommunication Technology
            </span>{" "}
            at Tangail Polytechnic Institute, passionate about{" "}
            <span className="font-medium text-emerald-300">
              networking, fiber optics, and modern communication systems
            </span>
            .
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#skills"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/60 bg-cyber-card/80 px-5 py-2.5 text-sm font-semibold text-cyan-100 shadow-neon-blue hover:shadow-none hover:bg-cyan-400/10 transition"
            >
              View my skills
              <span className="text-cyan-300">↗</span>
            </a>

            <a
              href="#contact"
              className="text-sm text-slate-300 hover:text-cyan-300 transition"
            >
              Let&apos;s connect
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="relative w-full max-w-xs mx-auto"
        >
          <div className="relative aspect-square rounded-3xl bg-cyber-card/80 border border-cyan-500/40 shadow-neon-blue overflow-hidden">
            <div className="absolute inset-0 bg-circuit-board bg-circuit-size opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 via-transparent to-emerald-500/30 mix-blend-screen" />
            <div className="relative h-full flex flex-col items-center justify-center gap-4 p-6">
              <span className="text-xs uppercase tracking-[0.25em] text-slate-300/80">
                Telecom • Cyber-Tech
              </span>
              <p className="text-center text-sm text-slate-200">
                Building a future in{" "}
                <span className="text-cyan-300 font-medium">
                  networking, fiber optics
                </span>{" "}
                &amp;{" "}
                <span className="text-emerald-300 font-medium">
                  satellite communication
                </span>
                .
              </p>
              <span className="text-[11px] text-slate-300/90 px-3 py-1 rounded-full bg-slate-900/70 border border-slate-700/80 text-center">
                Tangail Polytechnic Institute
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

