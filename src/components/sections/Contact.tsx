"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Send, CheckCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon, EmailIcon } from "@/components/ui/SocialIcons";

const contactCards = [
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "Divakar Ravi",
    href: "https://www.linkedin.com/in/divakar-ravi/",
    color: "#0ea5e9",
    desc: "Let's connect professionally",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "@Divakar2007",
    href: "https://github.com/Divakar2007",
    color: "#8b5cf6",
    desc: "See my open source work",
  },
  {
    icon: EmailIcon,
    label: "Email",
    value: "divakar2252007@gmail.com",
    href: "mailto:divakar2252007@gmail.com",
    color: "#06b6d4",
    desc: "Direct message me",
  },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission (replace with Formspree or EmailJS)
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setTimeout(() => setSent(false), 4000);
      setForm({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-sky-400 text-sm tracking-widest mb-3">// GET IN TOUCH</p>
          <h2 className="font-grotesk font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <div className="neon-divider w-24 mx-auto mb-4" />
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Have an exciting project, opportunity, or just want to say hi? I&apos;d love to hear from you.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Contact form */}
          <AnimatedSection className="lg:col-span-3" direction="left">
            <div className="glass rounded-2xl p-6 border border-sky-500/15">
              <p className="font-mono text-xs text-sky-400 mb-5 tracking-widest">SEND_MESSAGE.py</p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center gap-3"
                >
                  <CheckCircle size={40} className="text-green-400" />
                  <h3 className="font-grotesk font-semibold text-white text-lg">Message Sent!</h3>
                  <p className="text-slate-400 text-sm">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="font-mono text-xs text-slate-500 block mb-1.5">name =</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder='"Your Name"'
                      className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 font-mono focus:outline-none focus:border-sky-500/50 focus:shadow-lg focus:shadow-sky-500/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-slate-500 block mb-1.5">email =</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder='"your@email.com"'
                      className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 font-mono focus:outline-none focus:border-sky-500/50 focus:shadow-lg focus:shadow-sky-500/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-slate-500 block mb-1.5">message =</label>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder='"Hello Divakar, I would like to..."'
                      rows={5}
                      className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 font-mono focus:outline-none focus:border-sky-500/50 focus:shadow-lg focus:shadow-sky-500/10 transition-all resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(14, 165, 233, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-sm transition-all disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </AnimatedSection>

          {/* Contact cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {contactCards.map((card, i) => (
              <AnimatedSection key={card.label} delay={i * 0.1} direction="right">
                <motion.a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, x: 4 }}
                  className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5 group transition-all duration-300"
                  style={{ ["--hover-color" as string]: card.color }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                    style={{ background: `${card.color}20`, boxShadow: `0 0 15px ${card.color}20`, color: card.color }}
                  >
                    <card.icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-grotesk font-semibold text-white text-sm">{card.label}</span>
                    </div>
                    <p className="text-xs text-slate-500 truncate">{card.desc}</p>
                  </div>
                </motion.a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
