"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { projects, projectCategories, type Project } from "@/data/projects";
import { ExternalLink, X, ChevronRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";

function ProjectCard({ project, onClick, index }: { project: Project; onClick: () => void; index: number }) {
  const colors: Record<string, string> = {
    "AI & Embedded": "#0ea5e9",
    "AI & ML": "#8b5cf6",
    "Robotics": "#06b6d4",
    "VR & 3D": "#10b981",
    "Hardware": "#f59e0b",
    "Web Dev": "#ec4899",
  };
  const color = colors[project.category] || "#0ea5e9";

  return (
    <AnimatedSection delay={index * 0.08}>
      <motion.div
        whileHover={{ y: -8 }}
        onClick={onClick}
        className="glass rounded-2xl overflow-hidden border border-white/5 cursor-pointer group transition-all duration-300 h-full flex flex-col"
        style={{ ["--hover-border" as string]: color }}
      >
        {/* Image placeholder */}
        <div
          className="h-40 relative overflow-hidden flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${color}15, ${color}05)` }}
        >
          {/* Grid pattern */}
          <div className="absolute inset-0 grid-lines opacity-30" />
          {/* Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl opacity-30">{
              { "AI & Embedded": "🤖", "AI & ML": "🧠", "Robotics": "🚀", "VR & 3D": "🎭", "Hardware": "⚙️", "Web Dev": "🌐" }[project.category] || "💡"
            }</span>
          </div>
          {/* Featured badge */}
          {project.featured && (
            <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs font-mono bg-sky-500/20 text-sky-400 border border-sky-500/30">
              Featured
            </div>
          )}
          {/* Category badge */}
          <div
            className="absolute bottom-3 left-3 px-2 py-0.5 rounded-full text-xs font-mono border"
            style={{ background: `${color}20`, color, borderColor: `${color}40` }}
          >
            {project.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-grotesk font-semibold text-white text-base mb-2 group-hover:text-sky-400 transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="text-slate-500 text-xs leading-relaxed mb-4 flex-1">
            {project.shortDesc}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-xs rounded font-mono"
                style={{ background: `${color}10`, color: `${color}` }}
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="px-2 py-0.5 text-xs rounded font-mono text-slate-600 bg-slate-800">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>

          {/* View details */}
          <div className="flex items-center gap-1 text-xs text-slate-600 group-hover:text-sky-400 transition-colors">
            <span>View Details</span>
            <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </motion.div>
    </AnimatedSection>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const colors: Record<string, string> = {
    "AI & Embedded": "#0ea5e9",
    "AI & ML": "#8b5cf6",
    "Robotics": "#06b6d4",
    "VR & 3D": "#10b981",
    "Hardware": "#f59e0b",
    "Web Dev": "#ec4899",
  };
  const color = colors[project.category] || "#0ea5e9";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="glass w-full max-w-2xl rounded-2xl border border-white/10 overflow-hidden max-h-[85vh] overflow-y-auto"
      >
        {/* Header */}
        <div
          className="p-6 relative"
          style={{ background: `linear-gradient(135deg, ${color}15, transparent)` }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg glass border border-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border mb-3"
            style={{ background: `${color}15`, color, borderColor: `${color}30` }}
          >
            {project.category}
          </div>
          <h2 className="font-grotesk font-bold text-xl text-white mb-2">{project.title}</h2>
          <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
        </div>

        <div className="p-6 space-y-5">
          {/* Features */}
          <div>
            <h3 className="font-grotesk font-semibold text-white text-sm mb-3 flex items-center gap-2">
              <span
                className="w-1.5 h-4 rounded-full inline-block"
                style={{ background: color }}
              />
              Key Features
            </h3>
            <ul className="space-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-slate-400">
                  <ChevronRight size={14} className="mt-0.5 flex-shrink-0" style={{ color }} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="font-grotesk font-semibold text-white text-sm mb-3 flex items-center gap-2">
              <span
                className="w-1.5 h-4 rounded-full inline-block"
                style={{ background: color }}
              />
              Technologies Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs rounded-full font-mono border"
                  style={{ background: `${color}10`, color, borderColor: `${color}30` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 pt-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg glass border border-white/10 text-slate-400 hover:text-white text-xs font-medium transition-colors"
              >
                <GithubIcon size={14} />
                View Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all"
                style={{ background: color, color: "white" }}
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-12">
          <p className="font-mono text-sky-400 text-sm tracking-widest mb-3">// WHAT I&apos;VE BUILT</p>
          <h2 className="font-grotesk font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="neon-divider w-24 mx-auto mb-8" />

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 justify-center">
            {projectCategories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-sky-500 text-white shadow-lg shadow-sky-500/25"
                    : "glass border border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </AnimatedSection>

        {/* Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard
                  project={project}
                  onClick={() => setSelectedProject(project)}
                  index={i}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
