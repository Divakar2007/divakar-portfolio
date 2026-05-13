"use client";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { TypeAnimation } from "react-type-animation";
import { Terminal as TerminalIcon } from "lucide-react";

const codeLines = [
  { text: ">>> import AI, EmbeddedSystems, Robotics", color: "#94a3b8" },
  { text: ">>> model = TFLite.load('helmet_detect.tflite')", color: "#94a3b8" },
  { text: ">>> camera = CV2.VideoCapture(0)  # RPi camera", color: "#94a3b8" },
  { text: "✓ Model loaded: 12.3ms inference time", color: "#10b981" },
  { text: ">>> relay.control(ignition='OFF')", color: "#94a3b8" },
  { text: "⚠ Alert: No helmet detected — ignition locked", color: "#f59e0b" },
  { text: ">>> rover.navigate(mission='MARS')", color: "#94a3b8" },
  { text: "✓ Autonomous navigation active", color: "#10b981" },
  { text: ">>> AADINA.generate(prompt='Hello World')", color: "#94a3b8" },
  { text: "✓ AI ecosystem initialized", color: "#10b981" },
];

export function TerminalSection() {
  return (
    <section id="terminal" className="section overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <p className="font-mono text-sky-400 text-sm tracking-widest mb-3">// CODING DNA</p>
          <h2 className="font-grotesk font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            In <span className="gradient-text">Action</span>
          </h2>
          <div className="neon-divider w-24 mx-auto" />
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-6 items-start">
          {/* Terminal window */}
          <AnimatedSection className="lg:col-span-3" direction="left">
            <div className="glass rounded-2xl overflow-hidden border border-sky-500/20">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-900/50 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <TerminalIcon size={12} className="ml-2 text-slate-600" />
                <span className="font-mono text-xs text-slate-600 ml-1">divakar@rpi:~$</span>
              </div>

              {/* Terminal body */}
              <div className="p-4 space-y-1.5 min-h-[280px]">
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="font-mono text-xs leading-relaxed"
                    style={{ color: line.color }}
                  >
                    {line.text}
                  </motion.div>
                ))}
                {/* Blinking cursor */}
                <div className="flex items-center gap-1 font-mono text-xs text-slate-400">
                  <span className="text-green-400">❯</span>
                  <span className="w-2 h-4 bg-sky-400 animate-pulse" />
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right panel */}
          <AnimatedSection className="lg:col-span-2 space-y-5" direction="right">
            {/* Typing headline */}
            <div className="glass rounded-2xl p-5 border border-violet-500/20">
              <p className="font-mono text-xs text-violet-400 mb-3 tracking-widest">AI_MISSION.txt</p>
              <div className="font-grotesk font-semibold text-white text-base leading-relaxed">
                <TypeAnimation
                  sequence={[
                    "Building the future with AI and intelligent systems...",
                    3000,
                    "Deploying edge AI on embedded hardware...",
                    3000,
                    "Connecting the physical and digital worlds...",
                    3000,
                    "Engineering tomorrow's robotics today...",
                    3000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </div>
            </div>

            {/* Stats card */}
            <div className="glass rounded-2xl p-5 border border-sky-500/10">
              <p className="font-mono text-xs text-sky-400 mb-4 tracking-widest">SYSTEM_STATUS</p>
              {[
                { label: "AI Models Deployed", value: "5+", color: "#0ea5e9" },
                { label: "Hardware Projects", value: "7+", color: "#8b5cf6" },
                { label: "Lines of Code", value: "10K+", color: "#06b6d4" },
                { label: "Coffee Consumed", value: "∞", color: "#f59e0b" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-slate-500">{stat.label}</span>
                  <span className="font-mono text-xs font-bold" style={{ color: stat.color }}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            {/* GitHub contribution indicator */}
            <div className="glass rounded-2xl p-4 border border-sky-500/10">
              <p className="font-mono text-xs text-sky-400 mb-3 tracking-widest">ACTIVITY</p>
              <div className="grid grid-cols-12 gap-0.5">
                {Array.from({ length: 84 }, (_, i) => {
                  const activity = Math.random();
                  return (
                    <div
                      key={i}
                      className="w-full aspect-square rounded-sm"
                      style={{
                        background: activity > 0.7
                          ? `rgba(14, 165, 233, ${activity})`
                          : activity > 0.4
                            ? "rgba(14, 165, 233, 0.3)"
                            : "rgba(255,255,255,0.05)",
                      }}
                    />
                  );
                })}
              </div>
              <p className="font-mono text-xs text-slate-600 mt-2 text-right">contribution graph</p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
