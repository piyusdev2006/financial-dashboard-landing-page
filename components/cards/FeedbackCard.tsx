import React from 'react';
import { Card } from '../ui/Card';

export function FeedbackCard() {
  return (
    <Card className="h-full flex flex-col justify-center items-center text-center">
      <h3 className="text-sm font-medium text-primary mb-1">How is your business management going?</h3>
      <p className="text-muted text-xs mb-4 px-2">Your feedback helps us improve.</p>
      <div className="flex gap-3">
        <button className="text-xl opacity-60 hover:opacity-100 transition-opacity">😞</button>
        <button className="text-xl opacity-60 hover:opacity-100 transition-opacity">😐</button>
        <button className="text-xl opacity-60 hover:opacity-100 transition-opacity">😊</button>
      </div>
    </Card>
  );
}
