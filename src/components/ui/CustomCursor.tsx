"use client";
import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      setTimeout(() => {
        if (trailRef.current) {
          trailRef.current.style.left = `${e.clientX}px`;
          trailRef.current.style.top = `${e.clientY}px`;
        }
      }, 80);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      {/* Main cursor */}
      <div
        ref={cursorRef}
        className="custom-cursor hidden lg:block"
        style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: "radial-gradient(circle, #38bdf8, #0ea5e9)",
          boxShadow: "0 0 10px rgba(14, 165, 233, 0.8), 0 0 20px rgba(14, 165, 233, 0.4)",
          transform: "translate(-50%, -50%)",
          transition: "transform 0.1s ease",
        }}
      />
      {/* Trailing ring */}
      <div
        ref={trailRef}
        className="custom-cursor hidden lg:block"
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: "1px solid rgba(14, 165, 233, 0.4)",
          transform: "translate(-50%, -50%)",
          transition: "left 0.08s ease, top 0.08s ease",
        }}
      />
    </>
  );
}
