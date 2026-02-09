"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Target, TrendingUp, Shield } from "lucide-react";

interface Step {
  label: string;
  done?: boolean;
  icon: React.ReactNode;
}

interface BusinessPlansCardProps {
  steps: Step[];
  className?: string;
}

export function BusinessPlansCard({ steps, className = "" }: BusinessPlansCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`rounded-card bg-surface p-6 shadow-card transition-shadow hover:shadow-card-hover ${className}`}
    >
      <p className="text-sm font-medium text-primary mb-4">Business Plans</p>
      <ul className="space-y-0">
        {steps.map((step, i) => (
          <li key={i} className="flex items-center gap-3 py-2.5">
            <span className="text-muted flex-shrink-0">
              {step.done ? (
                <CheckCircle2 className="h-5 w-5 text-accent" />
              ) : (
                <Circle className="h-5 w-5" />
              )}
            </span>
            <span className="text-muted flex-shrink-0">{step.icon}</span>
            <span
              className={`text-sm ${step.done ? "text-secondary" : "text-primary"}`}
            >
              {step.label}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
