'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  LineChart, 
  Briefcase, 
  ShieldAlert, 
  Split, 
  Globe, 
  Link2, 
  BarChart3, 
  GraduationCap, 
  Settings,
  TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Simulator', href: '/simulator', icon: LineChart },
  { name: 'Portfolio', href: '/portfolio', icon: Briefcase },
  { name: 'Risk Analysis', href: '/risk', icon: ShieldAlert },
  { name: 'Strategies', href: '/strategies', icon: Split },
  { name: 'Market Explorer', href: '/market', icon: Globe },
  { name: 'Integrations', href: '/integrations', icon: Link2 },
  { name: 'Metrics', href: '/metrics', icon: BarChart3 },
  { name: 'Learn', href: '/learn', icon: GraduationCap },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 h-full bg-background border-r border-card-border flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
          <TrendingUp className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">MarketSim</h1>
          <p className="text-[10px] text-primary font-bold uppercase tracking-widest leading-none">Virality Pro</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon className={cn(
                  "mr-3 h-5 w-5 transition-colors",
                  isActive ? "text-primary" : "text-slate-500 group-hover:text-white"
                )} />
                {item.name}
                {isActive && (
                  <motion.div 
                    layoutId="active-nav"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                  />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="glass p-4 rounded-xl space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-slate-400 font-medium">Market Live</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-relaxed">
            Connected to Dummy Engine. <br />
            API Latency: 4ms
          </p>
          <button className="w-full py-2 text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors">
            Performance Report
          </button>
        </div>
      </div>
    </div>
  );
}
