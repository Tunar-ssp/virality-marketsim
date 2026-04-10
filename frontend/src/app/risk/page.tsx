'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Activity, 
  Zap, 
  AlertTriangle, 
  Target, 
  ArrowUpRight, 
  ArrowDownRight, 
  Settings2,
  Info,
  Maximize2
} from 'lucide-react';
import { cn } from '@/lib/utils';

const RISK_METRICS = [
  { label: 'Value at Risk (VaR)', value: '$4,230', desc: '95% Confidence / 1 Day', status: 'Optimal', color: 'text-success' },
  { label: 'Max Drawdown', value: '18.4%', desc: 'Peak to Trough (YTD)', status: 'Moderate', color: 'text-primary' },
  { label: 'Sharpe Ratio', value: '2.14', desc: 'Risk-Adjusted Return', status: 'Excellent', color: 'text-success' },
  { label: 'Beta (vs SPY)', value: '1.24', desc: 'Systematic Market Risk', status: 'High', color: 'text-cta' },
];

const CORRELATION_DATA = [
  { a: 'BTC', b: 'ETH', corr: 0.84 },
  { a: 'BTC', b: 'AAPL', corr: 0.12 },
  { a: 'BTC', b: 'GOLD', corr: -0.15 },
  { a: 'ETH', b: 'AAPL', corr: 0.08 },
  { a: 'AAPL', b: 'NVDA', corr: 0.65 },
];

