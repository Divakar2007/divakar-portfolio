"use client";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { achievements } from "@/data/achievements";

export function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-sky-400 text-sm tracking-widest mb-3">// MILESTONES</p>
          <h2 className="font-grotesk font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Key <span className="gradient-text">Achievements</span>
          </h2>
          <div className="neon-divider w-24 mx-auto" />
        </AnimatedSection>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {achievements.map((achievement, i) => (
            <AnimatedSection key={achievement.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass rounded-2xl p-5 border border-white/5 group cursor-default h-full transition-all duration-300"
                style={{ ["--glow-color" as string]: achievement.color }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform"
                  style={{
                    background: `${achievement.color}15`,
                    boxShadow: `0 0 20px ${achievement.color}20`,
                  }}
                >
                  {achievement.icon}
                </div>

                {/* Metric badge */}
                {achievement.metric && (
                  <div
                    className="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono border mb-2"
                    style={{ background: `${achievement.color}10`, color: achievement.color, borderColor: `${achievement.color}30` }}
                  >
                    {achievement.metric}
                  </div>
                )}

                <h3 className="font-grotesk font-semibold text-white text-sm mb-2 leading-snug group-hover:text-sky-300 transition-colors">
                  {achievement.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {achievement.description}
                </p>

                {/* Decorative glow line */}
                <div
                  className="mt-4 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `linear-gradient(90deg, ${achievement.color}, transparent)` }}
                />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
