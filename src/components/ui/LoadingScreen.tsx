"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);


  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 800);
          return 100;
        }
        return prev + Math.random() * 8 + 2;
      });
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg-primary transition-colors duration-500"
        >
          {/* Background Grid */}
          <div className="absolute inset-0 grid-lines opacity-30" />

          {/* Radial glow */}
          <div className="absolute inset-0 bg-gradient-radial from-blue-900/20 via-transparent to-transparent" />

          {/* Main content */}
          <div className="relative flex flex-col items-center gap-8">
            {/* Logo Ring */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              {/* Outer rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-sky-400 border-r-sky-400/50"
              />
              {/* Middle ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 rounded-full border border-transparent border-b-violet-500 border-l-violet-500/50"
              />
              {/* Inner ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-transparent border-t-cyan-400 border-r-cyan-400/50"
              />

              {/* Pulse background */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-6 rounded-full bg-sky-500/10"
              />

              {/* Initials */}
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="relative z-10 font-grotesk font-bold text-3xl text-glow"
                style={{
                  background: "linear-gradient(135deg, #38bdf8, #8b5cf6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                DR
              </motion.span>
            </div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <h1 className="font-grotesk font-bold text-xl text-white tracking-widest">
                DIVAKAR RAVI
              </h1>
              <p className="font-mono text-xs text-sky-400/70 mt-1 tracking-widest">
                AI · EMBEDDED · ROBOTICS
              </p>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "100%" }}
              transition={{ delay: 0.5 }}
              className="w-64"
            >
              <div className="relative h-0.5 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #0ea5e9, #8b5cf6, #06b6d4)",
                    width: `${Math.min(progress, 100)}%`,
                    boxShadow: "0 0 10px rgba(14, 165, 233, 0.8)",
                  }}
                  transition={{ duration: 0.1 }}
                />
                {/* Shimmer */}
                <div className="absolute inset-0 shimmer opacity-50" />
              </div>
              <div className="flex justify-between mt-2">
                <span className="font-mono text-xs text-slate-600">INITIALIZING</span>
                <span className="font-mono text-xs text-sky-400">
                  {Math.min(Math.floor(progress), 100)}%
                </span>
              </div>
            </motion.div>

            {/* Status text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="font-mono text-xs text-slate-600 text-center"
            >
              {progress < 30 && "Loading AI systems..."}
              {progress >= 30 && progress < 60 && "Initializing embedded modules..."}
              {progress >= 60 && progress < 90 && "Compiling portfolio data..."}
              {progress >= 90 && "Ready to launch..."}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
