'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Trophy, 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Calendar, 
  Download, 
  ArrowUpRight, 
  ArrowDownRight,
  Target,
  FlaskConical,
  Zap,
  LayoutGrid,
  History,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const KPI_DATA = [
  { label: 'Expectancy', value: '$124.50', desc: 'Per trade average', icon: Target, color: 'text-primary' },
  { label: 'Win Rate', value: '68.4%', desc: 'Session accuracy', icon: Trophy, color: 'text-success' },
  { label: 'Profit Factor', value: '2.14', desc: 'Gross wins / Gross losses', icon: Zap, color: 'text-cta' },
  { label: 'Avg Gain', value: '+2.8%', desc: 'Per winning trade', icon: TrendingUp, color: 'text-success' },
  { label: 'Avg Loss', value: '-1.4%', desc: 'Per losing trade', icon: TrendingDown, color: 'text-danger' },
  { label: 'Total Volume', value: '$2.4M', desc: 'Total simulated turnover', icon: BarChart3, color: 'text-slate-200' },
];

const MONTHLY_RECAP = [
  { month: 'JAN', val: 12, pos: true },
  { month: 'FEB', val: -4, pos: false },
  { month: 'MAR', val: 8, pos: true },
  { month: 'APR', val: 15, pos: true },
  { month: 'MAY', val: 22, pos: true },
  { month: 'JUN', val: -2, pos: false },
  { month: 'JUL', val: 14, pos: true },
  { month: 'AUG', val: 19, pos: true },
  { month: 'SEP', val: 25, pos: true },
  { month: 'OCT', val: 28, pos: true },
  { month: 'NOV', val: 18, pos: true },
  { month: 'DEC', val: 24, pos: true },
];

const ALPHA_TRADE_HISTORY = [
  { id: 1, symbol: 'NVDA', type: 'LONG', exit: '+21.9%', duration: '4d', rank: 'A+' },
  { id: 2, symbol: 'BTC', type: 'LONG', exit: '+52.6%', duration: '12d', rank: 'S' },
  { id: 3, symbol: 'TSLA', type: 'SHORT', exit: '+18.4%', duration: '2d', rank: 'B' },
  { id: 4, symbol: 'AAPL', type: 'LONG', exit: '-4.2%', duration: '5h', rank: 'C' },
  { id: 5, symbol: 'SOL', type: 'LONG', exit: '+51.3%', duration: '8d', rank: 'S' },
];

