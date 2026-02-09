import React from 'react';
import { Card } from '../ui/Card';
import { ArrowUpRight, ArrowDownRight, ChevronDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  period?: string;
  icon?: React.ReactNode;
  variant?: 'primary' | 'simple';
  className?: string;
}

const sparklineData = [40, 55, 45, 70, 60, 80, 75];

export function StatCard({ label, value, trend, period = "This Week", icon, variant = "simple", className }: StatCardProps) {
  return (
    <Card className={`h-full flex flex-col justify-between ${className ?? ""}`}>
      <div className="flex justify-between items-start mb-1">
        <span className="text-muted text-xs font-medium">{label}</span>
        {period && (
          <button className="flex items-center text-xs text-muted hover:text-primary transition-colors px-1.5 py-0.5 rounded-soft">
            {period} <ChevronDown className="h-3 w-3 ml-0.5" />
          </button>
        )}
      </div>
      <div className="flex-1 min-h-[36px] flex items-center mb-1">
        <svg className="w-full h-9 text-muted/30" viewBox="0 0 80 36" preserveAspectRatio="none">
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={sparklineData.map((d, i) => `${(i / (sparklineData.length - 1)) * 80},${36 - (d / 100) * 32}`).join(" ")}
          />
        </svg>
      </div>
      <div>
        <div className="text-xl font-semibold tracking-tight text-primary">{value}</div>
        {trend && (
          <div className={`flex items-center text-xs font-medium mt-1 ${trend.isPositive ? "text-success" : "text-danger"}`}>
            {trend.isPositive ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
            {trend.value} <span className="text-muted ml-1 font-normal">vs last week</span>
          </div>
        )}
      </div>
    </Card>
  );
}
