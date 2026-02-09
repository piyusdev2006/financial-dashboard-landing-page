"use client";

import { motion } from "framer-motion";

interface AnnualProfitsCardProps {
  values: string[];
  className?: string;
}

export function AnnualProfitsCard({
  values,
  className = "",
}: AnnualProfitsCardProps) {
  const rings = values.length;
  const maxRadius = 80;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={
        "rounded-card bg-surface p-6 shadow-card transition-shadow hover:shadow-card-hover flex flex-col items-center justify-center " +
        className
      }
    >
      <div className="relative flex items-center justify-center h-44 w-44">
        <svg
          className="absolute h-full w-full"
          viewBox="0 0 176 176"
          style={{ transform: "rotate(-90deg)" }}
        >
          {values.map((_, i) => {
            const r = maxRadius - (rings - 1 - i) * (maxRadius / rings) - 4;
            const opacity = 0.12 + (i / rings) * 0.2;
            return (
              <circle
                key={i}
                cx="88"
                cy="88"
                r={r}
                fill="none"
                stroke="#F97316"
                strokeWidth={2}
                style={{ opacity }}
              />
            );
          })}
        </svg>
        <div className="absolute text-center">
          <p className="text-xs text-muted">Annual</p>
          <p className="text-lg font-semibold text-accent">{values[0]}</p>
        </div>
      </div>
    </motion.div>
  );
}
