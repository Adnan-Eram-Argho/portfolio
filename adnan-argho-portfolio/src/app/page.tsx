import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { About } from "@/components/portfolio/about";
import { TechStack } from "@/components/portfolio/tech-stack";
import { Projects } from "@/components/portfolio/projects";
import { Journey } from "@/components/portfolio/journey";
import { Contact } from "@/components/portfolio/contact";
import { MusicPlayer } from "@/components/portfolio/music-player";
import { DawnGate } from "@/components/portfolio/dawn-gate";
import { Footer } from "@/components/portfolio/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
      >
        Skip to content
      </a>
      <DawnGate />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Projects />
        <About />
        <TechStack />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <MusicPlayer />
    </div>
  );
}
