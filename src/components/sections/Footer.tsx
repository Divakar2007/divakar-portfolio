"use client";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon, EmailIcon } from "@/components/ui/SocialIcons";

const socials = [
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/divakar-ravi/", label: "LinkedIn" },
  { icon: GithubIcon, href: "https://github.com/Divakar2007", label: "GitHub" },
  { icon: EmailIcon, href: "mailto:divakar2252007@gmail.com", label: "Email" },
];

const navLinks = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-sky-500/10 pt-12 pb-6 overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-sky-500 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-8 bg-sky-500/5 blur-xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500 to-violet-600 rounded-xl opacity-80" />
              <span className="relative font-grotesk font-bold text-white text-base">DR</span>
            </div>
            <span className="font-grotesk font-semibold text-white">Divakar Ravi</span>
            <span className="font-mono text-xs text-sky-400/60">AI · Embedded · Robotics</span>
          </motion.div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-xs text-slate-500 hover:text-sky-400 transition-colors font-medium"
              >
                {link}
              </button>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-2.5 rounded-lg glass border border-white/10 text-slate-500 hover:text-white hover:border-sky-500/30 transition-all"
                title={s.label}
              >
                <s.icon size={15} />
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <div className="neon-divider w-32" />

          {/* Copyright */}
          <div className="text-center">
            <p className="text-xs text-slate-600 flex items-center justify-center gap-1 flex-wrap">
              Designed and Developed by{" "}
              <span className="text-sky-400 font-medium">Divakar Ravi</span>{" "}
              with{" "}
              <Heart size={10} className="text-red-400 fill-red-400" />{" "}
              and ☕
            </p>
            <p className="text-xs text-slate-700 mt-1">
              © {new Date().getFullYear()} · Built with Next.js + Tailwind CSS + Framer Motion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
