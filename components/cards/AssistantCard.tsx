import React from "react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Mic, ListTodo, TrendingUp } from "lucide-react";

export function AssistantCard() {
  return (
    <Card className="h-full bg-gradient-to-br from-primary to-primary-muted text-white flex flex-col justify-between relative overflow-hidden border-0 shadow-card">
      <div className="absolute top-0 right-0 w-48 h-48 bg-accent-soft rounded-full blur-[60px] -mr-12 -mt-12 pointer-events-none" />
      <div className="relative z-10 flex flex-col gap-4">
        <div>
          <h2 className="text-2xl font-semibold leading-tight tracking-tight">
            Hey, Need help? 👋
          </h2>
          <p className="mt-2 text-white/70 text-sm">Just ask me anything about your finances.</p>
        </div>
        <div className="rounded-soft bg-white/5 border border-white/10 p-3 space-y-2">
          <div className="flex items-center gap-2 text-xs text-white/80">
            <ListTodo className="h-4 w-4 text-accent" />
            <span>3 tasks due today</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/80">
            <TrendingUp className="h-4 w-4 text-emerald-400" />
            <span>Income +1.2% vs last week</span>
          </div>
        </div>
        <Button className="w-full bg-white text-primary hover:bg-white/90 text-sm font-medium h-9 rounded-soft">
          Show my tasks
        </Button>
      </div>
      <div className="relative z-10 mt-4 flex items-center justify-between">
        <span className="text-xs text-white/50">Voice assistant</span>
        <Button
          size="icon"
          className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-white"
        >
          <Mic className="h-5 w-5" />
        </Button>
      </div>
    </Card>
  );
}
