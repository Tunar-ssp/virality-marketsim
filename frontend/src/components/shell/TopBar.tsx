'use client';

import React, { useEffect, useState } from 'react';
import { Bell, Search, ChevronDown, Wallet, Globe, Zap, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const TICKERS = [
  { symbol: 'BTC', price: 64231.40, change: 2.8 },
  { symbol: 'ETH', price: 3420.80, change: 1.9 },
  { symbol: 'AAPL', price: 192.30, change: 1.24 },
  { symbol: 'GOLD', price: 2345.60, change: 0.9 },
  { symbol: 'EUR/USD', price: 1.0845, change: -0.12 },
];

export function TopBar() {
  const [time, setTime] = useState<string>('');
  const [date, setDate] = useState<string>('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setDate(now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-14 border-b border-card-border bg-surface/60 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-50">
      {/* Left: Search */}
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input 
            type="text" 
            placeholder="Search assets, strategies, or commands..." 
            className="w-full bg-surface-2/50 border border-card-border rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder:text-muted/60 focus:outline-none focus:border-primary/40 focus:bg-surface-2 transition-all"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[9px] font-bold text-muted bg-surface-2 rounded border border-card-border">⌘K</kbd>
        </div>
      </div>

      {/* Center: Live Ticker Strip */}
      <div className="hidden xl:flex items-center gap-1 mx-4 px-3 py-1 bg-surface-2/30 rounded-lg border border-card-border">
        {TICKERS.map((t, i) => (
          <React.Fragment key={t.symbol}>
            {i > 0 && <div className="w-px h-4 bg-card-border mx-1" />}
            <div className="flex items-center gap-1.5 px-2 py-0.5">
              <span className="text-[10px] font-bold text-muted">{t.symbol}</span>
              <span className="text-[10px] font-bold text-white">{t.symbol === 'EUR/USD' ? t.price.toFixed(4) : t.price.toLocaleString()}</span>
              <span className={cn("text-[9px] font-bold flex items-center",
                t.change >= 0 ? "text-success" : "text-danger"
              )}>
                {t.change >= 0 ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                {Math.abs(t.change)}%
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Balance */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-2/50 border border-card-border rounded-xl">
          <Wallet className="w-4 h-4 text-primary" />
          <div className="text-right">
            <p className="text-xs font-bold text-white leading-none">$100,000</p>
            <p className="text-[8px] text-primary font-bold uppercase tracking-wider">Demo Account</p>
          </div>
        </div>

        {/* Market Status */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-success/5 border border-success/10 rounded-xl">
          <Globe className="w-3.5 h-3.5 text-success" />
          <span className="text-[10px] font-bold text-success">Markets Open</span>
        </div>

        {/* Time */}
        <div className="hidden md:block text-right px-3">
          <p className="text-[10px] font-bold text-white leading-none tracking-wider font-mono">{time}</p>
          <p className="text-[9px] text-muted leading-none mt-0.5">{date}</p>
        </div>

        {/* Notifications */}
        <button className="relative p-2 hover:bg-surface-2/60 rounded-xl transition-colors">
          <Bell className="w-5 h-5 text-muted" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full border-2 border-surface" />
        </button>

        {/* Profile */}
        <button className="flex items-center gap-2 pl-2 pr-3 py-1 hover:bg-surface-2/60 rounded-xl transition-colors group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary/20 to-cta/20 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary">
            TS
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-muted group-hover:text-white transition-colors" />
        </button>
      </div>
    </header>
  );
}
