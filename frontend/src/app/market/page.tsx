'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, 
  Search, 
  Filter, 
  Star, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownRight, 
  Activity, 
  Globe, 
  Eye, 
  BarChart3,
  ListFilter,
  Layers,
  Zap,
  ChevronRight
} from 'lucide-react';
import { DUMMY_ASSETS } from '@/lib/dummyData/assets';
import { DUMMY_HEADLINES } from '@/lib/dummyData/strategies';
import { cn } from '@/lib/utils';

const PRICES: Record<string, { price: number; change: number; volume: string; cap: string }> = {
  'AAPL': { price: 192.30, change: 1.24, volume: '45.2M', cap: '$2.9T' },
  'MSFT': { price: 420.50, change: 0.85, volume: '22.8M', cap: '$3.1T' },
  'GOOGL': { price: 175.20, change: -0.42, volume: '18.4M', cap: '$1.8T' },
  'AMZN': { price: 186.40, change: 2.10, volume: '32.1M', cap: '$1.9T' },
  'TSLA': { price: 245.80, change: -3.20, volume: '98.5M', cap: '$780B' },
  'NVDA': { price: 878.30, change: 4.50, volume: '54.2M', cap: '$2.2T' },
  'META': { price: 505.60, change: 1.80, volume: '15.6M', cap: '$1.2T' },
  'BTC/USD': { price: 64231.40, change: 2.80, volume: '34.2B', cap: '$1.2T' },
  'ETH/USD': { price: 3420.80, change: 1.90, volume: '15.8B', cap: '$410B' },
  'SOL/USD': { price: 148.60, change: 5.30, volume: '4.2B', cap: '$65B' },
  'EUR/USD': { price: 1.0845, change: -0.12, volume: '240B', cap: 'N/A' },
  'GOLD': { price: 2345.60, change: 0.90, volume: '12.4B', cap: '$14T' },
  'OIL': { price: 78.30, change: -1.80, volume: '4.2M', cap: 'N/A' },
};

