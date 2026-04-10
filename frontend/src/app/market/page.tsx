'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Search, Star, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Eye } from 'lucide-react';
import { DUMMY_ASSETS } from '@/lib/dummyData/assets';
import { DUMMY_HEADLINES } from '@/lib/dummyData/strategies';
import { cn } from '@/lib/utils';

const PRICES: Record<string, { price: number; change: number }> = {
  'AAPL': { price: 192.30, change: 1.24 },
  'MSFT': { price: 420.50, change: 0.85 },
  'GOOGL': { price: 175.20, change: -0.42 },
  'AMZN': { price: 186.40, change: 2.10 },
  'TSLA': { price: 245.80, change: -3.20 },
  'NVDA': { price: 878.30, change: 4.50 },
  'META': { price: 505.60, change: 1.80 },
  'NFLX': { price: 628.90, change: -0.65 },
  'JPM': { price: 198.40, change: 0.32 },
  'V': { price: 282.10, change: 0.55 },
  'BTC/USD': { price: 64231.40, change: 2.80 },
  'ETH/USD': { price: 3420.80, change: 1.90 },
  'SOL/USD': { price: 148.60, change: 5.30 },
  'BNB/USD': { price: 580.20, change: -1.10 },
  'XRP/USD': { price: 0.62, change: -2.40 },
  'EUR/USD': { price: 1.0845, change: -0.12 },
  'GBP/USD': { price: 1.2680, change: 0.08 },
  'USD/JPY': { price: 151.40, change: 0.25 },
  'AUD/USD': { price: 0.6580, change: -0.15 },
  'USD/CHF': { price: 0.8920, change: 0.05 },
  'GOLD': { price: 2345.60, change: 0.90 },
  'SILVER': { price: 28.40, change: 1.50 },
  'OIL': { price: 78.30, change: -1.80 },
  'NATGAS': { price: 2.18, change: -3.50 },
  'COPPER': { price: 4.12, change: 0.70 },
};

export default function MarketPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('ALL');
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);

  const filtered = DUMMY_ASSETS.filter(a => {
    const matchesSearch = a.symbol.toLowerCase().includes(search.toLowerCase()) || a.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'ALL' || a.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h2 className="text-3xl font-bold text-white">Market Explorer</h2>
        <p className="text-slate-400 mt-1">Browse assets, track prices, and explore market data.</p>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search assets..."
            className="w-full bg-slate-900 border border-card-border rounded-lg py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors" />
        </div>
        <div className="flex gap-2 p-1 bg-white/5 rounded-lg border border-white/5 self-start">
          {['ALL', 'STOCK', 'CRYPTO', 'FOREX', 'COMMODITY'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={cn("px-3 py-1.5 text-[10px] font-bold rounded-md transition-colors uppercase tracking-wider",
                filter === f ? "bg-primary text-white" : "text-slate-500 hover:text-white"
              )}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Asset List */}
        <div className="xl:col-span-2 glass p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <th className="pb-4 text-left">Asset</th>
                  <th className="pb-4 text-left">Type</th>
                  <th className="pb-4 text-right">Price</th>
                  <th className="pb-4 text-right">24h Change</th>
                  <th className="pb-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map(asset => {
                  const data = PRICES[asset.symbol] ?? { price: 100, change: 0 };
                  const isPositive = data.change >= 0;
                  return (
                    <motion.tr key={asset.symbol}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={cn("hover:bg-white/5 transition-colors cursor-pointer",
                        selectedAsset === asset.symbol && "bg-primary/5"
                      )}
                      onClick={() => setSelectedAsset(asset.symbol)}
                    >
                      <td className="py-4">
                        <div>
                          <p className="font-bold text-white">{asset.symbol}</p>
                          <p className="text-[10px] text-slate-500">{asset.name}</p>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className={cn("px-2 py-0.5 rounded text-[9px] font-bold uppercase",
                          asset.type === 'STOCK' ? "bg-blue-500/10 text-blue-400" :
                          asset.type === 'CRYPTO' ? "bg-purple-500/10 text-purple-400" :
                          asset.type === 'FOREX' ? "bg-green-500/10 text-green-400" :
                          "bg-yellow-500/10 text-yellow-400"
                        )}>{asset.type}</span>
                      </td>
                      <td className="py-4 text-right font-mono font-bold text-white">
                        ${data.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="py-4 text-right">
                        <div className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold",
                          isPositive ? "text-green-500 bg-green-500/10" : "text-red-500 bg-red-500/10"
                        )}>
                          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                          {isPositive ? '+' : ''}{data.change}%
                        </div>
                      </td>
                      <td className="py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-1.5 hover:bg-white/5 rounded-lg transition-colors" onClick={e => { e.stopPropagation(); }}>
                            <Star className="w-4 h-4 text-slate-500 hover:text-primary transition-colors" />
                          </button>
                          <button className="p-1.5 hover:bg-white/5 rounded-lg transition-colors" onClick={e => { e.stopPropagation(); }}>
                            <Eye className="w-4 h-4 text-slate-500 hover:text-primary transition-colors" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* News Feed */}
        <div className="glass p-6">
          <h3 className="font-bold text-lg text-white mb-6">Market News</h3>
          <div className="space-y-4">
            {DUMMY_HEADLINES.map((h, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                className="p-3 bg-white/[0.03] rounded-lg border border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="flex items-start gap-2">
                  <div className={cn("w-1.5 h-1.5 rounded-full mt-1.5 shrink-0",
                    h.sentiment === 'bullish' ? "bg-green-500" : h.sentiment === 'bearish' ? "bg-red-500" : "bg-slate-500"
                  )} />
                  <div>
                    <p className="text-xs text-slate-300 group-hover:text-white transition-colors leading-relaxed">{h.title}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[9px] text-slate-500">{h.source}</span>
                      <span className="text-[9px] text-slate-600">•</span>
                      <span className="text-[9px] text-slate-500">{h.time}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
