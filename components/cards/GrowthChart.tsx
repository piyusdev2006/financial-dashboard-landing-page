"use client";

import { motion } from "framer-motion";

interface GrowthChartProps {
  percent: number;
  label?: string;
  className?: string;
}

const RADIUS = 44;
const STROKE = 6;
const circumference = 2 * Math.PI * RADIUS;
const normalizedRadius = RADIUS - STROKE / 2;

export function GrowthChart({
  percent,
  label = "Growth",
  className = "",
}: GrowthChartProps) {
  const offset = circumference - (percent / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={`rounded-card bg-surface p-6 shadow-card transition-shadow hover:shadow-card-hover flex flex-col items-center justify-center ${className}`}
    >
      <div className="relative inline-flex items-center justify-center">
        <svg
          className="h-28 w-28 -rotate-90"
          viewBox={`0 0 ${RADIUS * 2} ${RADIUS * 2}`}
        >
          <circle
            cx={RADIUS}
            cy={RADIUS}
            r={normalizedRadius}
            fill="none"
            stroke="rgba(0,0,0,0.04)"
            strokeWidth={STROKE}
          />
          <motion.circle
            cx={RADIUS}
            cy={RADIUS}
            r={normalizedRadius}
            fill="none"
            stroke="#F97316"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </svg>
        <span className="absolute text-xl font-semibold text-accent">
          {percent}%
        </span>
      </div>
      <p className="text-sm text-muted mt-2">{label}</p>
    </motion.div>
  );
}
