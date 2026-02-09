import React from 'react';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Search, Filter, BarChart3 } from 'lucide-react';

export function ActivityManager() {
  return (
    <Card className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-primary">Activity Manager</h3>
        <Button variant="ghost" size="sm" className="text-muted hover:text-primary text-xs">
          <Filter className="h-3.5 w-3.5 mr-1.5" />
          Filters
        </Button>
      </div>
      <div className="space-y-3">
        <Input icon={<Search className="h-4 w-4" />} placeholder="Search..." />
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {["All", "Income", "Outcome", "Taxes"].map((filter, i) => (
            <button
              key={filter}
              className={`px-3 py-1.5 rounded-soft text-xs font-medium transition-colors whitespace-nowrap ${i === 0 ? "bg-primary text-white" : "bg-surface-muted text-secondary hover:bg-border"}`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="p-3 rounded-soft bg-surface-muted flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 bg-surface rounded-soft flex items-center justify-center text-accent border border-border">
              <BarChart3 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-primary">Portfolio Balance</p>
              <p className="text-[10px] text-muted">2m ago</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-primary">$12,400</p>
            <p className="text-[10px] text-success font-medium">+2.4%</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
