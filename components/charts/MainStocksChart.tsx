"use client";

import React from 'react';
import { Card } from '../ui/Card';
import { ResponsiveContainer, Tooltip, Area, AreaChart } from "recharts";
import { ArrowUpRight } from 'lucide-react';

const data = [
    { name: 'Mon', value: 400 },
    { name: 'Tue', value: 300 },
    { name: 'Wed', value: 550 },
    { name: 'Thu', value: 450 },
    { name: 'Fri', value: 650 },
    { name: 'Sat', value: 600 },
    { name: 'Sun', value: 750 },
];

export function MainStocksChart() {
  return (
    <Card className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-sm font-medium text-primary">Main Stocks</h3>
        <span className="text-xs text-success font-medium flex items-center gap-0.5">
          <ArrowUpRight className="h-3 w-3" /> +12.5%
        </span>
      </div>
      <div className="flex-1 w-full min-h-[100px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.15} />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: "1px solid var(--border)",
                fontSize: 12,
              }}
              cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--accent)"
              strokeWidth={1.5}
              fillOpacity={1}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
