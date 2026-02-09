import React from 'react';
import { Card } from '../ui/Card';
import { Briefcase, Crown, ShieldCheck, ChevronRight } from 'lucide-react';

const plans = [
  { name: "Startup", icon: Briefcase },
  { name: "Enterprise", icon: Crown },
  { name: "Security", icon: ShieldCheck },
];

export function BusinessPlans() {
  return (
    <Card className="h-full flex flex-col">
      <h3 className="text-sm font-medium text-primary mb-3">Business Plans</h3>
      <div className="flex flex-col gap-0.5 flex-1 overflow-y-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="flex items-center justify-between py-2.5 px-2 rounded-soft hover:bg-surface-muted transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-soft flex items-center justify-center bg-surface-muted text-secondary">
                <plan.icon className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium text-primary">{plan.name}</span>
            </div>
            <ChevronRight className="h-3.5 w-3.5 text-muted group-hover:text-primary transition-colors" />
          </div>
        ))}
      </div>
    </Card>
  );
}
