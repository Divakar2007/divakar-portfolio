"use client";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { TerminalSection } from "@/components/sections/Terminal";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      {/* Loading screen */}
      <LoadingScreen />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Main layout */}
      <div className="min-h-screen bg-bg-primary relative transition-colors duration-500">
        {/* Background grid overlay */}
        <div className="fixed inset-0 grid-lines opacity-[0.03] pointer-events-none z-0" />

        {/* Navbar */}
        <Navbar />

        {/* Main content */}
        <main>
          <Hero />

          {/* Neon divider */}
          <div className="neon-divider mx-auto max-w-xs opacity-30" />

          <About />

          <div className="neon-divider mx-auto max-w-xs opacity-30" />

          <Skills />

          <div className="neon-divider mx-auto max-w-xs opacity-30" />

          <Projects />

          <div className="neon-divider mx-auto max-w-xs opacity-30" />

          <Experience />

          <div className="neon-divider mx-auto max-w-xs opacity-30" />

          <Achievements />

          <div className="neon-divider mx-auto max-w-xs opacity-30" />

          <TerminalSection />

          <div className="neon-divider mx-auto max-w-xs opacity-30" />

          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}
