import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { CalendarDays } from 'lucide-react';

export function DateCard() {
  const today = new Date();
  const day = today.getDate();
  const month = today.toLocaleString("default", { month: "short" });
  const weekday = today.toLocaleString("default", { weekday: "long" });

  return (
    <Card className="bg-primary text-white h-full flex flex-row items-center justify-between p-4 border-0 shadow-card">
      <div className="rounded-soft bg-white/10 flex flex-col items-center justify-center w-14 h-14 shrink-0">
        <span className="text-xl font-semibold leading-tight">{day}</span>
        <span className="text-[10px] uppercase tracking-wider text-white/60">{month}</span>
      </div>
      <div className="flex flex-col flex-1 px-3 min-w-0">
        <span className="text-[10px] text-white/60 uppercase tracking-wide">Today</span>
        <span className="text-sm font-medium truncate">{weekday}</span>
        <span className="text-xs text-white/50">5 tasks</span>
      </div>
      <Button size="icon" className="h-8 w-8 bg-white/10 text-white hover:bg-white/15 rounded-soft shrink-0">
        <CalendarDays className="h-4 w-4" />
      </Button>
    </Card>
  );
}
