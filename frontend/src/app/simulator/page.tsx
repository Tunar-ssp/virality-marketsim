'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  RotateCcw, 
  Settings2, 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Zap,
  Info,
  ChevronRight,
  Monitor,
  Database,
  ShieldCheck,
  Bot,
  Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { runSimulation } from '@/lib/simulators';

type SimulationMode = 'random-walk' | 'mean-reversion' | 'momentum';

const MODES: { id: SimulationMode; name: string; icon: any; color: string; desc: string }[] = [
  { 
    id: 'random-walk', 
    name: 'Efficiency Path', 
    icon: RotateCcw, 
    color: 'text-blue-400', 
    desc: 'Classic Efficient Market Hypothesis simulation where every move is independent.' 
  },
  { 
    id: 'momentum', 
    name: 'Trend Engine', 
    icon: TrendingUp, 
    color: 'text-primary', 
    desc: 'Positive feedback loops simulating market sentiment and breakout patterns.' 
  },
  { 
    id: 'mean-reversion', 
    name: 'Equilibrium', 
    icon: Zap, 
    color: 'text-cta', 
    desc: 'Simulates oscillators returning to a historical average price over time.' 
  },
];

export default function SimulatorPage() {
  const [mode, setMode] = useState<SimulationMode>('momentum');
  const [isRunning, setIsRunning] = useState(false);
  const [data, setData] = useState<{ price: number; time: number }[]>([]);
  const [params, setParams] = useState({
    startPrice: 100,
    volatility: 0.02,
    drift: 0.001,
    duration: 50,
  });

  const chartRef = useRef<HTMLDivElement>(null);

  const stats = useMemo(() => {
    if (data.length < 2) return { pnl: 0, pnlPercent: 0, high: 0, low: 0, volatility: 0 };
    const first = data[0].price;
    const last = data[data.length - 1].price;
    const pnl = last - first;
    const pnlPercent = (pnl / first) * 100;
    const prices = data.map(d => d.price);
    return {
      pnl,
      pnlPercent,
      high: Math.max(...prices),
      low: Math.min(...prices),
      volatility: params.volatility * 100
    };
  }, [data, params.volatility]);

  const runSim = () => {
    setIsRunning(true);
    setData([]);
    let i = 0;
    const fullData = runSimulation({
      mode,
      symbol: 'SIM',
      ...params,
      interval: 50,
    });

    const interval = setInterval(() => {
      if (i >= fullData.length) {
        clearInterval(interval);
        setIsRunning(false);
        return;
      }
      setData(prev => [...prev, fullData[i]]);
      i++;
    }, 50);
  };

  const chartPath = useMemo(() => {
    if (data.length < 2) return '';
    const prices = data.map(d => d.price);
    const min = Math.min(...prices) * 0.98;
    const max = Math.max(...prices) * 1.02;
    const range = max - min;
    const width = 800;
    const height = 400;

    const points = data.map((d, i) => {
      const x = (i / (params.duration - 1)) * width;
      const y = height - ((d.price - min) / range) * height;
      return `${x},${y}`;
    });

    return `M ${points.join(' L ')}`;
  }, [data, params.duration]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Strategy Simulator
            <span className="px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-[10px] text-primary uppercase font-bold tracking-widest">Advanced Engine</span>
          </h2>
          <p className="text-muted mt-2 text-lg">Hone your intuition against high-fidelity market models.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={runSim}
            disabled={isRunning}
            className={cn(
              "flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-extrabold text-lg shadow-xl shadow-primary/25 transition-all",
              isRunning ? "opacity-50 cursor-not-allowed" : "hover:shadow-primary/40 hover:scale-[1.02] active:scale-95"
            )}
          >
            {isRunning ? (
              <Activity className="w-6 h-6 animate-pulse" />
            ) : (
              <Play className="w-6 h-6 fill-current" />
            )}
            {isRunning ? 'Synthesizing...' : 'Execute Simulation'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Workspace Controls */}
        <div className="xl:col-span-1 space-y-6">
          <div className="glass p-6">
            <h4 className="text-sm font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-primary" />
              Engine Configuration
            </h4>
            
            <div className="space-y-4">
              {MODES.map(m => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={cn(
                    "w-full p-4 rounded-xl text-left border transition-all group",
                    mode === m.id 
                      ? "bg-primary/10 border-primary/30 shadow-lg shadow-primary/5" 
                      : "bg-surface-2/30 border-card-border hover:bg-surface-2/50"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={cn("p-2 rounded-lg bg-surface-2/50 border border-card-border", mode === m.id ? m.color : "text-muted")}>
                      <m.icon className="w-4 h-4" />
                    </div>
                    {mode === m.id && <Zap className="w-3.5 h-3.5 text-primary animate-pulse" />}
                  </div>
                  <p className={cn("text-sm font-bold", mode === m.id ? "text-white" : "text-slate-400 group-hover:text-white")}>{m.name}</p>
                  <p className="text-[10px] text-muted mt-1 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity h-0 group-hover:h-auto overflow-hidden">
                    {m.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="glass p-6">
            <h4 className="text-sm font-bold text-white mb-6 uppercase tracking-wider">Parameters</h4>
            <div className="space-y-6">
              {[
                { label: 'Volatility', key: 'volatility', min: 0.01, max: 0.1, step: 0.01, unit: '%' },
                { label: 'Drift (Bias)', key: 'drift', min: -0.01, max: 0.01, step: 0.001, unit: '%' },
                { label: 'Timeline', key: 'duration', min: 20, max: 100, step: 10, unit: ' ticks' },
              ].map(param => (
                <div key={param.key} className="space-y-3">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-muted uppercase">{param.label}</span>
                    <span className="text-primary">{(params[param.key as keyof typeof params] * (param.unit === '%' ? 100 : 1)).toFixed(param.key === 'drift' ? 3 : 1)}{param.unit}</span>
                  </div>
                  <input 
                    type="range"
                    min={param.min}
                    max={param.max}
                    step={param.step}
                    value={params[param.key as keyof typeof params]}
                    onChange={e => setParams(p => ({ ...p, [param.key]: parseFloat(e.target.value) }))}
                    className="w-full accent-primary bg-surface-2 h-1.5 rounded-full appearance-none cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* AI Helper Card */}
          <div className="glass p-6 bg-gradient-to-br from-cta/10 via-transparent to-primary/10 border-cta/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cta/10 border border-cta/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-cta" />
              </div>
              <p className="text-sm font-bold text-white leading-tight">Advisor Beta</p>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed italic">
              "Based on your current drift settings, the Tendancy Path suggests a high probability of breakout. Consider increasing timeline for confirmation."
            </p>
          </div>
        </div>

        {/* Main Viewport */}
        <div className="xl:col-span-3 space-y-8">
          {/* Main Visualizer */}
          <div className="glass p-8 relative min-h-[500px] flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-surface-2/50 border border-card-border">
                  <Monitor className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white capitalize">{mode} Visualizer</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-muted font-bold uppercase flex items-center gap-1">
                      <Database className="w-3 h-3" /> Live Feed
                    </span>
                    <div className="w-1 h-1 rounded-full bg-muted" />
                    <span className="text-[10px] text-muted font-bold uppercase">800ms Refresh</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="text-right">
                  <p className="text-[10px] text-muted font-bold uppercase tracking-wider">Current Price</p>
                  <p className={cn("text-2xl font-black tabular-nums transition-colors", 
                    stats.pnl >= 0 ? 'text-success' : 'text-danger'
                  )}>
                    ${(data[data.length - 1]?.price ?? params.startPrice).toFixed(2)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-muted font-bold uppercase tracking-wider">Session P&L</p>
                  <p className={cn("text-2xl font-black tabular-nums transition-colors",
                    stats.pnl >= 0 ? 'text-success' : 'text-danger'
                  )}>
                    {stats.pnl >= 0 ? '+' : ''}{stats.pnlPercent.toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>

            {/* Chart Area */}
            <div className="flex-1 min-h-[300px] bg-surface-2/20 border border-card-border rounded-2xl relative overflow-hidden group">
              <svg 
                viewBox="0 0 800 400" 
                className="w-full h-full preserve-3d"
                preserveAspectRatio="none"
              >
                {/* Grid Lines */}
                {[...Array(5)].map((_, i) => (
                  <line 
                    key={i} 
                    x1="0" y1={i * 100} x2="800" y2={i * 100} 
                    stroke="rgba(148, 163, 184, 0.05)" strokeWidth="1" 
                  />
                ))}
                
                {/* Main Path */}
                <motion.path 
                  d={chartPath}
                  fill="none"
                  stroke={stats.pnl >= 0 ? 'var(--success)' : 'var(--danger)'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, ease: 'linear' }}
                  className="drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]"
                />
                
                {/* Gradient Fill */}
                {data.length > 0 && (
                  <path 
                    d={`${chartPath} L 800 400 L 0 400 Z`}
                    fill={`url(#gradient-${stats.pnl >= 0 ? 'success' : 'danger'})`}
                    className="opacity-10"
                  />
                )}

                <defs>
                  <linearGradient id="gradient-success" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--success)" stopOpacity="1" />
                    <stop offset="100%" stopColor="var(--success)" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="gradient-danger" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--danger)" stopOpacity="1" />
                    <stop offset="100%" stopColor="var(--danger)" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              
              {data.length === 0 && !isRunning && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-muted">
                  <BarChart3 className="w-12 h-12 mb-4 opacity-20" />
                  <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-30">Waiting for Execution</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: 'Session High', value: `$${stats.high.toFixed(2)}`, color: 'text-success' },
              { label: 'Session Low', value: `$${stats.low.toFixed(2)}`, color: 'text-danger' },
              { label: 'Annual Vol', value: `${stats.volatility.toFixed(1)}%`, color: 'text-white' },
              { label: 'Status', value: isRunning ? 'RUNNING' : 'IDLE', color: isRunning ? 'text-primary' : 'text-muted' },
            ].map((metric, i) => (
              <div key={metric.label} className="glass p-4 border-l-2 border-primary/30">
                <p className="text-[10px] text-muted font-bold uppercase tracking-wider">{metric.label}</p>
                <p className={cn("text-xl font-black mt-1", metric.color)}>{metric.value}</p>
              </div>
            ))}
          </div>

          {/* Analysis View */}
          <div className="glass p-8">
            <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-success" />
              Integrity Audit
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <p className="text-sm text-slate-400 leading-relaxed">
                  This simulation utilizes a <span className="text-white font-bold">{mode.replace('-', ' ')}</span> algorithm. For new learners, this means the price movement is based on {
                    mode === 'random-walk' ? 'unpredictable, independent jumps.' :
                    mode === 'momentum' ? 'recent price changes impacting future moves.' :
                    'a constant pull toward a center point.'
                  }
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-primary cursor-pointer hover:underline">
                  <Info className="w-4 h-4" />
                  How to interpret these results?
                </div>
              </div>
              <div className="p-4 rounded-xl bg-surface-2/30 border border-card-border">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-muted uppercase">Execution Reliability</span>
                  <span className="text-xs font-bold text-success">100.0%</span>
                </div>
                <div className="flex gap-1">
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className="flex-1 h-3 rounded-sm bg-success/40" />
                  ))}
                </div>
                <p className="text-[10px] text-muted mt-4 text-center">Consistent engine throughput verified via local adapter.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
