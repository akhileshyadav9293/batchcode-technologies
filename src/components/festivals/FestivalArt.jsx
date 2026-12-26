"use client";

import { motion } from "framer-motion";

const particleCount = {
  low: 5,
  medium: 9,
  high: 14,
};

export default function FestivalArt({ festivalId, intensity = "medium", compact = false }) {
  const count = particleCount[intensity] || particleCount.medium;
  const particles = Array.from({ length: count }, (_, index) => index);
  const colors = {
    holi: ["#ec4899", "#22d3ee", "#facc15", "#8b5cf6"],
    diwali: ["#fbbf24", "#fb923c", "#fef3c7"],
    navratri: ["#fb7185", "#f97316", "#eab308", "#22c55e"],
    christmas: ["#dbeafe", "#93c5fd", "#ffffff"],
  };
  const palette = colors[festivalId] || ["#38bdf8", "#a78bfa", "#34d399"];

  return (
    <div className={`festival-art festival-art-${festivalId} ${compact ? "festival-art-compact" : ""}`} aria-hidden="true">
      {festivalId === "republic-day" || festivalId === "independence-day" ? (
        <motion.div
          className="festival-tricolor"
          initial={{ opacity: 0, scaleX: 0.7 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8 }}
        >
          <span />
          <span>
            <i>☸</i>
          </span>
          <span />
        </motion.div>
      ) : festivalId === "christmas" ? (
        <div className="festival-christmas-tree">
          <span /><span /><span /><i>★</i>
        </div>
      ) : festivalId === "eid" ? (
        <motion.div
          className="festival-crescent"
          animate={{ y: [0, -5, 0], filter: ["brightness(1)", "brightness(1.25)", "brightness(1)"] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      ) : festivalId === "ganesh-chaturthi" ? (
        <motion.div
          className="festival-ganesh"
          animate={{ scale: [1, 1.025, 1] }}
          transition={{ duration: 3.2, repeat: Infinity }}
        >
          <span className="ganesh-crown">◆</span>
          <span className="ganesh-head">G</span>
        </motion.div>
      ) : (
        <motion.div
          className="festival-sun"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          <span />
        </motion.div>
      )}

      {particles.map((index) => (
        <motion.span
          key={index}
          className="festival-particle"
          style={{
            "--particle-color": palette[index % palette.length],
            left: `${8 + ((index * 19) % 84)}%`,
            animationDelay: `${(index % 7) * -0.45}s`,
          }}
          animate={{
            y: compact ? [0, -8, 0] : [0, -18, 5, 0],
            x: compact ? [0, index % 2 ? 4 : -4, 0] : [0, index % 2 ? 12 : -12, 0],
            opacity: [0.25, 0.95, 0.25],
            scale: [0.75, 1.2, 0.75],
          }}
          transition={{
            duration: 2.8 + (index % 4) * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: (index % 5) * 0.12,
          }}
        />
      ))}
    </div>
  );
}
