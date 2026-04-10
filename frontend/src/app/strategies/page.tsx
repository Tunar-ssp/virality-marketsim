'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Split, Play, Download, ArrowUpRight, ArrowDownRight, BarChart3 } from 'lucide-react';
import { DUMMY_STRATEGIES } from '@/lib/dummyData/strategies';
import { runSimulation } from '@/lib/simulators';
import { cn } from '@/lib/utils';

export default function StrategiesPage() {
  const [selected, setSelected] = useState<string[]>(['buy-hold', 'momentum']);
  const [showBacktest, setShowBacktest] = useState(false);
  const [backtestData, setBacktestData] = useState<Record<string, number[]>>({});

  const toggle = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  const handleBacktest = () => {
    const data: Record<string, number[]> = {};
    selected.forEach(id => {
      const strategy = DUMMY_STRATEGIES.find(s => s.id === id);
      if (!strategy) return;
      const modeMap: Record<string, 'random-walk' | 'mean-reversion' | 'momentum'> = {
        'buy-hold': 'random-walk',
        'dca': 'random-walk',
        'momentum': 'momentum',
        'mean-reversion': 'mean-reversion',
        'custom': 'random-walk',
      };
      const ticks = runSimulation({
        mode: modeMap[id] || 'random-walk',
        symbol: 'SIM',
        startPrice: 100,
        volatility: 0.015,
        drift: strategy.cagr / 100,
        interval: 100,
        duration: 200,
      });
      data[id] = ticks.map(t => t.price);
    });
    setBacktestData(data);
    setShowBacktest(true);
  };

  const chartPaths = useMemo(() => {
    if (!showBacktest || Object.keys(backtestData).length === 0) return {};
    const allPrices = Object.values(backtestData).flat();
    const min = Math.min(...allPrices) * 0.99;
    const max = Math.max(...allPrices) * 1.01;
    const width = 800;
    const height = 300;
    const paths: Record<string, string> = {};
    Object.entries(backtestData).forEach(([id, prices]) => {
      const points = prices.map((p, i) => {
        const x = (i / (prices.length - 1)) * width;
        const y = height - ((p - min) / (max - min)) * height;
        return `${x},${y}`;
      });
      paths[id] = `M ${points.join(' L ')}`;
    });
    return paths;
  }, [backtestData, showBacktest]);

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Strategy Comparison</h2>
          <p className="text-slate-400 mt-1">Compare backtesting results across different trading strategies.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-card-border rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button onClick={handleBacktest} disabled={selected.length < 2}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all disabled:opacity-50">
            <Play className="w-4 h-4" /> Run Backtest
          </button>
        </div>
      </div>

      {/* Strategy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {DUMMY_STRATEGIES.map((s) => (
          <motion.button
            key={s.id}
            whileTap={{ scale: 0.97 }}
            onClick={() => toggle(s.id)}
            className={cn(
              "glass p-4 text-left transition-all duration-200 cursor-pointer",
              selected.includes(s.id) ? "border-primary bg-primary/5 shadow-lg shadow-primary/10" : "hover:bg-white/5"
            )}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
              {selected.includes(s.id) && (
                <span className="text-[8px] font-bold text-primary uppercase">Selected</span>
              )}
            </div>
            <h4 className="font-bold text-sm text-white">{s.name}</h4>
            <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{s.description}</p>
            {s.cagr > 0 && (
              <div className="mt-3 pt-3 border-t border-white/5 flex justify-between">
                <span className="text-[10px] text-slate-500">CAGR</span>
                <span className="text-xs font-bold text-green-500">+{s.cagr}%</span>
              </div>
            )}
          </motion.button>
        ))}
      </div>

      {/* Backtest Chart */}
      {showBacktest && Object.keys(chartPaths).length > 0 && (
        <div className="glass p-6">
          <h3 className="font-bold text-lg text-white mb-6">Backtest Results — Performance Overlay</h3>
          <svg viewBox="0 0 800 300" className="w-full h-[300px]" preserveAspectRatio="none">
            {Object.entries(chartPaths).map(([id, path]) => {
              const strategy = DUMMY_STRATEGIES.find(s => s.id === id);
              return (
                <path key={id} d={path} fill="none" stroke={strategy?.color ?? '#fff'} strokeWidth="2" opacity="0.8" />
              );
            })}
          </svg>
          <div className="flex items-center gap-6 mt-4">
            {selected.map(id => {
              const s = DUMMY_STRATEGIES.find(st => st.id === id);
              if (!s) return null;
              return (
                <div key={id} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-0.5 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-slate-400">{s.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Metrics Comparison Table */}
      <div className="glass p-6">
        <h3 className="font-bold text-lg text-white mb-6">Key Metrics Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="pb-4 text-left">Metric</th>
                {selected.map(id => {
                  const s = DUMMY_STRATEGIES.find(st => st.id === id);
                  return <th key={id} className="pb-4 text-center">{s?.name}</th>;
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { label: 'CAGR', key: 'cagr', suffix: '%', positive: true },
                { label: 'Max Drawdown', key: 'maxDrawdown', suffix: '%', positive: false },
                { label: 'Sharpe Ratio', key: 'sharpe', suffix: '', positive: true },
                { label: 'Sortino Ratio', key: 'sortino', suffix: '', positive: true },
                { label: 'Calmar Ratio', key: 'calmar', suffix: '', positive: true },
                { label: 'Win Rate', key: 'winRate', suffix: '%', positive: true },
                { label: 'Total Trades', key: 'totalTrades', suffix: '', positive: false },
              ].map(metric => (
                <tr key={metric.key} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 text-slate-400 font-medium">{metric.label}</td>
                  {selected.map(id => {
                    const s = DUMMY_STRATEGIES.find(st => st.id === id);
                    const val = (s as any)?.[metric.key] ?? 0;
                    const bestVal = metric.positive
                      ? Math.max(...selected.map(sid => (DUMMY_STRATEGIES.find(st => st.id === sid) as any)?.[metric.key] ?? 0))
                      : Math.min(...selected.map(sid => (DUMMY_STRATEGIES.find(st => st.id === sid) as any)?.[metric.key] ?? 0));
                    const isBest = val === bestVal && selected.length > 1;
                    return (
                      <td key={id} className={cn("py-4 text-center font-mono font-bold", isBest ? "text-primary" : "text-white")}>
                        {val}{metric.suffix}
                        {isBest && <span className="ml-1 text-[8px] text-primary">★</span>}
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
