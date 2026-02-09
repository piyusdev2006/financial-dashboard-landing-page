"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";

interface ActivityManagerCardProps {
  filters: string[];
  barData: { name: string; value: number }[];
  className?: string;
}

const BAR_COLORS = [
  "rgba(249,115,22,0.6)",
  "rgba(249,115,22,0.4)",
  "rgba(249,115,22,0.25)",
];

export function ActivityManagerCard({
  filters,
  barData,
  className = "",
}: ActivityManagerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={"rounded-card bg-surface p-6 shadow-card transition-shadow hover:shadow-card-hover " + className}
    >
      <p className="text-sm font-medium text-primary mb-3">Activity Manager</p>
      <Input
        placeholder="Search activity..."
        icon={<Search className="h-4 w-4" />}
        className="mb-4"
      />
      <div className="flex flex-wrap gap-2 mb-4">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className="px-3 py-1.5 rounded-soft text-xs font-medium bg-secondary/10 text-secondary hover:bg-accent-soft hover:text-accent transition-colors"
          >
            {f}
          </button>
        ))}
      </div>
      <div className="h-24">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData} layout="vertical" margin={{ left: 0, right: 8 }}>
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" width={32} tick={{ fontSize: 10 }} />
            <Bar dataKey="value" radius={4}>
              {barData.map((_, i) => (
                <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
