"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";

const SPARKLE_COLORS = ["#fff7d6", "#fbbf24", "#ffffff", "#f59e0b"];
const FIREWORKS = [
  { x: "9%", rise: "76px", delay: "0s", cycle: "3.8s", color: "#fbbf24", radius: 30 },
  { x: "27%", rise: "58px", delay: "1.15s", cycle: "4.3s", color: "#fb7185", radius: 24 },
  { x: "48%", rise: "82px", delay: "0.4s", cycle: "3.6s", color: "#38bdf8", radius: 32 },
  { x: "69%", rise: "64px", delay: "1.85s", cycle: "4.5s", color: "#fb923c", radius: 26 },
  { x: "86%", rise: "74px", delay: "2.55s", cycle: "4s", color: "#c084fc", radius: 24 },
];
const FIREWORK_SPARKS = 12;

function fireworkSpark(index, radius) {
  const angle = (Math.PI * 2 * index) / FIREWORK_SPARKS - Math.PI / 2;
  const distance = index % 2 === 0 ? radius : radius * 0.58;
  return {
    "--dx": `${Math.round(Math.cos(angle) * distance)}px`,
    "--dy": `${Math.round(Math.sin(angle) * distance)}px`,
  };
}

export default function FestivalBanner({ festival, children }) {
  const isChristmas = festival.name === "Christmas";
  const isNewYear = festival.name === "New Year";

  return (
    <motion.div
      className={`festival-banner ${isChristmas ? "festival-banner-christmas" : ""} ${isNewYear ? "festival-banner-new-year" : ""}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ "--festival-accent": festival.accent }}
    >
      <span className="festival-banner-glow" aria-hidden="true" />
      {isNewYear ? (
        <div className="festival-banner-sparkles" aria-hidden="true">
          {Array.from({ length: 22 }, (_, index) => {
            const falling = index < 14;
            return (
              <span
                key={index}
                className={falling ? "festival-banner-sparkle" : "festival-banner-sparkle festival-banner-sparkle-twinkle"}
                style={{
                  "--spark-x": `${((index * 17) % 94) + 2}%`,
                  "--spark-y": falling ? "-14%" : `${10 + ((index * 23) % 68)}%`,
                  "--spark-size": `${6 + (index % 4) * 2}px`,
                  "--spark-delay": `${-((index * 0.37) % 4.4)}s`,
                  "--spark-duration": `${2.5 + (index % 5) * 0.42}s`,
                  "--spark-color": SPARKLE_COLORS[index % SPARKLE_COLORS.length],
                }}
              />
            );
          })}
        </div>
      ) : null}
      {isNewYear ? (
        <div className="festival-fireworks" aria-hidden="true">
          {FIREWORKS.map((burst) => (
            <span
              key={burst.x}
              className="festival-firework"
              style={{
                "--fw-x": burst.x,
                "--fw-rise": burst.rise,
                "--fw-delay": burst.delay,
                "--fw-cycle": burst.cycle,
                "--fw-color": burst.color,
              }}
            >
              <i className="festival-firework-rocket" />
              <i className="festival-firework-flash" />
              {Array.from({ length: FIREWORK_SPARKS }, (_, index) => (
                <i
                  key={index}
                  className="festival-firework-spark"
                  style={fireworkSpark(index, burst.radius)}
                />
              ))}
            </span>
          ))}
        </div>
      ) : null}
      {isChristmas ? (
        <div className="festival-banner-snow" aria-hidden="true">
          {Array.from({ length: 14 }, (_, index) => (
            <span
              key={index}
              style={{
                "--snow-x": `${((index * 29) % 92) + 4}%`,
                "--snow-delay": `${(index % 7) * -0.48}s`,
                "--snow-size": `${4 + (index % 3) * 2}px`,
              }}
            />
          ))}
        </div>
      ) : null}
      <div className="festival-banner-copy">
        <span className="festival-banner-label">
          <i aria-hidden="true" />
          Season&apos;s greeting
        </span>
        <h2>
          {festival.greeting}
          <span> from BatchCode Technologies</span>
        </h2>
        <p>{festival.message}</p>
      </div>
      <div className="festival-banner-actions">
        <Button href="/contact" variant="primary">
          Start a project <ArrowUpRight size={16} />
        </Button>
        {children}
      </div>
      <div className="festival-banner-emblem" aria-hidden="true">
        <span className="festival-banner-emblem-orbit" />
        <span className="festival-banner-spark festival-banner-spark-one" />
        <span className="festival-banner-spark festival-banner-spark-two" />
        {isChristmas ? (
          <svg className="festival-christmas-emblem" viewBox="0 0 80 88" fill="none">
            <defs>
              <linearGradient id="christmas-tree-gradient" x1="40" y1="8" x2="40" y2="82" gradientUnits="userSpaceOnUse">
                <stop stopColor="#55D69A" />
                <stop offset="1" stopColor="#177C4D" />
              </linearGradient>
              <filter id="christmas-tree-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <circle cx="40" cy="44" r="34" fill="#60A5FA" fillOpacity=".08" />
            <path d="M40 7l4.5 9.5 10.5 1.5-7.7 7.4 1.9 10.4L40 31l-9.2 4.8 1.9-10.4L25 18l10.5-1.5L40 7Z" fill="#FBBF24" filter="url(#christmas-tree-glow)" />
            <path d="M40 17 20 42h10L18 58h44L50 42h10L40 17Z" fill="url(#christmas-tree-gradient)" />
            <path d="M26 42h28M22 58h36" stroke="#A7F3D0" strokeOpacity=".55" strokeWidth="1.5" />
            <path d="M35 58h10v14H35z" fill="#A55C35" />
            <circle cx="33" cy="35" r="2" fill="#FCD34D" />
            <circle cx="48" cy="44" r="2" fill="#F87171" />
            <circle cx="37" cy="52" r="2" fill="#F8FAFC" />
            <circle cx="30" cy="58" r="2" fill="#60A5FA" />
            <circle cx="50" cy="58" r="2" fill="#FBBF24" />
          </svg>
        ) : (
          <svg viewBox="0 0 80 80" fill="none">
            <circle cx="40" cy="40" r="29" fill="currentColor" fillOpacity=".1" />
            <circle cx="40" cy="40" r="21" stroke="currentColor" strokeOpacity=".42" />
            <path d="M40 14v52M18 40h44M24.4 24.4l31.2 31.2M55.6 24.4 24.4 55.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="40" cy="40" r="5" fill="var(--brand-header)" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}
      </div>
    </motion.div>
  );
}
