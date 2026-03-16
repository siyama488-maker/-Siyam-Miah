"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 flex items-center"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-[1.4fr,1fr] gap-10 md:gap-12 items-center">
        <div className="space-y-6 order-last md:order-first">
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-300">
              Md. Siyam Miah
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-base sm:text-lg text-slate-300 max-w-xl"
          >
            Telecommunication Technology student at{" "}
            <span className="font-medium text-sky-300">
              Tangail Polytechnic Institute
            </span>
            , focused on{" "}
            <span className="font-medium text-emerald-300">
              networking, fiber-optic communications, and modern communication
              systems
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
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: [0, -10, 0] }}
          transition={{
            opacity: { delay: 0.25, duration: 0.6 },
            y: { delay: 0.35, duration: 4.2, repeat: Infinity, ease: "easeInOut" },
          }}
          className="relative w-full flex justify-end order-first md:order-last"
        >
          <div className="relative w-full max-w-[320px]">
            <div className="absolute -inset-10 -z-10 bg-gradient-to-r from-cyan-500/20 via-transparent to-emerald-500/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-cyan-500/60 bg-cyber-card/60 shadow-[0_0_20px_rgba(6,182,212,0.35)]">
              <div className="absolute inset-0 bg-circuit-board bg-circuit-size opacity-35" />
              <Image
                src="/profile.jpg"
                alt="Md. Siyam Miah profile photo"
                width={520}
                height={520}
                priority
                className="relative h-[260px] w-full md:h-[300px] object-cover"
              />
              <div className="relative px-4 py-3 border-t border-slate-800/70">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-300/80">
                  Telecommunication Technology
                </p>
                <p className="text-sm text-slate-200">
                  Tangail Polytechnic Institute
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