export default function MarketExplorerPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('ALL');
  const [watchlist, setWatchlist] = useState<string[]>(['AAPL', 'BTC/USD']);

  const filtered = DUMMY_ASSETS.filter(a => {
    const matchesSearch = a.symbol.toLowerCase().includes(search.toLowerCase()) || a.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'ALL' || a.type === filter;
    return matchesSearch && matchesFilter;
  });

  const toggleWatchlist = (e: React.MouseEvent, symbol: string) => {
    e.stopPropagation();
    setWatchlist(prev => prev.includes(symbol) ? prev.filter(s => s !== symbol) : [...prev, symbol]);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Market Intelligence
            <Globe className="w-8 h-8 text-primary" />
          </h2>
          <p className="text-muted mt-2 text-lg">Global asset screener with real-time liquidity and sentiment data.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="hidden lg:flex flex-col text-right px-4 border-r border-card-border">
              <p className="text-[10px] font-bold text-muted uppercase tracking-wider">Market Load</p>
              <div className="flex gap-0.5 mt-1">
                 {[...Array(8)].map((_, i) => (
                   <div key={i} className={cn("w-1.5 h-3 rounded-[1px]", i < 3 ? "bg-success" : "bg-surface-2")} />
                 ))}
              </div>
           </div>
           <button className="flex items-center gap-2 px-6 py-3 bg-primary/10 border border-primary/20 text-primary rounded-xl font-bold hover:bg-primary/20 transition-all">
             <Layers className="w-4 h-4" />
             Sector Analysis
           </button>
        </div>
      </div>

      {/* Search & Global Filters */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
          <input 
            type="text" 
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search symbols, names, or sectors..." 
            className="w-full bg-surface-2 border border-card-border rounded-2xl py-4 pl-12 pr-6 text-sm text-white focus:outline-none focus:border-primary/50 focus:bg-surface-2/80 transition-all shadow-inner"
          />
        </div>
        <div className="flex gap-2 p-1.5 bg-surface-2 border border-card-border rounded-2xl">
          {['ALL', 'STOCK', 'CRYPTO', 'FOREX', 'COMMODITY'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={cn("px-4 py-2 text-[10px] font-black rounded-xl transition-all uppercase tracking-widest",
                filter === f ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-muted hover:text-white"
              )}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Main Terminal Table */}
        <div className="xl:col-span-3 space-y-6">
           <div className="glass overflow-hidden">
              <div className="p-6 border-b border-card-border flex items-center justify-between">
                 <h4 className="text-lg font-bold text-white flex items-center gap-2">
                    <ListFilter className="w-5 h-5 text-primary" />
                    Asset Screener
                 </h4>
                 <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-success" />
                       <span className="text-[10px] font-bold text-muted uppercase">Liquid</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-cta" />
                       <span className="text-[10px] font-bold text-muted uppercase">Volatile</span>
                    </div>
                 </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-muted text-[10px] font-bold uppercase tracking-[0.15em] border-b border-card-border">
                      <th className="px-6 py-4">Symbol</th>
                      <th className="px-6 py-4">Price / Change</th>
                      <th className="px-6 py-4">Market Cap</th>
                      <th className="px-6 py-4">Volume (24h)</th>
                      <th className="px-6 py-4 text-center">Trajectory</th>
                      <th className="px-6 py-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-card-border/50">
                    {filtered.map((asset, i) => {
                      const stats = PRICES[asset.symbol] || { price: 100, change: 0, volume: '-', cap: '-' };
                      const isUp = stats.change >= 0;
                      return (
                        <tr key={asset.symbol} className="group hover:bg-surface-2/40 transition-all cursor-pointer">
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              <button onClick={(e) => toggleWatchlist(e, asset.symbol)} className="p-1.5 rounded-lg hover:bg-surface-2 transition-colors">
                                <Star className={cn("w-4 h-4 transition-colors", watchlist.includes(asset.symbol) ? "text-secondary fill-secondary" : "text-muted group-hover:text-slate-400")} />
                              </button>
                              <div>
                                <p className="text-sm font-black text-white">{asset.symbol}</p>
                                <p className="text-[10px] text-muted font-medium">{asset.name}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <p className="text-sm font-black text-white tabular-nums">${stats.price.toLocaleString()}</p>
                            <div className={cn("inline-flex items-center gap-1 text-[10px] font-black", isUp ? "text-success" : "text-danger")}>
                               {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                               {Math.abs(stats.change)}%
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <p className="text-sm font-bold text-slate-300">{stats.cap}</p>
                          </td>
                          <td className="px-6 py-5">
                            <p className="text-sm font-bold text-slate-300">{stats.volume}</p>
                          </td>
                          <td className="px-6 py-5">
                            <div className="flex justify-center h-8 w-24 mx-auto opacity-60 group-hover:opacity-100 transition-opacity">
                               <svg viewBox="0 0 100 40" className="w-full h-full">
                                  <motion.path 
                                    d={`M 0 ${20 + Math.random() * 10} L 25 ${15 + Math.random() * 10} L 50 ${25 + Math.random() * 10} L 75 ${10 + Math.random() * 10} L 100 ${isUp ? 5 : 35}`}
                                    fill="none"
                                    stroke={isUp ? 'var(--success)' : 'var(--danger)'}
                                    strokeWidth="2"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                  />
                               </svg>
                            </div>
                          </td>
                          <td className="px-6 py-5 text-center">
                            <div className="flex items-center justify-center gap-2">
                               <button className="p-2 rounded-xl bg-surface-2/50 border border-card-border hover:border-primary/50 text-muted hover:text-white transition-all">
                                  <Zap className="w-4 h-4" />
                               </button>
                               <button className="p-2 rounded-xl bg-primary text-white shadow-lg shadow-primary/20 hover:scale-105 transition-all">
                                  <ChevronRight className="w-4 h-4" />
                               </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
           </div>
        </div>

        {/* Intelligence Sidebar */}
        <div className="space-y-8">
           <div className="glass p-8">
              <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                 <Activity className="w-5 h-5 text-primary" />
                 Market Pulse
              </h4>
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                       <span className="text-muted">Bullish Sentiment</span>
                       <span className="text-success">72%</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-2 rounded-full overflow-hidden">
                       <div className="h-full bg-success" style={{ width: '72%' }} />
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                       <span className="text-muted">Global Volatility</span>
                       <span className="text-cta">Low (14.2)</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-2 rounded-full overflow-hidden">
                       <div className="h-full bg-cta" style={{ width: '30%' }} />
                    </div>
                 </div>
              </div>
              <div className="mt-8 pt-6 border-t border-card-border space-y-4">
                 {DUMMY_HEADLINES.slice(0, 3).map((h, i) => (
                   <div key={i} className="flex gap-4 group cursor-pointer">
                      <div className={cn("w-1 h-12 rounded-full shrink-0", 
                        h.sentiment === 'bullish' ? "bg-success" : h.sentiment === 'bearish' ? "bg-danger" : "bg-muted"
                      )} />
                      <div>
                        <p className="text-xs font-bold text-white leading-relaxed line-clamp-2 group-hover:text-primary transition-colors">{h.title}</p>
                        <p className="text-[9px] text-muted font-black mt-2 uppercase">{h.source} • {h.time}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="glass p-8 bg-gradient-to-br from-primary/10 via-transparent to-transparent border-primary/20">
              <h4 className="text-lg font-bold text-white mb-4">Deep Insights AI</h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                 "NVDA liquidity remains incredibly high despite the 4.5% jump. Automated scalpers are driving 40% of the volume. Use the Equilibrium model for post-jump analysis."
              </p>
              <button className="flex items-center gap-2 text-xs font-bold text-primary hover:underline">
                 Ask for detailed report <ChevronRight className="w-4 h-4" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