export default function RiskLabPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Risk Analysis Lab
            <span className="px-2 py-0.5 rounded-md bg-cta/10 border border-cta/20 text-[10px] text-cta uppercase font-bold tracking-widest">Stress Testing</span>
          </h2>
          <p className="text-muted mt-2 text-lg">Computational models to predict and mitigate portfolio catastrophic failure.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-danger/10 border border-danger/20 text-danger rounded-xl font-bold hover:bg-danger/20 transition-all">
            <AlertTriangle className="w-4 h-4" />
            Trigger Stress Test
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {RISK_METRICS.map((metric, i) => (
          <motion.div 
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 glass-hover group"
          >
            <div className="flex justify-between items-start mb-4">
              <p className="text-xs font-bold text-muted uppercase tracking-wider">{metric.label}</p>
              <span className={cn("text-[9px] font-black uppercase px-2 py-0.5 rounded-md bg-surface-2 border border-card-border", metric.color)}>
                {metric.status}
              </span>
            </div>
            <h3 className="text-4xl font-black text-white">{metric.value}</h3>
            <p className="text-[11px] text-muted mt-2 font-medium">{metric.desc}</p>
            <div className="mt-6 h-1 w-full bg-surface-2 rounded-full overflow-hidden">
               <div className={cn("h-full bg-current", metric.color)} style={{ width: '70%', opacity: 0.3 }} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Monte Carlo Visualizer */}
        <div className="xl:col-span-2 space-y-8">
          <div className="glass p-8 relative overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Monte Carlo Simulation</h4>
                  <p className="text-muted text-sm font-medium">10,000 randomized price paths for current holdings</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 bg-surface-2 border border-card-border rounded-lg text-muted hover:text-white transition-colors">
                  <Settings2 className="w-4 h-4" />
                </button>
                <button className="p-2 bg-surface-2 border border-card-border rounded-lg text-muted hover:text-white transition-colors">
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Simulation Canvas Placeholder */}
            <div className="h-80 w-full bg-surface-2/20 border border-card-border rounded-2xl relative overflow-hidden px-4">
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                 {/* Background Grid */}
                 <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, #3B82F6 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
              </div>
              <div className="h-full w-full flex items-end">
                {[...Array(60)].map((_, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${20 + Math.random() * 60}%` }}
                    transition={{ delay: i * 0.02, duration: 1 }}
                    className="flex-1 min-w-[2px] mx-[1px] bg-gradient-to-t from-primary/40 to-primary/10 rounded-t-sm"
                  />
                ))}
              </div>
              
              {/* Target Line */}
              <div className="absolute top-[30%] left-0 w-full h-px bg-success/40 border-t border-dashed border-success/40 flex items-center justify-end px-4">
                 <span className="text-[10px] font-black text-success -translate-y-3">UPSIDE TARGET</span>
              </div>
              <div className="absolute bottom-[20%] left-0 w-full h-px bg-danger/40 border-t border-dashed border-danger/40 flex items-center justify-end px-4">
                 <span className="text-[10px] font-black text-danger -translate-y-3">CRITICAL LOSS</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-8">
              <div className="p-4 rounded-xl bg-surface-2/30 border border-card-border">
                <p className="text-[10px] text-muted font-bold uppercase tracking-widest mb-1">Success Prob.</p>
                <p className="text-2xl font-black text-success">84.2%</p>
                <p className="text-[10px] text-muted mt-1 leading-none">To reach target</p>
              </div>
              <div className="p-4 rounded-xl bg-surface-2/30 border border-card-border">
                <p className="text-[10px] text-muted font-bold uppercase tracking-widest mb-1">Tail Risk</p>
                <p className="text-2xl font-black text-danger">4.1%</p>
                <p className="text-[10px] text-muted mt-1 leading-none">Of ruin (drawdown &gt; 25%)</p>
              </div>
              <div className="p-4 rounded-xl bg-surface-2/30 border border-card-border">
                <p className="text-[10px] text-muted font-bold uppercase tracking-widest mb-1">Mean Return</p>
                <p className="text-2xl font-black text-white">+12.4%</p>
                <p className="text-[10px] text-muted mt-1 leading-none">Estimated annual</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          {/* Correlation Matrix */}
          <div className="glass p-8">
             <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                Asset Correlation
             </h4>
             <div className="space-y-4">
                {CORRELATION_DATA.map((c, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-surface-2/20 border border-card-border">
                    <div className="flex items-center gap-2">
                       <span className="text-xs font-bold text-white">{c.a}</span>
                       <div className="w-2 h-px bg-muted" />
                       <span className="text-xs font-bold text-white">{c.b}</span>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-24 h-1.5 bg-surface-2 rounded-full overflow-hidden">
                          <div className={cn(
                            "h-full rounded-full",
                            c.corr > 0.5 ? "bg-primary" : c.corr < 0 ? "bg-danger" : "bg-muted"
                          )} style={{ width: `${Math.abs(c.corr) * 100}%` }} />
                       </div>
                       <span className={cn("text-xs font-black tabular-nums min-w-[32px] text-right",
                         c.corr > 0.5 ? "text-primary" : c.corr < 0 ? "text-danger" : "text-slate-400"
                       )}>{c.corr.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
             </div>
             <p className="text-[10px] text-muted mt-6 leading-relaxed bg-surface-2/30 p-3 rounded-lg border border-card-border">
               <Info className="w-3 h-3 inline mr-1 text-primary" />
               High correlation (BTC/ETH @ 0.84) indicates poor diversification. A crash in one will likely impact the other.
             </p>
          </div>

          {/* Stress Scenarios */}
          <div className="glass p-8 bg-gradient-to-br from-danger/5 to-transparent border-danger/10">
             <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-danger" />
                Black Swan Scenarios
             </h4>
             <div className="space-y-4">
               {[
                 { label: '2008 Financial Crisis', impact: '-34.2%' },
                 { label: 'Covid-19 Flash Crash', impact: '-18.4%' },
                 { label: 'DotCom Bubble Burst', impact: '-22.1%' },
               ].map((s, i) => (
                 <div key={i} className="flex items-center justify-between group cursor-help">
                    <span className="text-xs font-bold text-slate-400 group-hover:text-white transition-colors">{s.label}</span>
                    <span className="text-xs font-black text-danger">{s.impact}</span>
                 </div>
               ))}
             </div>
             <button className="w-full mt-8 py-3 bg-surface-2 text-xs font-bold text-white rounded-xl hover:bg-surface-2/80 transition-all border border-card-border">
               Run Full Portfolio Stress Audit
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
