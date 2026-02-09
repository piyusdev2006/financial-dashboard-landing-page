"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface DateTasksCardProps {
  date: string;
  dayName: string;
  className?: string;
}

export function DateTasksCard({
  date,
  dayName,
  className = "",
}: DateTasksCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`rounded-soft-lg bg-surface p-5 border border-border ${className}`}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-soft bg-accent-soft text-accent">
          <Calendar className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xl font-semibold text-primary leading-tight">{date}</p>
          <p className="text-xs text-muted">{dayName}</p>
        </div>
      </div>
      <Button variant="accent" size="sm" className="w-full">
        Show my tasks
      </Button>
    </motion.div>
  );
}
