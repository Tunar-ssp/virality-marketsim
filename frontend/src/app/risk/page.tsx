'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Play, AlertTriangle, TrendingDown, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function RiskPage() {
  const [confidence, setConfidence] = useState<95 | 99>(95);
  const [monteCarloPaths, setMonteCarloPaths] = useState(1000);
  const [isRunning, setIsRunning] = useState(false);
  const [mcResults, setMcResults] = useState<number[]>([]);

  const handleRunMonteCarlo = () => {
    setIsRunning(true);
    const results: number[] = [];
    const startValue = 100000;
    for (let i = 0; i < monteCarloPaths; i++) {
      let value = startValue;
      for (let d = 0; d < 252; d++) {
        const dailyReturn = 0.0003 + 0.015 * (Math.random() * 2 - 1);
        value *= (1 + dailyReturn);
      }
      results.push(value);
    }
    results.sort((a, b) => a - b);
    setMcResults(results);
    setTimeout(() => setIsRunning(false), 300);
  };

  const mcStats = useMemo(() => {
    if (mcResults.length === 0) return null;
    const p5 = mcResults[Math.floor(mcResults.length * 0.05)];
    const p25 = mcResults[Math.floor(mcResults.length * 0.25)];
    const median = mcResults[Math.floor(mcResults.length * 0.5)];
    const p75 = mcResults[Math.floor(mcResults.length * 0.75)];
    const p95 = mcResults[Math.floor(mcResults.length * 0.95)];
    const min = mcResults[0];
    const max = mcResults[mcResults.length - 1];
    return { p5, p25, median, p75, p95, min, max };
  }, [mcResults]);

  const CORRELATIONS = [
    ['', 'AAPL', 'BTC', 'MSFT', 'ETH', 'GOLD'],
    ['AAPL', '1.00', '0.32', '0.85', '0.28', '-0.15'],
    ['BTC', '0.32', '1.00', '0.28', '0.89', '0.12'],
    ['MSFT', '0.85', '0.28', '1.00', '0.24', '-0.18'],
    ['ETH', '0.28', '0.89', '0.24', '1.00', '0.08'],
    ['GOLD', '-0.15', '0.12', '-0.18', '0.08', '1.00'],
  ];

  const var95 = 4231.50;
  const var99 = 6842.20;
  const currentVar = confidence === 95 ? var95 : var99;

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h2 className="text-3xl font-bold text-white">Risk Analysis</h2>
        <p className="text-slate-400 mt-1">Analyze portfolio risk with VaR, Monte Carlo simulation, and correlation analysis.</p>
      </div>

      {/* Risk Score + VaR */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6">
          <div className="flex items-center gap-2 mb-4">
            <ShieldAlert className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-white">Risk Score</h3>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#1e293b" strokeWidth="8" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#F59E0B" strokeWidth="8"
                  strokeDasharray={`${6.5 * 26.4} ${264 - 6.5 * 26.4}`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">6.5</p>
                  <p className="text-[9px] text-slate-500 uppercase">/ 10</p>
                </div>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-400 text-center mt-4">Moderate risk — diversification recommended</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-white">Value at Risk</h3>
            </div>
            <div className="flex gap-1 p-0.5 bg-white/5 rounded-lg">
              <button onClick={() => setConfidence(95)} className={cn("px-3 py-1 text-[10px] font-bold rounded-md transition-colors", confidence === 95 ? "bg-primary text-white" : "text-slate-500")}>95%</button>
              <button onClick={() => setConfidence(99)} className={cn("px-3 py-1 text-[10px] font-bold rounded-md transition-colors", confidence === 99 ? "bg-primary text-white" : "text-slate-500")}>99%</button>
            </div>
          </div>
          <p className="text-3xl font-bold text-red-500 mt-4">-${currentVar.toLocaleString()}</p>
          <p className="text-xs text-slate-400 mt-2">Maximum expected daily loss at {confidence}% confidence</p>
          <div className="mt-4 p-3 bg-red-500/5 border border-red-500/10 rounded-lg">
            <p className="text-[10px] text-red-400">⚠ Portfolio exceeds moderate risk threshold by 12%</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-white">Max Drawdown</h3>
          </div>
          <p className="text-3xl font-bold text-red-500 mt-4">-18.2%</p>
          <p className="text-xs text-slate-400 mt-2">Peak-to-trough decline over simulation period</p>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Recovery Time</span>
              <span className="text-white font-bold">42 days</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Drawdown Date</span>
              <span className="text-white font-bold">Feb 14, 2024</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Monte Carlo */}
      <div className="glass p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-bold text-lg text-white">Monte Carlo Simulation</h3>
            <p className="text-xs text-slate-400 mt-1">Project {monteCarloPaths.toLocaleString()} possible portfolio outcomes over 1 year</p>
          </div>
          <div className="flex items-center gap-4">
            <select value={monteCarloPaths} onChange={e => setMonteCarloPaths(+e.target.value)}
              className="bg-slate-900 border border-card-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50">
              <option value={100}>100 paths</option>
              <option value={1000}>1,000 paths</option>
              <option value={5000}>5,000 paths</option>
              <option value={10000}>10,000 paths</option>
            </select>
            <button onClick={handleRunMonteCarlo} disabled={isRunning}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all disabled:opacity-50">
              <Play className="w-4 h-4" />
              {isRunning ? 'Running...' : 'Run Simulation'}
            </button>
          </div>
        </div>

        {mcStats ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <MCStatCard label="5th Percentile (Worst)" value={`$${mcStats.p5.toFixed(0)}`} color="text-red-500" />
              <MCStatCard label="25th Percentile" value={`$${mcStats.p25.toFixed(0)}`} color="text-orange-400" />
              <MCStatCard label="Median (50th)" value={`$${mcStats.median.toFixed(0)}`} color="text-white" />
              <MCStatCard label="75th Percentile" value={`$${mcStats.p75.toFixed(0)}`} color="text-green-400" />
              <MCStatCard label="95th Percentile (Best)" value={`$${mcStats.p95.toFixed(0)}`} color="text-green-500" />
            </div>
            {/* Histogram */}
            <div className="h-48 flex items-end gap-[2px]">
              {(() => {
                const buckets = 50;
                const min = mcStats.min;
                const max = mcStats.max;
                const range = max - min;
                const counts = new Array(buckets).fill(0);
                mcResults.forEach(v => {
                  const idx = Math.min(Math.floor(((v - min) / range) * buckets), buckets - 1);
                  counts[idx]++;
                });
                const maxCount = Math.max(...counts);
                return counts.map((c, i) => (
                  <div key={i} className="flex-1 bg-primary/60 hover:bg-primary transition-colors rounded-t-sm cursor-pointer"
                    style={{ height: `${(c / maxCount) * 100}%` }}
                    title={`$${(min + (i / buckets) * range).toFixed(0)} - $${(min + ((i + 1) / buckets) * range).toFixed(0)}: ${c} paths`} />
                ));
              })()}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-48 border-2 border-dashed border-white/5 rounded-xl">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-slate-700 mx-auto mb-3" />
              <p className="text-slate-500 text-sm">Click <span className="text-primary font-bold">Run Simulation</span> to generate outcomes</p>
            </div>
          </div>
        )}
      </div>

      {/* Correlation Matrix */}
      <div className="glass p-6">
        <h3 className="font-bold text-lg text-white mb-6">Correlation Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                {CORRELATIONS[0].map((h, i) => (
                  <th key={i} className="p-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CORRELATIONS.slice(1).map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => {
                    const val = parseFloat(cell);
                    const isHeader = ci === 0;
                    let bg = '';
                    if (!isHeader && !isNaN(val)) {
                      if (val === 1) bg = 'bg-primary/20';
                      else if (val > 0.5) bg = 'bg-green-500/20';
                      else if (val > 0) bg = 'bg-green-500/10';
                      else if (val < -0.1) bg = 'bg-red-500/10';
                      else bg = 'bg-white/5';
                    }
                    return (
                      <td key={ci} className={cn(
                        "p-3 text-center font-mono text-xs transition-colors",
                        isHeader ? "font-bold text-slate-500 uppercase tracking-wider" : bg,
                        !isHeader && val === 1 ? "text-primary font-bold" : "",
                        !isHeader && val > 0.5 ? "text-green-400" : "",
                        !isHeader && val < 0 ? "text-red-400" : "",
                        !isHeader && val >= 0 && val <= 0.5 ? "text-slate-300" : ""
                      )}>
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MCStatCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-white/5 rounded-lg p-3 border border-white/5">
      <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">{label}</p>
      <p className={cn("text-lg font-bold mt-1", color)}>{value}</p>
    </div>
  );
}
