'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GitCompareArrows, 
  Play, 
  RotateCcw, 
  Download, 
  Layers, 
  Zap, 
  ShieldCheck, 
  BarChart3, 
  ChevronRight,
  Target,
  FlaskConical,
  Activity
} from 'lucide-react';
import { DUMMY_STRATEGIES } from '@/lib/dummyData/strategies';
import { runSimulation } from '@/lib/simulators';
import { cn } from '@/lib/utils';

export default function StrategiesPage() {
  const [selected, setSelected] = useState<string[]>(['buy-hold', 'momentum']);
  const [isBacktesting, setIsBacktesting] = useState(false);
  const [backtestData, setBacktestData] = useState<Record<string, number[]>>({});

  const toggle = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  const handleBacktest = () => {
    setIsBacktesting(true);
    setBacktestData({});
    
    setTimeout(() => {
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
          interval: 50,
          duration: 100,
        });
        data[id] = ticks.map(t => t.price);
      });
      setBacktestData(data);
      setIsBacktesting(false);
    }, 1500);
  };

  const chartPaths = useMemo(() => {
    if (Object.keys(backtestData).length === 0) return {};
    const allPrices = Object.values(backtestData).flat();
    const min = Math.min(...allPrices) * 0.98;
    const max = Math.max(...allPrices) * 1.02;
    const width = 1000;
    const height = 400;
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
  }, [backtestData]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Strategy Lab
            <FlaskConical className="w-8 h-8 text-primary" />
          </h2>
          <p className="text-muted mt-2 text-lg">Compare historical performance across diverse algorithmic models.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleBacktest}
            disabled={selected.length < 1 || isBacktesting}
            className={cn(
              "flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-extrabold text-lg shadow-xl shadow-primary/25 transition-all",
              (selected.length < 1 || isBacktesting) ? "opacity-50 cursor-not-allowed" : "hover:shadow-primary/40 hover:scale-[1.02] active:scale-95"
            )}
          >
            {isBacktesting ? <Activity className="w-6 h-6 animate-pulse" /> : <Play className="w-6 h-6 fill-current" />}
            {isBacktesting ? 'Computing Alpha...' : 'Compute Comparison'}
          </button>
        </div>
      </div>

      {/* Strategy Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {DUMMY_STRATEGIES.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => toggle(s.id)}
            className={cn(
              "glass p-6 glass-hover group border-2 transition-all cursor-pointer relative",
              selected.includes(s.id) ? "border-primary/50 bg-primary/5 shadow-2xl shadow-primary/10" : "border-transparent"
            )}
          >
            {selected.includes(s.id) && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30 z-10">
                <Target className="w-3.5 h-3.5 text-white" />
              </div>
            )}
            <div className="w-3 h-3 rounded-full mb-4" style={{ backgroundColor: s.color }} />
            <h4 className="font-extrabold text-white mb-2 leading-tight">{s.name}</h4>
            <p className="text-[10px] text-muted font-medium mb-4 line-clamp-2">{s.description}</p>
            <div className="pt-4 border-t border-card-border flex justify-between items-center">
              <span className="text-[10px] text-muted font-black uppercase">Alpha Index</span>
              <span className="text-xs font-black text-success">+{s.cagr}%</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Main Comparison Chart */}
        <div className="xl:col-span-3">
          <div className="glass p-8 min-h-[500px] flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Performance Comparison Matrix
              </h4>
              <div className="flex items-center gap-4">
                {selected.map(id => {
                  const s = DUMMY_STRATEGIES.find(st => st.id === id);
                  return (
                    <div key={id} className="flex items-center gap-1.5 p-1 px-2.5 rounded-full bg-surface-2 border border-card-border">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s?.color }} />
                      <span className="text-[10px] font-black text-white">{s?.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 bg-surface-2/20 border border-card-border rounded-2xl relative overflow-hidden">
              <AnimatePresence>
                {isBacktesting && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-surface/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
                    <p className="text-xs font-bold text-primary uppercase tracking-[0.2em] animate-pulse">Running Monte Carlo Path Analysis...</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <svg viewBox="0 0 1000 400" className="w-full h-full p-4" preserveAspectRatio="none">
                {/* Horizontal Grid lines */}
                {[...Array(5)].map((_, i) => (
                  <line 
                    key={i} 
                    x1="0" y1={i * 100} x2="1000" y2={i * 100} 
                    stroke="rgba(148, 163, 184, 0.05)" strokeWidth="1" 
                  />
                ))}
                
                {Object.entries(chartPaths).map(([id, path]) => {
                  const strategy = DUMMY_STRATEGIES.find(s => s.id === id);
                  return (
                    <motion.path 
                      key={id}
                      d={path}
                      fill="none"
                      stroke={strategy?.color ?? '#fff'}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      className="drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]"
                    />
                  );
                })}
              </svg>

              {Object.keys(chartPaths).length === 0 && !isBacktesting && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-muted">
                  <GitCompareArrows className="w-16 h-16 mb-4 opacity-10" />
                  <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-20">Select & Compute to Compare</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Comparison Metrics */}
        <div className="xl:col-span-1 glass p-8">
          <h4 className="text-lg font-bold text-white mb-8 border-b border-card-border pb-4">Backtest Metrics</h4>
          <div className="space-y-8">
            {selected.map(id => {
              const s = DUMMY_STRATEGIES.find(st => st.id === id);
              if (!s) return null;
              return (
                <div key={id} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-4 rounded-sm" style={{ backgroundColor: s.color }} />
                       <span className="text-sm font-black text-white">{s.name}</span>
                    </div>
                    <span className="text-xs font-bold text-success flex items-center gap-1">
                       <Zap className="w-3 h-3 fill-current" />
                       ALPHA
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-surface-2/40 border border-card-border rounded-xl">
                       <p className="text-[9px] text-muted font-bold uppercase tracking-wider">CAGR</p>
                       <p className="text-lg font-black text-white">+{s.cagr}%</p>
                    </div>
                    <div className="p-3 bg-surface-2/40 border border-card-border rounded-xl">
                       <p className="text-[9px] text-muted font-bold uppercase tracking-wider">Sharpe</p>
                       <p className="text-lg font-black text-primary">{s.sharpe}</p>
                    </div>
                    <div className="p-3 bg-surface-2/40 border border-card-border rounded-xl">
                       <p className="text-[9px] text-muted font-bold uppercase tracking-wider">Drawdown</p>
                       <p className="text-lg font-black text-danger">-{s.maxDrawdown}%</p>
                    </div>
                    <div className="p-3 bg-surface-2/40 border border-card-border rounded-xl">
                       <p className="text-[9px] text-muted font-bold uppercase tracking-wider">Win Rate</p>
                       <p className="text-lg font-black text-success">{s.winRate}%</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
