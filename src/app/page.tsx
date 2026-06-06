import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-50 selection:bg-blue-500/30">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      
      {/* Simple Footer */}
      <footer className="py-8 text-center text-slate-500 border-t border-slate-800">
        <p>© {new Date().getFullYear()} - Designed & Built with Next.js</p>
      </footer>
    </main>
  );
}
