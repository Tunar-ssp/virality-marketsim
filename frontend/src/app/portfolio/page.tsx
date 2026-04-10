'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, 
  History, 
  ArrowUpRight, 
  ArrowDownRight, 
  Download, 
  Filter, 
  Search,
  PieChart as PieChartIcon,
  Layers,
  ExternalLink,
  ChevronRight,
  Plus,
  TrendingUp,
  TrendingDown,
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';

const HOLDINGS = [
  { symbol: 'BTC/USD', name: 'Bitcoin', amount: '0.42', value: '$26,977.20', avgPrice: '$42,500', pnl: '+48.2%', isPositive: true, weight: '21.5%' },
  { symbol: 'AAPL', name: 'Apple Inc.', amount: '85', value: '$16,345.50', avgPrice: '$172.40', pnl: '+11.5%', isPositive: true, weight: '13.1%' },
  { symbol: 'ETH/USD', name: 'Ethereum', amount: '4.8', value: '$16,419.84', avgPrice: '$2,850', pnl: '+20.1%', isPositive: true, weight: '13.2%' },
  { symbol: 'NVDA', name: 'Nvidia', amount: '12', value: '$10,539.60', avgPrice: '$720.50', pnl: '+21.9%', isPositive: true, weight: '8.4%' },
  { symbol: 'TSLA', name: 'Tesla', amount: '35', value: '$8,603.00', avgPrice: '$310.40', pnl: '-20.8%', isPositive: false, weight: '6.9%' },
];

const RECENT_HISTORY = [
  { id: 1, type: 'BUY', asset: 'BTC', price: '$64,231', amount: '0.05', total: '$3,211.55', date: '2024-04-10 14:22', status: 'COMPLETED' },
  { id: 2, type: 'SELL', asset: 'ETH', price: '$3,420', amount: '1.20', total: '$4,104.00', date: '2024-04-09 10:15', status: 'COMPLETED' },
  { id: 3, type: 'BUY', asset: 'NVDA', price: '$878.30', amount: '5.00', total: '$4,391.50', date: '2024-04-08 16:45', status: 'COMPLETED' },
  { id: 4, type: 'SELL', asset: 'AAPL', price: '$192.30', amount: '20.00', total: '$3,846.00', date: '2024-04-08 09:20', status: 'COMPLETED' },
];

