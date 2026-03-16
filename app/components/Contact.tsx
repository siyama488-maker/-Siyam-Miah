"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "./SectionWrapper";

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="inline-flex items-center justify-center h-11 w-11 rounded-full border border-slate-700/70 bg-cyber-card/40 text-slate-200 hover:text-cyan-200 hover:border-cyan-500/50 hover:bg-cyan-400/10 transition shadow-[0_0_16px_rgba(6,182,212,0.15)]"
    >
      {children}
    </a>
  );
}

function IconMail() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function IconGithub() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.8-.25.8-.56v-2.05c-3.26.71-3.95-1.4-3.95-1.4-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.6-.3-5.34-1.3-5.34-5.8 0-1.28.46-2.33 1.2-3.15-.12-.3-.52-1.5.12-3.12 0 0 .99-.32 3.25 1.2a11.2 11.2 0 0 1 5.92 0c2.26-1.52 3.25-1.2 3.25-1.2.64 1.62.24 2.82.12 3.12.75.82 1.2 1.87 1.2 3.15 0 4.51-2.75 5.5-5.37 5.79.42.36.8 1.08.8 2.18v3.23c0 .31.21.67.81.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function IconLinkedin() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.56c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.93v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.63-1.85 3.35-1.85 3.58 0 4.24 2.36 4.24 5.43v6.31ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.56V9H3.56v11.45Z" />
    </svg>
  );
}

function IconWhatsapp() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.5 0 .17 5.33.17 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.31-1.74a11.83 11.83 0 0 0 5.76 1.46h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.46-8.34ZM12.07 21.2h-.01a9.8 9.8 0 0 1-4.98-1.36l-.36-.21-3.74 1.03 1-3.64-.24-.37a9.77 9.77 0 0 1-1.5-5.14c0-5.4 4.4-9.8 9.8-9.8 2.62 0 5.08 1.02 6.93 2.87a9.74 9.74 0 0 1 2.87 6.93c0 5.4-4.4 9.82-9.77 9.82Zm5.66-7.35c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.7.16-.2.31-.8 1-.98 1.2-.18.2-.36.23-.67.08-.31-.16-1.3-.48-2.47-1.52-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.16-.18.2-.31.31-.51.1-.2.05-.39-.03-.54-.08-.16-.7-1.68-.95-2.3-.25-.6-.5-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.08 1.06-1.08 2.6 0 1.54 1.11 3.03 1.27 3.24.16.2 2.18 3.33 5.28 4.67.74.32 1.31.51 1.76.65.74.23 1.41.2 1.94.12.59-.09 1.83-.75 2.09-1.48.26-.72.26-1.35.18-1.48-.08-.13-.28-.21-.59-.36Z" />
    </svg>
  );
}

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

        <div className="rounded-xl border border-slate-800/80 bg-cyber-card/45 p-5">
          <div className="flex flex-col items-center justify-center gap-4">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
              Connect with me
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <IconLink href="mailto:siyama488@gmail.com" label="Email">
                <IconMail />
              </IconLink>
              <IconLink
                href="https://github.com/siyama488-maker"
                label="GitHub"
              >
                <IconGithub />
              </IconLink>
              <IconLink
                href="https://www.linkedin.com/in/md-siyam-miah-862a0828b"
                label="LinkedIn"
              >
                <IconLinkedin />
              </IconLink>
              <IconLink href="https://wa.me/8801516545978" label="WhatsApp">
                <IconWhatsapp />
              </IconLink>
            </div>

            <div className="w-full pt-4 mt-2 border-t border-slate-800/70 flex items-center justify-center gap-3 text-slate-400">
              <span className="text-[10px] uppercase tracking-[0.22em]">
                Email
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span className="text-[10px] uppercase tracking-[0.22em]">
                GitHub
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span className="text-[10px] uppercase tracking-[0.22em]">
                LinkedIn
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span className="text-[10px] uppercase tracking-[0.22em]">
                WhatsApp
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

