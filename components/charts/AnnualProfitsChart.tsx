import React from 'react';
import { Card } from '../ui/Card';

export function AnnualProfitsChart() {
  return (
    <Card className="h-full flex flex-col items-center justify-center py-4">
      <h3 className="text-xs font-medium text-muted mb-3">Annual Profit</h3>
      <div className="relative flex items-center justify-center w-36 h-36">
        <div className="w-full h-full rounded-full border border-border absolute" />
        <div className="w-28 h-28 rounded-full border border-border absolute bg-surface-muted" />
        <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center z-10">
          <div className="text-center">
            <span className="block text-[10px] text-white/80">Net</span>
            <span className="block text-base font-semibold">$84k</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
