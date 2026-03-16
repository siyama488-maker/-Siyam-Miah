import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <div className="pt-16">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
      <footer className="border-t border-slate-800/80 mt-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} Md. Siyam Miah. All rights reserved.
          </span>
          <span className="text-slate-600">
            Built with Next.js, Tailwind CSS &amp; Framer Motion.
          </span>
        </div>
      </footer>
    </main>
  );
}
