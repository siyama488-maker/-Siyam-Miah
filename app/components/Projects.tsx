"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "./SectionWrapper";

type Project = {
  title: string;
  description: string;
  tags: string[];
  demoHref?: string;
  githubHref?: string;
  detailsHref?: string;
};

const projects: Project[] = [
  {
    title: "Network Toolkit (Coming Soon)",
    description:
      "A small set of utilities for networking basics—subnet helpers, notes, and quick reference.",
    tags: ["Networking", "Utility", "Learning"],
    demoHref: "#",
    githubHref: "#",
    detailsHref: "#",
  },
  {
    title: "Fiber Optics Notes Hub (Coming Soon)",
    description:
      "Organized study notes and diagrams focused on fiber links, attenuation, connectors, and practical concepts.",
    tags: ["Fiber Optics", "Telecom", "Notes"],
    demoHref: "#",
    githubHref: "#",
    detailsHref: "#",
  },
  {
    title: "Telecom Mini Projects (Coming Soon)",
    description:
      "A showcase of small experiments and prototypes related to communication systems and electronics.",
    tags: ["Telecom", "Electronics", "Showcase"],
    demoHref: "#",
    githubHref: "#",
    detailsHref: "#",
  },
];

function ActionButton({
  href,
  label,
  variant,
}: {
  href?: string;
  label: string;
  variant: "primary" | "secondary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition border";

  const styles: Record<typeof variant, string> = {
    primary:
      "border-cyan-400/60 bg-cyan-400/10 text-cyan-100 hover:bg-cyan-400/15 shadow-[0_0_18px_rgba(6,182,212,0.25)]",
    secondary:
      "border-emerald-400/50 bg-emerald-400/10 text-emerald-100 hover:bg-emerald-400/15 shadow-[0_0_18px_rgba(34,197,94,0.18)]",
    ghost:
      "border-slate-700/70 bg-slate-950/10 text-slate-200 hover:bg-slate-800/30",
  };

  const disabled = !href || href === "#";

  return (
    <a
      href={href ?? "#"}
      aria-disabled={disabled}
      className={[
        base,
        styles[variant],
        disabled ? "opacity-60 pointer-events-none" : "",
      ].join(" ")}
    >
      {label}
    </a>
  );
}

export function Projects() {
  return (
    <SectionWrapper id="projects">
      <div className="flex items-baseline justify-between gap-4">
        <motion.h2
          className="text-2xl sm:text-3xl font-semibold tracking-tight"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          Projects
        </motion.h2>
        <motion.p
          className="text-xs uppercase tracking-[0.2em] text-slate-400"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Work • Practice • Growth
        </motion.p>
      </div>

      <motion.div
        className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {projects.map((p) => (
          <motion.article
            key={p.title}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="relative overflow-hidden rounded-xl border border-slate-800/80 bg-cyber-card/60 p-4 sm:p-5"
          >
            <div className="absolute inset-px rounded-xl bg-gradient-to-br from-cyan-500/10 via-transparent to-emerald-500/10 pointer-events-none" />
            <div className="relative space-y-3">
              <h3 className="text-sm sm:text-base font-semibold text-slate-50">
                {p.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] uppercase tracking-[0.18em] text-slate-300/80 border border-slate-700/70 bg-slate-900/30 rounded-full px-2 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-2">
                <ActionButton
                  href={p.demoHref}
                  label="Live Demo"
                  variant="primary"
                />
                <ActionButton
                  href={p.githubHref}
                  label="GitHub"
                  variant="secondary"
                />
                <ActionButton
                  href={p.detailsHref}
                  label="Details"
                  variant="ghost"
                />
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

