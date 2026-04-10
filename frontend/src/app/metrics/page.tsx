'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Trophy, TrendingUp, TrendingDown, Calendar, Download, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const KPI_DATA = [
  { label: 'Total Trades', value: '247', icon: BarChart3 },
  { label: 'Win Rate', value: '68.4%', icon: Trophy },
  { label: 'Avg Gain', value: '+2.8%', icon: TrendingUp, positive: true },
  { label: 'Avg Loss', value: '-1.4%', icon: TrendingDown, positive: false },
  { label: 'Profit Factor', value: '2.14', icon: ArrowUpRight },
  { label: 'Expectancy', value: '$124.50', icon: Calendar },
];

const MONTHLY_PNL = [
  { month: 'Jan', pnl: 2340 },
  { month: 'Feb', pnl: -890 },
  { month: 'Mar', pnl: 3210 },
  { month: 'Apr', pnl: 1560 },
  { month: 'May', pnl: -440 },
  { month: 'Jun', pnl: 4120 },
  { month: 'Jul', pnl: 890 },
  { month: 'Aug', pnl: -1230 },
  { month: 'Sep', pnl: 2670 },
  { month: 'Oct', pnl: 3450 },
  { month: 'Nov', pnl: 1890 },
  { month: 'Dec', pnl: 2100 },
];

const BEST_TRADES = [
  { symbol: 'NVDA', type: 'BUY', entry: '$720.50', exit: '$878.30', pnl: '+21.9%', date: '2024-02-15' },
  { symbol: 'SOL/USD', type: 'BUY', entry: '$98.20', exit: '$148.60', pnl: '+51.3%', date: '2024-01-22' },
  { symbol: 'BTC/USD', type: 'BUY', entry: '$42,100', exit: '$64,231', pnl: '+52.6%', date: '2024-01-08' },
];

const WORST_TRADES = [
  { symbol: 'TSLA', type: 'BUY', entry: '$310.40', exit: '$245.80', pnl: '-20.8%', date: '2024-03-01' },
  { symbol: 'NATGAS', type: 'BUY', entry: '$3.42', exit: '$2.18', pnl: '-36.3%', date: '2024-02-10' },
  { symbol: 'XRP/USD', type: 'BUY', entry: '$0.85', exit: '$0.62', pnl: '-27.1%', date: '2024-03-05' },
];

export default function MetricsPage() {
  const maxPnl = Math.max(...MONTHLY_PNL.map(m => Math.abs(m.pnl)));

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Performance Metrics</h2>
          <p className="text-slate-400 mt-1">Comprehensive trading performance analytics and KPI tracking.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-card-border rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
          <Download className="w-4 h-4" /> Export PDF
        </button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {KPI_DATA.map((kpi, i) => (
          <motion.div key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <kpi.icon className="w-4 h-4 text-primary" />
              <span className="text-[9px] text-slate-500 uppercase tracking-wider font-bold">{kpi.label}</span>
            </div>
            <p className={cn("text-xl font-bold",
              kpi.positive === true ? "text-green-500" : kpi.positive === false ? "text-red-500" : "text-white"
            )}>{kpi.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Monthly P&L Bar Chart */}
      <div className="glass p-6">
        <h3 className="font-bold text-lg text-white mb-6">Monthly P&L</h3>
        <div className="h-64 flex items-end gap-3 px-4">
          {MONTHLY_PNL.map((m) => {
            const height = (Math.abs(m.pnl) / maxPnl) * 100;
            const isPositive = m.pnl >= 0;
            return (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                <span className={cn("text-[10px] font-bold", isPositive ? "text-green-500" : "text-red-500")}>
                  {isPositive ? '+' : ''}${(m.pnl / 1000).toFixed(1)}k
                </span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className={cn(
                    "w-full rounded-t-md min-h-[4px] cursor-pointer transition-opacity hover:opacity-80",
                    isPositive ? "bg-green-500/60" : "bg-red-500/60"
                  )}
                />
                <span className="text-[10px] text-slate-500 font-medium">{m.month}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500">Total Annual P&L: </span>
            <span className="text-sm font-bold text-green-500">+${MONTHLY_PNL.reduce((s, m) => s + m.pnl, 0).toLocaleString()}</span>
          </div>
          <div>
            <span className="text-xs text-slate-500">Win Months: </span>
            <span className="text-sm font-bold text-white">{MONTHLY_PNL.filter(m => m.pnl > 0).length}/{MONTHLY_PNL.length}</span>
          </div>
        </div>
      </div>

      {/* Best / Worst Trades */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-6">
          <div className="flex items-center gap-2 mb-6">
            <Trophy className="w-5 h-5 text-green-500" />
            <h3 className="font-bold text-lg text-white">Best Trades</h3>
          </div>
          <div className="space-y-3">
            {BEST_TRADES.map((t, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-green-500/5 rounded-lg border border-green-500/10">
                <div>
                  <p className="font-bold text-white text-sm">{t.symbol}</p>
                  <p className="text-[10px] text-slate-500">{t.entry} → {t.exit}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-500">{t.pnl}</p>
                  <p className="text-[10px] text-slate-500">{t.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingDown className="w-5 h-5 text-red-500" />
            <h3 className="font-bold text-lg text-white">Worst Trades</h3>
          </div>
          <div className="space-y-3">
            {WORST_TRADES.map((t, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-red-500/5 rounded-lg border border-red-500/10">
                <div>
                  <p className="font-bold text-white text-sm">{t.symbol}</p>
                  <p className="text-[10px] text-slate-500">{t.entry} → {t.exit}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-red-500">{t.pnl}</p>
                  <p className="text-[10px] text-slate-500">{t.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
