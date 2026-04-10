'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  CandlestickChart, 
  PieChart, 
  ShieldCheck, 
  GitCompareArrows, 
  Compass, 
  Cable, 
  Activity, 
  BookOpen, 
  SlidersHorizontal,
  TrendingUp,
  Bot
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard, desc: 'Overview' },
  { name: 'Simulator', href: '/simulator', icon: CandlestickChart, desc: 'Run simulations' },
  { name: 'Portfolio', href: '/portfolio', icon: PieChart, desc: 'Holdings & P&L' },
  { name: 'Risk Lab', href: '/risk', icon: ShieldCheck, desc: 'VaR & Monte Carlo' },
  { name: 'Strategies', href: '/strategies', icon: GitCompareArrows, desc: 'Backtest & compare' },
  { name: 'Markets', href: '/market', icon: Compass, desc: 'Explore assets' },
  { name: 'Connections', href: '/integrations', icon: Cable, desc: 'MT5, Alpaca, etc.' },
  { name: 'Analytics', href: '/metrics', icon: Activity, desc: 'Performance KPIs' },
  { name: 'Academy', href: '/learn', icon: BookOpen, desc: 'Learn trading' },
  { name: 'Settings', href: '/settings', icon: SlidersHorizontal, desc: 'Preferences' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-full flex flex-col border-r border-border-muted bg-background">
      {/* Search / Command Hint */}
      <div className="p-4 pb-2">
        <div className="relative group">
          <Bot className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-primary transition-colors" />
          <div className="w-full bg-surface/50 border border-border rounded-md py-2 pl-9 pr-4 text-[11px] text-muted font-medium">
             Press <kbd className="font-sans">⌘</kbd>K to search
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 py-2 mb-2">
          <h1 className="text-sm font-black tracking-tight text-white uppercase flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            MarketSim
          </h1>
        </div>

        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "group flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-150",
                  isActive 
                    ? "bg-surface-raised border border-border text-white" 
                    : "hover:bg-surface-raised/50 border border-transparent text-muted hover:text-white"
                )}
              >
                <item.icon className={cn(
                  "w-4 h-4",
                  isActive ? "text-primary" : "text-muted group-hover:text-slate-300"
                )} />
                <span className="text-[12px] font-semibold flex-1">{item.name}</span>
                {isActive && (
                   <div className="w-1 h-3 rounded-full bg-primary" />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Connection / Terminal Status */}
      <div className="p-4 mt-auto border-t border-border-muted bg-surface/30">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-muted font-black uppercase tracking-wider">Engine Status</span>
            <div className="flex items-center gap-1.5">
               <div className="w-1.5 h-1.5 rounded-full bg-success ring-4 ring-success/10" />
               <span className="text-[10px] text-white font-bold">LIVE</span>
            </div>
          </div>
          
          <div className="p-2.5 rounded border border-border bg-background/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
               <Activity className="w-3.5 h-3.5 text-primary" />
               <span className="text-[10px] font-bold text-slate-300">Latency</span>
            </div>
            <span className="text-[10px] font-mono text-success">4ms</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
