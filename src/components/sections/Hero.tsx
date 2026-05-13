"use client";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ChevronDown, Download, Eye } from "lucide-react";
import { GithubIcon, LinkedinIcon, EmailIcon } from "@/components/ui/SocialIcons";
import { useEffect, useRef } from "react";

const socialLinks = [
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/divakar-ravi/", color: "#0ea5e9" },
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/Divakar2007", color: "#f1f5f9" },
  { icon: EmailIcon, label: "Email", href: "mailto:divakar2252007@gmail.com", color: "#8b5cf6" },
];

const floatingElements = [
  { label: "TensorFlow", x: "8%", y: "20%", delay: 0 },
  { label: "Raspberry Pi", x: "85%", y: "15%", delay: 0.5 },
  { label: "OpenCV", x: "90%", y: "70%", delay: 1 },
  { label: "Robotics", x: "5%", y: "75%", delay: 1.5 },
  { label: "Edge AI", x: "15%", y: "50%", delay: 0.8 },
  { label: "IoT", x: "80%", y: "45%", delay: 1.2 },
];

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; alpha: number; size: number }[] = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.1,
        size: Math.random() * 2 + 0.5,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(14, 165, 233, ${p.alpha})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(14, 165, 233, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
        style={{ opacity: 0.6 }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-transparent to-bg-primary z-0 transition-colors duration-500" />
      <div className="absolute inset-0 bg-gradient-radial from-sky-900/20 via-transparent to-transparent z-0" />

      {/* Grid */}
      <div className="absolute inset-0 grid-lines opacity-20 z-0" />

      {/* Floating tech labels */}
      {floatingElements.map((el) => (
        <motion.div
          key={el.label}
          className="absolute z-10 hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs font-mono text-sky-400/60 border border-sky-500/10"
          style={{ left: el.x, top: el.y }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.6, 0.6, 0],
            y: [0, -8, -8, 0],
          }}
          transition={{
            delay: el.delay + 1,
            duration: 4,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
          {el.label}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Text */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-sky-500/20 text-xs font-mono text-sky-400 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Open to Opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="font-grotesk font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight mb-4"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">Divakar</span>
              <br />
              <span className="text-white">Ravi</span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg sm:text-xl lg:text-2xl font-grotesk font-medium text-sky-400 mb-4 h-8"
            >
              <TypeAnimation
                sequence={[
                  "AI Developer",
                  2000,
                  "Embedded Systems Engineer",
                  2000,
                  "IoT Developer",
                  2000,
                  "Computer Vision Engineer",
                  2000,
                  "Robotics Enthusiast",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </motion.div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-base sm:text-lg text-slate-400 max-w-xl lg:max-w-none mb-2 leading-relaxed"
            >
              Building Intelligent Systems with{" "}
              <span className="text-sky-400">AI</span>,{" "}
              <span className="text-violet-400">Robotics</span>,{" "}
              <span className="text-cyan-400">Computer Vision</span>, and Real-Time Automation
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-sm text-slate-500 max-w-lg mb-8 leading-relaxed"
            >
              Computer Science student passionate about creating intelligent real-world systems through AI, 
              embedded systems, robotics, and automation.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(14, 165, 233, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-sm transition-all duration-300"
              >
                <Eye size={16} />
                View Projects
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-2 px-6 py-3 rounded-lg btn-neon font-semibold text-sm"
              >
                Contact Me
              </motion.button>
              <motion.a
                href="/Divakar_Ravi_Resume.jpg"
                download="Divakar_Ravi_Resume.jpg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 font-semibold text-sm transition-all duration-300"
              >
                <Download size={16} />
                Resume
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-3 justify-center lg:justify-start"
            >
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.1 }}
                  className="p-2.5 rounded-lg glass border border-white/10 text-slate-400 hover:text-white transition-all duration-300"
                  style={{ ["--hover-color" as string]: social.color }}
                  title={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
              <span className="text-slate-700 text-xs ml-2 font-mono">/ connect</span>
            </motion.div>
          </div>

          {/* Right: Profile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="relative flex-shrink-0"
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
              {/* Outer rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-sky-500/20 border-dashed"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-violet-500/20 border-dashed"
              />

              {/* Glow */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-sky-500/20 to-violet-500/20 blur-xl" />

              {/* Profile container */}
              <div className="absolute inset-8 rounded-full overflow-hidden border-2 border-sky-500/40 pulse-glow">
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                  {/* Profile image */}
                  <img src="/profile.jpg" alt="Divakar Ravi" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
              </div>

              {/* Orbiting tech dots */}
              {["AI", "IoT", "CV", "RP"].map((label, i) => {
                const angle = (i / 4) * 360;
                const rad = (angle * Math.PI) / 180;
                const r = 125;
                const x = 50 + (r / 3.2) * Math.cos(rad);
                const y = 50 + (r / 3.2) * Math.sin(rad);
                return (
                  <motion.div
                    key={label}
                    className="absolute w-10 h-10 rounded-full glass border border-sky-500/30 flex items-center justify-center font-mono text-xs text-sky-400 font-bold"
                    style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                    animate={{
                      rotate: [0, 360],
                      x: [0, 3, 0, -3, 0],
                    }}
                    transition={{
                      rotate: { duration: 20, repeat: Infinity, ease: "linear", delay: i * 5 },
                      x: { duration: 3, repeat: Infinity, delay: i * 0.5 },
                    }}
                  >
                    {label}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-slate-600 cursor-pointer"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span className="font-mono text-xs">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
