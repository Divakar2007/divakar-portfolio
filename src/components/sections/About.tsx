"use client";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Brain, Cpu, Globe, Zap } from "lucide-react";

const stats = [
  { value: "7+", label: "AI Projects", icon: Brain, color: "#0ea5e9" },
  { value: "5+", label: "Embedded Systems", icon: Cpu, color: "#8b5cf6" },
  { value: "20+", label: "Tech Skills", icon: Zap, color: "#06b6d4" },
  { value: "2+", label: "Years Building", icon: Globe, color: "#10b981" },
];

const interests = [
  "Computer Vision",
  "Robotics",
  "Embedded Systems",
  "Artificial Intelligence",
  "Raspberry Pi",
  "IoT Automation",
  "Edge AI",
  "Real-Time Systems",
  "Deep Learning",
  "Drone Development",
  "3D & VR",
  "Automation",
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-sky-400 text-sm tracking-widest mb-3">// WHO I AM</p>
          <h2 className="font-grotesk font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="neon-divider w-24 mx-auto" />
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Bio */}
          <div className="space-y-6">
            <AnimatedSection direction="left">
              <div className="glass rounded-2xl p-6 border border-sky-500/10 space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="font-mono text-xs text-sky-400/70">profile.json</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  I am a{" "}
                  <span className="text-sky-400 font-semibold">Computer Science student</span>{" "}
                  passionate about building real-world AI, IoT, and embedded systems projects.
                </p>
                <p className="text-slate-400 leading-relaxed text-sm">
                  I enjoy combining software intelligence with hardware systems to create practical 
                  solutions for real-world problems. My work spans from training machine learning 
                  models to deploying them on edge devices like Raspberry Pi.
                </p>
                <p className="text-slate-400 leading-relaxed text-sm">
                  I actively explore AI-powered automation, robotics systems, computer vision, 
                  edge computing, immersive technologies, and full-stack AI systems.
                </p>
              </div>
            </AnimatedSection>

            {/* Interest tags */}
            <AnimatedSection direction="left" delay={0.2}>
              <div>
                <p className="font-mono text-xs text-slate-600 mb-3 tracking-widest">INTERESTS & DOMAINS</p>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, i) => (
                    <motion.span
                      key={interest}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.05, borderColor: "rgba(14, 165, 233, 0.5)" }}
                      className="px-3 py-1.5 text-xs font-medium rounded-full glass border border-white/10 text-slate-400 cursor-default transition-all"
                    >
                      {interest}
                    </motion.span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1} direction="right">
                <motion.div
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="glass rounded-2xl p-6 border border-white/5 text-center group card-hover"
                  style={{ borderColor: `${stat.color}15` }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${stat.color}15`,
                      boxShadow: `0 0 20px ${stat.color}20`,
                    }}
                  >
                    <stat.icon size={22} style={{ color: stat.color }} />
                  </div>
                  <div
                    className="font-grotesk font-bold text-3xl mb-1"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
                </motion.div>
              </AnimatedSection>
            ))}

            {/* Code snippet card */}
            <AnimatedSection delay={0.4} direction="right" className="col-span-2">
              <div className="glass rounded-2xl p-4 border border-sky-500/10 font-mono text-xs">
                <div className="flex gap-1.5 mb-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  <span className="ml-2 text-slate-600">engineer.py</span>
                </div>
                <div className="space-y-1">
                  <p><span className="text-violet-400">class</span> <span className="text-sky-400">DivakarRavi</span><span className="text-white">:</span></p>
                  <p className="ml-4"><span className="text-slate-500"># Building the future</span></p>
                  <p className="ml-4"><span className="text-violet-400">passion</span> <span className="text-white">=</span> <span className="text-green-400">[&quot;AI&quot;, &quot;Robotics&quot;, &quot;IoT&quot;]</span></p>
                  <p className="ml-4"><span className="text-violet-400">tools</span> <span className="text-white">=</span> <span className="text-green-400">[&quot;Python&quot;, &quot;TFLite&quot;, &quot;RPi&quot;]</span></p>
                  <p className="ml-4"><span className="text-violet-400">mission</span> <span className="text-white">=</span> <span className="text-amber-400">&quot;Intelligent Real-World Systems&quot;</span></p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
