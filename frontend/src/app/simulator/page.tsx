'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Settings2, Zap, TrendingUp, Activity, BarChart3 } from 'lucide-react';
import { runSimulation, SimulationConfig, SimulationTick } from '@/lib/simulators';
import { cn } from '@/lib/utils';

const MODES = [
  { id: 'random-walk', label: 'Random Walk', icon: Activity, desc: 'Pure Brownian motion simulation' },
  { id: 'mean-reversion', label: 'Mean Reversion', icon: RotateCcw, desc: 'Price reverts to historical mean' },
  { id: 'momentum', label: 'Momentum', icon: TrendingUp, desc: 'Trend-following dynamics' },
  { id: 'trend-following', label: 'Trend Following', icon: Zap, desc: 'Strong directional bias' },
] as const;

export default function SimulatorPage() {
  const [mode, setMode] = useState<SimulationConfig['mode']>('random-walk');
  const [volatility, setVolatility] = useState(0.02);
  const [drift, setDrift] = useState(0.05);
  const [startPrice, setStartPrice] = useState(100);
  const [duration, setDuration] = useState(200);
  const [isRunning, setIsRunning] = useState(false);
  const [ticks, setTicks] = useState<SimulationTick[]>([]);

  const handleRun = () => {
    setIsRunning(true);
    const result = runSimulation({
      mode,
      symbol: 'SIM',
      startPrice,
      volatility,
      drift,
      interval: 100,
      duration,
    });
    setTicks(result);
    setTimeout(() => setIsRunning(false), 500);
  };

  const handleReset = () => {
    setTicks([]);
    setIsRunning(false);
  };

  const stats = useMemo(() => {
    if (ticks.length < 2) return null;
    const prices = ticks.map(t => t.price);
    const first = prices[0];
    const last = prices[prices.length - 1];
    const high = Math.max(...prices);
    const low = Math.min(...prices);
    const returns = prices.slice(1).map((p, i) => (p - prices[i]) / prices[i]);
    const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
    const stdDev = Math.sqrt(returns.reduce((a, r) => a + (r - avgReturn) ** 2, 0) / returns.length);
    const sharpe = stdDev > 0 ? (avgReturn / stdDev) * Math.sqrt(252) : 0;
    return {
      change: ((last - first) / first * 100).toFixed(2),
      high: high.toFixed(2),
      low: low.toFixed(2),
      last: last.toFixed(2),
      sharpe: sharpe.toFixed(2),
      volatility: (stdDev * Math.sqrt(252) * 100).toFixed(1),
    };
  }, [ticks]);

  // Create SVG chart
  const chartPath = useMemo(() => {
    if (ticks.length < 2) return '';
    const prices = ticks.map(t => t.price);
    const min = Math.min(...prices) * 0.995;
    const max = Math.max(...prices) * 1.005;
    const width = 800;
    const height = 300;
    const points = prices.map((p, i) => {
      const x = (i / (prices.length - 1)) * width;
      const y = height - ((p - min) / (max - min)) * height;
      return `${x},${y}`;
    });
    return `M ${points.join(' L ')}`;
  }, [ticks]);

  const chartAreaPath = useMemo(() => {
    if (!chartPath) return '';
    return `${chartPath} L 800,300 L 0,300 Z`;
  }, [chartPath]);

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h2 className="text-3xl font-bold text-white">Market Simulator</h2>
        <p className="text-slate-400 mt-1">Run custom simulations with different market models and parameters.</p>
      </div>

      {/* Mode Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {MODES.map((m) => (
          <motion.button
            key={m.id}
            whileTap={{ scale: 0.97 }}
            onClick={() => setMode(m.id)}
            className={cn(
              "glass p-4 text-left transition-all duration-200 cursor-pointer",
              mode === m.id 
                ? "border-primary bg-primary/5 shadow-lg shadow-primary/10" 
                : "hover:bg-white/5"
            )}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={cn(
                "p-2 rounded-lg",
                mode === m.id ? "bg-primary/20" : "bg-white/5"
              )}>
                <m.icon className={cn("w-5 h-5", mode === m.id ? "text-primary" : "text-slate-400")} />
              </div>
              <span className={cn("font-bold text-sm", mode === m.id ? "text-primary" : "text-white")}>{m.label}</span>
            </div>
            <p className="text-xs text-slate-500">{m.desc}</p>
          </motion.button>
        ))}
      </div>

      {/* Controls + Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="glass p-6 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <Settings2 className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-white">Parameters</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Start Price ($)</label>
              <input type="number" value={startPrice} onChange={e => setStartPrice(+e.target.value)}
                className="mt-1 w-full bg-slate-900 border border-card-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Volatility</label>
              <input type="range" min="0.001" max="0.1" step="0.001" value={volatility} onChange={e => setVolatility(+e.target.value)}
                className="mt-1 w-full accent-primary" />
              <span className="text-xs text-slate-500">{(volatility * 100).toFixed(1)}%</span>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Drift (Annual)</label>
              <input type="range" min="-0.2" max="0.3" step="0.01" value={drift} onChange={e => setDrift(+e.target.value)}
                className="mt-1 w-full accent-primary" />
              <span className="text-xs text-slate-500">{(drift * 100).toFixed(0)}%</span>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Duration (Ticks)</label>
              <input type="number" value={duration} onChange={e => setDuration(+e.target.value)}
                className="mt-1 w-full bg-slate-900 border border-card-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <button onClick={handleRun} disabled={isRunning}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-primary text-white rounded-lg font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all disabled:opacity-50">
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isRunning ? 'Running...' : 'Run Simulation'}
            </button>
            <button onClick={handleReset}
              className="p-2.5 bg-white/5 border border-card-border rounded-lg hover:bg-white/10 transition-colors">
              <RotateCcw className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        <div className="xl:col-span-3 glass p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-white text-lg">Price Chart — {MODES.find(m => m.id === mode)?.label}</h3>
            {stats && (
              <div className={cn(
                "px-3 py-1 rounded-full text-xs font-bold",
                parseFloat(stats.change) >= 0 ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
              )}>
                {parseFloat(stats.change) >= 0 ? '+' : ''}{stats.change}%
              </div>
            )}
          </div>
          
          {ticks.length < 2 ? (
            <div className="flex items-center justify-center h-[300px] border-2 border-dashed border-white/5 rounded-xl">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-slate-700 mx-auto mb-3" />
                <p className="text-slate-500 text-sm">Configure parameters and click <span className="text-primary font-bold">Run Simulation</span></p>
              </div>
            </div>
          ) : (
            <svg viewBox="0 0 800 300" className="w-full h-[300px]" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={parseFloat(stats?.change ?? '0') >= 0 ? '#10B981' : '#EF4444'} stopOpacity="0.3" />
                  <stop offset="100%" stopColor={parseFloat(stats?.change ?? '0') >= 0 ? '#10B981' : '#EF4444'} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={chartAreaPath} fill="url(#chartGrad)" />
              <path d={chartPath} fill="none" stroke={parseFloat(stats?.change ?? '0') >= 0 ? '#10B981' : '#EF4444'} strokeWidth="2" />
            </svg>
          )}

          {stats && (
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-6 pt-6 border-t border-white/5">
              <MiniStat label="Last Price" value={`$${stats.last}`} />
              <MiniStat label="High" value={`$${stats.high}`} />
              <MiniStat label="Low" value={`$${stats.low}`} />
              <MiniStat label="Change" value={`${stats.change}%`} positive={parseFloat(stats.change) >= 0} />
              <MiniStat label="Sharpe" value={stats.sharpe} />
              <MiniStat label="Ann. Vol" value={`${stats.volatility}%`} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value, positive }: { label: string; value: string; positive?: boolean }) {
  return (
    <div>
      <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">{label}</p>
      <p className={cn("text-sm font-bold mt-0.5", 
        positive === true ? 'text-green-500' : positive === false ? 'text-red-500' : 'text-white'
      )}>{value}</p>
    </div>
  );
}
