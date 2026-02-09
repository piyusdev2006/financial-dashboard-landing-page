import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { MoreHorizontal, Wifi } from "lucide-react";

export function CreditCard() {
  return (
    <Card className="h-full bg-primary text-white border-0 flex flex-col justify-between p-6 shadow-card relative overflow-hidden group">
      {/* Card Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-125 mix-blend-overlay pointer-events-none"></div>
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-gradient-to-br from-gray-800/30 to-transparent rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 flex justify-between items-start">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase">Current Balance</span>
          <div className="text-2xl font-medium tracking-tight mt-1 text-white">$24,500.00</div>
        </div>
        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-white/5 h-8 w-8 -mr-2 -mt-2">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </div>

      <div className="relative z-10 flex items-center justify-between mt-8">
        <div className="flex gap-3 text-sm tracking-widest font-mono text-gray-400 group-hover:text-gray-200 transition-colors">
          <span>****</span>
          <span>****</span>
          <span>****</span>
          <span className="text-white">4289</span>
        </div>
        <Wifi className="h-6 w-6 text-gray-500 rotate-90" />
      </div>

      <div className="relative z-10 flex gap-3 mt-auto pt-6">
        <Button className="flex-1 bg-white text-black hover:bg-gray-100 border-0 h-9 rounded-xl text-xs font-semibold shadow-[0_2px_10px_-2px_rgba(255,255,255,0.2)]">
          Receive
        </Button>
        <Button className="flex-1 bg-white/5 text-white hover:bg-white/10 border border-white/10 backdrop-blur-md h-9 rounded-xl text-xs font-semibold">
          Send
        </Button>
      </div>
    </Card>
  );
}