export default function MetricsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Analytical Reporting
            <Activity className="w-8 h-8 text-primary" />
          </h2>
          <p className="text-muted mt-2 text-lg">Deep-dive into algorithmic performance and statistical edge.</p>
        </div>
        <div className="flex items-center gap-3">
           <button className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl font-bold shadow-lg shadow-white/10 hover:scale-[1.02] transition-all">
             <Download className="w-4 h-4" />
             Export Full Audit PDF
           </button>
        </div>
      </div>

      {/* KPI Overhaul Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {KPI_DATA.map((kpi, i) => (
          <motion.div 
            key={kpi.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass p-6 glass-hover border-l-4"
            style={{ borderLeftColor: `var(--${kpi.color.split('-')[1]})` }}
          >
            <div className="flex items-center justify-between mb-4">
               <div className={cn("p-2 rounded-lg bg-surface-2/50 border border-card-border", kpi.color)}>
                  <kpi.icon className="w-4 h-4" />
               </div>
               <span className="text-[10px] font-black text-muted uppercase tracking-widest">KPI</span>
            </div>
            <h3 className="text-3xl font-black text-white tabular-nums">{kpi.value}</h3>
            <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-wider">{kpi.label}</p>
            <p className="text-[9px] text-muted mt-2 font-medium">{kpi.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Performance Graph Recap */}
        <div className="xl:col-span-2 space-y-8">
           <div className="glass p-8 relative overflow-hidden">
              <div className="flex items-center justify-between mb-12">
                 <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary/10 border border-primary/20 text-primary rounded-xl">
                       <BarChart3 className="w-6 h-6" />
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-white">Trailing Alpha Growth</h4>
                       <p className="text-muted text-sm">Monthly profit percentage relative to benchmark</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                       <div className="w-3 h-3 rounded-full bg-primary" />
                       <span className="text-[10px] text-muted font-bold uppercase tracking-widest">Portfolio</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="w-3 h-3 rounded-full bg-surface-2 border border-card-border" />
                       <span className="text-[10px] text-muted font-bold uppercase tracking-widest">SPY Index</span>
                    </div>
                 </div>
              </div>

              {/* Bar Chart Visualization */}
              <div className="h-64 flex items-end justify-between gap-3 px-4 relative">
                 <div className="absolute top-[50%] left-0 w-full h-[1px] bg-card-border border-dashed border-t-[1px] border-white/5 opacity-50" />
                 {MONTHLY_RECAP.map((m, i) => {
                    const height = (Math.abs(m.val) / 30) * 100;
                    return (
                      <div key={m.month} className="flex-1 flex flex-col items-center gap-4 group">
                         <div className="flex flex-col items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className={cn("text-[10px] font-black", m.pos ? "text-success" : "text-danger")}>
                               {m.pos ? '+' : ''}{m.val}%
                            </span>
                         </div>
                         <motion.div 
                           initial={{ height: 0 }}
                           animate={{ height: `${height}%` }}
                           transition={{ delay: i * 0.05, duration: 0.8 }}
                           className={cn(
                             "w-full rounded-t-sm transition-all duration-300",
                             m.pos ? "bg-primary shadow-[0_0_15px_rgba(59,130,246,0.2)]" : "bg-danger shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                           )}
                         />
                         <span className="text-[9px] font-black text-muted tracking-widest">{m.month}</span>
                      </div>
                    );
                 })}
              </div>

              <div className="mt-12 flex items-center justify-between p-6 bg-surface-2/30 rounded-2xl border border-card-border border-l-4 border-l-primary">
                 <div className="flex items-center gap-6">
                    <div className="text-center md:text-left">
                       <p className="text-[10px] text-muted font-bold uppercase mb-1">Total Trading Days</p>
                       <p className="text-xl font-black text-white">284</p>
                    </div>
                    <div className="w-px h-10 bg-card-border mx-2" />
                    <div className="text-center md:text-left">
                       <p className="text-[10px] text-muted font-bold uppercase mb-1">Standard Deviation</p>
                       <p className="text-xl font-black text-white">1.24%</p>
                    </div>
                    <div className="w-px h-10 bg-card-border mx-2" />
                    <div className="text-center md:text-left">
                       <p className="text-[10px] text-muted font-bold uppercase mb-1">Calmar Ratio</p>
                       <p className="text-xl font-black text-cta font-mono">1.82</p>
                    </div>
                 </div>
                 <button className="flex items-center gap-2 text-xs font-bold text-primary hover:underline group">
                    View Methodology Audit <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
           </div>
        </div>

        {/* Sidebar Analytics */}
        <div className="xl:col-span-1 space-y-8">
           <div className="glass p-8">
              <h4 className="text-lg font-bold text-white mb-8 flex items-center gap-2">
                 <History className="w-5 h-5 text-primary" />
                 Trade Grade Audit
              </h4>
              <div className="space-y-6">
                 {ALPHA_TRADE_HISTORY.map((t) => (
                   <div key={t.id} className="flex items-center justify-between group cursor-help">
                      <div className="flex items-center gap-3">
                         <div className={cn(
                           "w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg border-2",
                           t.rank === 'S' ? "bg-cta/10 border-cta/30 text-cta" : 
                           t.rank === 'A+' ? "bg-primary/10 border-primary/30 text-primary" : 
                           "bg-surface-2 border-card-border text-muted"
                         )}>
                            {t.rank}
                         </div>
                         <div>
                            <p className="text-sm font-black text-white">{t.symbol}</p>
                            <p className="text-[9px] text-muted font-bold uppercase tracking-wider">{t.type} • {t.duration}</p>
                         </div>
                      </div>
                      <span className={cn("text-xs font-black", t.exit.startsWith('+') ? "text-success" : "text-danger")}>
                         {t.exit}
                      </span>
                   </div>
                 ))}
              </div>
              <p className="text-[10px] text-muted mt-8 leading-relaxed p-4 bg-surface-2/20 rounded-xl border border-card-border text-center">
                 Ranking based on risk-to-reward ratio and execution quality vs benchmarks.
              </p>
           </div>

           <div className="glass p-8 bg-gradient-to-br from-primary/10 to-transparent border-primary/20 relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                 <FlaskConical className="w-24 h-24" />
              </div>
              <h4 className="text-lg font-extrabold text-white mb-4">AI Performance Guard</h4>
              <p className="text-sm text-slate-400 leading-relaxed mb-8">
                "Warning: Your correlation between BTC and NVDA has increased to 0.52. Your Alpha growth is being capped by systemic risk. Diversify within Finance or Comm sectors."
              </p>
              <button className="w-full py-4 bg-primary text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all">
                 Apply Optimization
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
