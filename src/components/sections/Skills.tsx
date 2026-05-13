"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { skillCategories } from "@/data/skills";
import { Code2, Brain, Cpu, Wrench } from "lucide-react";

import type { LucideIcon } from "lucide-react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, LucideIcon | any> = {
  Code2, Brain, Cpu, Wrench,
};

export function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-sky-400 text-sm tracking-widest mb-3">// EXPERTISE</p>
          <h2 className="font-grotesk font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="neon-divider w-24 mx-auto" />
        </AnimatedSection>

        {/* Skill categories */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, ci) => {
            const IconComponent = iconMap[category.icon];
            return (
              <AnimatedSection key={category.title} delay={ci * 0.1} direction="up">
                <motion.div
                  whileHover={{ y: -8, borderColor: category.color + "40" }}
                  className="glass rounded-2xl p-5 border border-white/5 h-full transition-all duration-300 group"
                  style={{ ["--card-color" as string]: category.color }}
                >
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                      style={{ background: `${category.color}20`, boxShadow: `0 0 15px ${category.color}20` }}
                    >
                      {IconComponent && (
                        <IconComponent size={18} style={{ color: category.color }} />
                      )}
                    </div>
                    <h3
                      className="font-grotesk font-semibold text-sm leading-tight"
                      style={{ color: category.color }}
                    >
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills */}
                  <div className="space-y-3">
                    {category.skills.map((skill, si) => (
                      <div
                        key={skill.name}
                        onMouseEnter={() => setHoveredSkill(skill.name)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className="cursor-default"
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-sm">{skill.icon}</span>
                            <span
                              className={`text-xs font-medium transition-colors ${
                                hoveredSkill === skill.name ? "text-white" : "text-slate-400"
                              }`}
                            >
                              {skill.name}
                            </span>
                          </div>
                          <span
                            className="font-mono text-xs"
                            style={{ color: category.color }}
                          >
                            {skill.level}%
                          </span>
                        </div>
                        {/* Progress bar */}
                        <div className="h-1 rounded-full bg-slate-800 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, delay: ci * 0.1 + si * 0.1, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{
                              background: `linear-gradient(90deg, ${category.color}80, ${category.color})`,
                              boxShadow: hoveredSkill === skill.name
                                ? `0 0 8px ${category.color}`
                                : "none",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Bottom tech pill cloud */}
        <AnimatedSection delay={0.4} className="mt-12">
          <div className="glass rounded-2xl p-6 border border-sky-500/10">
            <p className="font-mono text-xs text-slate-600 text-center mb-4 tracking-widest">ALSO FAMILIAR WITH</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                "YOLO", "SSD", "Transfer Learning", "MQTT", "Firebase", "Node.js",
                "Fusion 360", "KiCad", "Proteus", "ROS", "SLAM", "Servo Control",
                "PWM", "I2C", "SPI", "UART",
              ].map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.1, color: "#38bdf8" }}
                  className="px-3 py-1 text-xs rounded-full border border-slate-800 text-slate-600 font-mono cursor-default transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
