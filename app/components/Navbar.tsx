"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-40 border-b border-slate-800/80 bg-cyber-bg/70 backdrop-blur-xl"
    >
      <nav className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="#home" className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-md bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center shadow-neon-blue">
            <span className="text-xs font-semibold tracking-widest">MM</span>
          </span>
          <span className="text-sm sm:text-base font-semibold tracking-tight">
            Md. Siyam Miah
          </span>
        </Link>

        <div className="hidden sm:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-slate-300 hover:text-cyan-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  );
}

