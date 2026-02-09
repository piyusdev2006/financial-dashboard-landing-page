"use client";

import React from 'react';
import { Card } from '../ui/Card';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
  { name: "Growth", value: 78, color: "var(--accent)" },
  { name: "Remaining", value: 22, color: "var(--border)" },
];

export function GrowthChart() {
  return (
    <Card className="h-full flex flex-col items-center justify-center p-4">
      <span className="text-xs font-medium text-muted mb-2 w-full">Growth</span>
      <div className="h-32 w-32 relative flex-shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={42}
              outerRadius={55}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              stroke="none"
              cornerRadius={4}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-lg font-semibold text-primary">78%</span>
          <span className="text-[10px] text-muted">Weekly</span>
        </div>
      </div>
    </Card>
  );
}
