"use client";

import { motion } from "framer-motion";

interface ActivityCardProps {
  daysCount: number;
  activityGrid: number[][];
  className?: string;
}

export function ActivityCard({
  daysCount,
  activityGrid,
  className = "",
}: ActivityCardProps) {
  const maxVal = Math.max(...activityGrid.flat());

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className={`rounded-card bg-surface p-6 shadow-card transition-shadow hover:shadow-card-hover ${className}`}
    >
      <p className="text-sm font-medium text-secondary mb-4">
        Last {daysCount} days
      </p>
      <div className="flex gap-1 flex-wrap max-w-[200px]">
        {activityGrid.flat().map((val, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 + i * 0.01 }}
            className="h-2 w-2 rounded-sm flex-shrink-0"
            style={{
              backgroundColor:
                val === 0
                  ? "rgba(0,0,0,0.04)"
                  : `rgba(249,115,22,${0.2 + (val / maxVal) * 0.8})`,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}


// remaining prompt
// use RGB colour pattern for all the components on the dashboard and for each component add a very little border radius 
// And fix my photo in the dashboard