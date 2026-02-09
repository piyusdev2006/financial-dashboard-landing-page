"use client";

import React from 'react';
import { Card } from '../ui/Card';

export function ActivityHeatmap() {
    // Generate dummy heatmap data
    const days = Array.from({ length: 35 }, (_, i) => ({
        id: i,
        level: Math.random() > 0.7 ? 2 : Math.random() > 0.4 ? 1 : 0
    }));

    const getColor = (level: number) => {
      if (level === 2) return "bg-accent";
      if (level === 1) return "bg-accent/30";
      return "bg-secondary/10";
    };

    return (
      <Card className="h-full flex flex-col">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-medium text-primary">Activity</h3>
          <span className="text-[10px] text-muted">30 days</span>
        </div>
        <div className="grid grid-cols-7 gap-1 flex-1 place-content-center min-h-0">
          {days.map((day) => (
            <div
              key={day.id}
              className={`aspect-square rounded-sm transition-colors ${getColor(day.level)}`}
              title={`Level: ${day.level}`}
            />
          ))}
        </div>
      </Card>
    );
}
