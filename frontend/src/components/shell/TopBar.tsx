'use client';

import React, { useEffect, useState } from 'react';
import { Bell, Search, User, Zap, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

export function TopBar() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 border-b border-card-border bg-background/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-50">
      <div className="flex items-center gap-6 flex-1">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search assets, strategies or tools..." 
            className="w-full bg-slate-900 border border-card-border rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>
        
        <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
            <Zap className="w-3 h-3 text-primary fill-primary" />
            <span>BTC/USD: $64,231.40</span>
          </div>
          <div className="hidden xl:block">
            {time} (UTC+4)
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-lg">
          <Wallet className="w-4 h-4 text-primary" />
          <span className="text-sm font-bold text-white">$100,000.00</span>
          <span className="text-[10px] text-primary font-bold">DEMO</span>
        </div>

        <button className="p-2 hover:bg-white/5 rounded-full transition-colors relative">
          <Bell className="w-5 h-5 text-slate-400" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background" />
        </button>

        <div className="h-8 w-[1px] bg-card-border mx-2" />

        <button className="flex items-center gap-2 pl-2 pr-1 py-1 hover:bg-white/5 rounded-full transition-colors group">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-white leading-none">Tunar Samadov</p>
            <p className="text-[10px] text-slate-500">Pro Trader</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-card-border flex items-center justify-center group-hover:border-primary/50 transition-colors">
            <User className="w-5 h-5 text-slate-400" />
          </div>
        </button>
      </div>
    </header>
  );
}