export default function PortfolioPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Portfolio Management
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          </h2>
          <p className="text-muted mt-2 text-lg">Detailed breakdown of your current market exposure and historical alpha.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-surface-2 border border-card-border text-white rounded-xl font-bold hover:bg-surface-2/80 transition-all">
            <Download className="w-4 h-4" />
            Report
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
            <Filter className="w-4 h-4" />
            Advanced Filtering
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass p-8 relative overflow-hidden group col-span-1">
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors" />
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 border border-primary/20 rounded-xl text-primary">
              <Wallet className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-muted uppercase tracking-widest">Total Asset Value</h4>
          </div>
          <h3 className="text-4xl font-black text-white">$124,532.80</h3>
          <p className="text-success text-sm font-bold mt-2 flex items-center gap-1">
            <ArrowUpRight className="w-4 h-4" />
            +$12,240.50 (10.9%)
          </p>
        </div>

        <div className="glass p-8 col-span-2">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-cta/10 border border-cta/20 rounded-xl text-cta">
                <PieChartIcon className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-muted uppercase tracking-widest">Allocation Matrix</h4>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-[10px] text-muted font-bold uppercase">Crypto</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cta" />
                <span className="text-[10px] text-muted font-bold uppercase">Stocks</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-success" />
                <span className="text-[10px] text-muted font-bold uppercase">Forex</span>
              </div>
            </div>
          </div>
          <div className="h-4 w-full bg-surface-2 rounded-full flex overflow-hidden ring-4 ring-surface">
            <div className="h-full bg-primary" style={{ width: '45%' }} />
            <div className="h-full bg-cta" style={{ width: '35%' }} />
            <div className="h-full bg-success" style={{ width: '20%' }} />
          </div>
          <div className="grid grid-cols-3 gap-8 mt-8">
            <div>
              <p className="text-[10px] text-muted font-bold uppercase">Simulated Risk</p>
              <p className="text-xl font-black text-white">Moderate</p>
            </div>
            <div>
              <p className="text-[10px] text-muted font-bold uppercase">Diversification</p>
              <p className="text-xl font-black text-white">High (0.84)</p>
            </div>
            <div>
              <p className="text-[10px] text-muted font-bold uppercase">Leverage Ratio</p>
              <p className="text-xl font-black text-white">1.2x</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Holdings Table */}
        <div className="xl:col-span-2 space-y-6">
          <div className="glass p-8">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-xl font-bold text-white flex items-center gap-2">
                Holdings
                <span className="px-2 py-0.5 rounded text-[10px] bg-surface-2 text-muted border border-card-border">{HOLDINGS.length} Assets</span>
              </h4>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input 
                  type="text" 
                  placeholder="Filter holdings..." 
                  className="w-full bg-surface-2/50 border border-card-border rounded-xl py-2 pl-10 pr-4 text-xs text-white"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-muted text-[10px] font-bold uppercase tracking-[0.15em] border-b border-card-border">
                    <th className="text-left pb-4">Asset</th>
                    <th className="text-right pb-4">Balance</th>
                    <th className="text-right pb-4">Avg. Cost</th>
                    <th className="text-right pb-4">Total Value</th>
                    <th className="text-right pb-4">P&L Status</th>
                    <th className="text-center pb-4">Weight</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-card-border/50">
                  {HOLDINGS.map((h, i) => (
                    <tr key={h.symbol} className="group hover:bg-surface-2/30 transition-all cursor-pointer">
                      <td className="py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-surface-2 border border-card-border flex items-center justify-center font-bold text-xs">
                            {h.symbol.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-white leading-none">{h.symbol}</p>
                            <p className="text-[10px] text-muted mt-1 leading-none">{h.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-6 text-right font-mono text-sm font-bold text-white">{h.amount}</td>
                      <td className="py-6 text-right font-mono text-sm text-slate-400">{h.avgPrice}</td>
                      <td className="py-6 text-right font-mono text-sm font-bold text-white">{h.value}</td>
                      <td className="py-6 text-right">
                        <div className={cn(
                          "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black",
                          h.isPositive ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
                        )}>
                          {h.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {h.pnl}
                        </div>
                      </td>
                      <td className="py-6">
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-[10px] font-bold text-white">{h.weight}</span>
                          <div className="w-12 h-1 bg-surface-2 rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: h.weight }} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Transaction Sidebar */}
        <div className="xl:col-span-1 space-y-8">
          <div className="glass p-8">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <History className="w-5 h-5 text-primary" />
                Trade Log
              </h4>
              <button className="text-[10px] font-bold text-primary uppercase hover:underline">View All</button>
            </div>
            <div className="space-y-6">
              {RECENT_HISTORY.map((tx) => (
                <div key={tx.id} className="group flex items-start gap-4 p-4 rounded-2xl bg-surface-2/20 border border-transparent hover:border-card-border hover:bg-surface-2/40 transition-all cursor-pointer">
                  <div className={cn(
                    "p-2.5 rounded-xl border flex items-center justify-center translate-y-1",
                    tx.type === 'BUY' ? "bg-success/10 border-success/20 text-success" : "bg-danger/10 border-danger/20 text-danger"
                  )}>
                    {tx.type === 'BUY' ? <Plus className="w-4 h-4" /> : <div className="w-4 h-0.5 bg-current" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-black text-white">{tx.type} {tx.asset}</p>
                      <span className="text-[10px] font-bold text-muted">{tx.date.split(' ')[1]}</span>
                    </div>
                    <p className="text-[10px] text-muted font-medium mb-2">{tx.amount} @ {tx.price}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{tx.total}</span>
                      <span className="text-[9px] font-bold text-success flex items-center gap-0.5">
                        <ShieldCheck className="w-3 h-3" /> VERIFIED
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-8 bg-gradient-to-br from-primary/10 to-transparent border-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 mt-[-10px] mr-[-10px]">
              <PieChartIcon className="w-32 h-32" />
            </div>
            <h4 className="text-lg font-bold text-white mb-4">Export Tax Data</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Generate a full audit trail of your simulation trades for the current tax year. Compatible with CoinTracker & TurboTax.
            </p>
            <button className="flex items-center gap-2 text-xs font-bold text-primary hover:underline">
              Download Audit Package <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
