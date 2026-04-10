'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownRight, 
  Activity, 
  History, 
  Zap, 
  Coins, 
  PieChart as PieChartIcon,
  Plus,
  Play
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const STATS = [
  { label: 'Total Portfolio', value: '$124,532.80', change: '+12.4%', isPositive: true, icon: PieChartIcon },
  { label: 'Unrealized P&L', value: '+$8,240.50', change: '+2.1%', isPositive: true, icon: TrendingUp },
  { label: 'Active Simulations', value: '4', change: 'Running', isPositive: true, icon: Activity },
  { label: 'Available Capital', value: '$45,200.00', change: 'Ready', isPositive: true, icon: Coins },
];

const RECENT_ACTIVITY = [
  { id: 1, type: 'simulation', title: 'Momentum Strat #42', status: 'completed', result: '+1.4%', time: '10m ago' },
  { id: 2, type: 'trade', title: 'AAPL Long Position', status: 'filled', result: '$192.30', time: '1h ago' },
  { id: 3, type: 'simulation', title: 'Random Walk - High Vol', status: 'failed', result: 'Error', time: '2h ago' },
  { id: 4, type: 'backtest', title: 'Mean Reversion v2', status: 'completed', result: '+0.8%', time: '4h ago' },
];

const TOP_MOVERS = [
  { symbol: 'NVDA', price: '878.30', change: '+4.5%', isPositive: true },
  { symbol: 'TSLA', price: '245.80', change: '-3.2%', isPositive: false },
  { symbol: 'BTC/USD', price: '64,231', change: '+2.8%', isPositive: true },
  { symbol: 'ETH/USD', price: '3,420', change: '+1.9%', isPositive: true },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">Terminal Dashboard</h2>
          <p className="text-muted mt-2 text-lg">Welcome back, Trader. Your algorithms are performing at <span className="text-success font-bold">94% efficiency</span>.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/simulator">
            <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all">
              <Play className="w-4 h-4 fill-current" />
              Start New Simulation
            </button>
          </Link>
          <button className="flex items-center gap-2 px-6 py-3 bg-surface-2 border border-card-border text-white rounded-xl font-bold hover:bg-surface-2/80 transition-all">
            <Plus className="w-4 h-4" />
            Quick Deposit
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 group glass-hover"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-surface-2/50 text-primary border border-card-border group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={cn(
                "px-2.5 py-1 rounded-full text-xs font-bold",
                stat.isPositive ? "bg-success/10 text-success border border-success/20" : "bg-danger/10 text-danger border border-danger/20"
              )}>
                {stat.change}
              </div>
            </div>
            <p className="text-muted text-sm font-semibold uppercase tracking-wider">{stat.label}</p>
            <h3 className="text-3xl font-extrabold text-white mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Chart Area */}
        <div className="xl:col-span-2 space-y-8">
          <div className="glass p-8 min-h-[400px] relative overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="text-xl font-bold text-white">Performance Matrix</h4>
                <p className="text-muted text-sm">Portfolio value over the last 30 days</p>
              </div>
              <div className="flex gap-2 p-1 bg-surface-2 border border-card-border rounded-lg">
                <button className="px-3 py-1.5 text-xs font-bold bg-primary text-white rounded-md shadow-lg shadow-primary/20">1M</button>
                <button className="px-3 py-1.5 text-xs font-bold text-muted hover:text-white transition-colors">3M</button>
                <button className="px-3 py-1.5 text-xs font-bold text-muted hover:text-white transition-colors">1Y</button>
                <button className="px-3 py-1.5 text-xs font-bold text-muted hover:text-white transition-colors">ALL</button>
              </div>
            </div>
            
            {/* Visualizer Placeholder */}
            <div className="h-64 w-full flex items-end gap-1 px-4 relative">
              <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                <Activity className="w-64 h-64 text-primary" />
              </div>
              {[...Array(30)].map((_, i) => {
                const height = 30 + Math.random() * 60;
                return (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: i * 0.05, duration: 1, ease: 'easeOut' }}
                    className={cn(
                      "flex-1 rounded-t-sm transition-all duration-300 hover:bg-white/10",
                      i % 7 === 0 ? "bg-primary/40" : "bg-primary/20"
                    )}
                  />
                );
              })}
            </div>
            <div className="flex justify-between mt-6 px-4">
              <span className="text-[10px] font-bold text-muted">MAR 10</span>
              <span className="text-[10px] font-bold text-muted">MAR 20</span>
              <span className="text-[10px] font-bold text-muted">APR 10</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass p-6">
              <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Zap className="w-5 h-5 text-cta" />
                Live Signals
              </h4>
              <div className="space-y-4">
                {TOP_MOVERS.map((item, i) => (
                  <div key={item.symbol} className="flex items-center justify-between p-3 rounded-xl bg-surface-2/30 border border-card-border border-l-4" style={{ borderLeftColor: item.isPositive ? 'var(--success)' : 'var(--danger)' }}>
                    <span className="font-bold text-white">{item.symbol}</span>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">${item.price}</p>
                      <p className={cn("text-[10px] font-bold", item.isPositive ? 'text-success' : 'text-danger')}>{item.change}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass p-6">
              <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <History className="w-5 h-5 text-primary" />
                Recent History
              </h4>
              <div className="space-y-4">
                {RECENT_ACTIVITY.map((act, i) => (
                  <div key={act.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-2/30 transition-all cursor-pointer border border-transparent hover:border-card-border">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center border",
                      act.status === 'completed' ? "bg-success/10 border-success/20 text-success" : 
                      act.status === 'filled' ? "bg-primary/10 border-primary/20 text-primary" : 
                      "bg-danger/10 border-danger/20 text-danger"
                    )}>
                      {act.type === 'simulation' ? <Activity className="w-5 h-5" /> : <Coins className="w-5 h-5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">{act.title}</p>
                      <p className="text-[10px] text-muted font-medium">{act.time}</p>
                    </div>
                    <div className="text-right">
                      <p className={cn("text-xs font-extrabold",
                        act.result.startsWith('+') ? "text-success" : 
                        act.result.startsWith('$') ? "text-white" : "text-danger"
                      )}>{act.result}</p>
                      <p className="text-[9px] text-muted font-bold uppercase tracking-wider">{act.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          <div className="glass p-6 overflow-hidden relative group">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors" />
            <h4 className="text-lg font-bold text-white mb-4">Risk Exposure</h4>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-muted uppercase">Equity Exposure</span>
                  <span className="text-white">65%</span>
                </div>
                <div className="h-2 w-full bg-surface-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '65%' }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    className="h-full bg-primary rounded-full" 
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-muted uppercase">Crypto Risk</span>
                  <span className="text-white">20%</span>
                </div>
                <div className="h-2 w-full bg-surface-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '20%' }}
                    transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
                    className="h-full bg-cta rounded-full" 
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-muted uppercase">Forex / Margin</span>
                  <span className="text-white">15%</span>
                </div>
                <div className="h-2 w-full bg-surface-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '15%' }}
                    transition={{ duration: 1.5, ease: 'easeOut', delay: 0.4 }}
                    className="h-full bg-pink-500 rounded-full" 
                  />
                </div>
              </div>
            </div>
            <button className="w-full mt-6 py-3 border border-card-border text-xs font-bold text-slate-300 rounded-xl hover:bg-surface-2 transition-all">
              Detailed Risk Analysis
            </button>
          </div>

          <div className="glass p-6 bg-gradient-to-br from-primary/10 via-transparent to-cta/10 border-primary/20">
            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary animate-pulse" />
              Pro Simulation
            </h4>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Run up to <span className="text-white font-bold">10 simulations</span> simultaneously with the Pro Engine. Backtest strategies across 5 years of historical data.
            </p>
            <button className="w-full py-3 bg-white text-black rounded-xl font-extrabold text-sm shadow-xl shadow-white/10 hover:scale-[1.02] active:scale-95 transition-all">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
