"use client";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-sky-400 text-sm tracking-widest mb-3">// JOURNEY</p>
          <h2 className="font-grotesk font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            My <span className="gradient-text">Experience</span>
          </h2>
          <div className="neon-divider w-24 mx-auto" />
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-sky-500/40 to-transparent transform lg:-translate-x-1/2" />

          <div className="space-y-10">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <AnimatedSection key={exp.id} delay={i * 0.15} direction={isLeft ? "left" : "right"}>
                  <div className={`relative flex items-start gap-6 ${isLeft ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                    {/* Desktop: spacer */}
                    <div className="hidden lg:block flex-1" />

                    {/* Timeline dot */}
                    <div className="relative flex-shrink-0 z-10">
                      <div className="absolute left-4 lg:left-1/2 -translate-x-1/2 -translate-y-0 w-10 h-10 rounded-full flex items-center justify-center text-xl"
                        style={{
                          background: `${exp.color}20`,
                          border: `2px solid ${exp.color}`,
                          boxShadow: `0 0 20px ${exp.color}40`,
                        }}
                      >
                        {exp.icon}
                      </div>
                    </div>

                    {/* Card */}
                    <motion.div
                      whileHover={{ scale: 1.01, boxShadow: `0 8px 40px ${exp.color}15` }}
                      className="flex-1 ml-10 lg:ml-0 glass rounded-2xl p-5 border border-white/5 transition-all duration-300"
                      style={{ borderColor: `${exp.color}15` }}
                    >
                      {/* Period badge */}
                      <div
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border mb-3"
                        style={{ background: `${exp.color}10`, color: exp.color, borderColor: `${exp.color}30` }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: exp.color }} />
                        {exp.period}
                      </div>

                      <h3 className="font-grotesk font-bold text-white text-base mb-0.5">{exp.role}</h3>
                      <p className="text-sm mb-3" style={{ color: exp.color }}>{exp.organization}</p>
                      <p className="text-slate-500 text-xs mb-3 leading-relaxed">{exp.description}</p>

                      {/* Bullets */}
                      <ul className="space-y-1.5">
                        {exp.points.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-xs text-slate-400">
                            <span
                              className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                              style={{ background: exp.color }}
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
