'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Plus, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const HOLDINGS = [
  { symbol: 'AAPL', name: 'Apple Inc.', qty: 15, avgPrice: 178.50, currentPrice: 192.30, allocation: 22.4 },
  { symbol: 'BTC/USD', name: 'Bitcoin', qty: 0.08, avgPrice: 58200, currentPrice: 64231.40, allocation: 38.2 },
  { symbol: 'MSFT', name: 'Microsoft', qty: 8, avgPrice: 395.20, currentPrice: 420.50, allocation: 18.6 },
  { symbol: 'ETH/USD', name: 'Ethereum', qty: 2.5, avgPrice: 3100, currentPrice: 3420.80, allocation: 12.8 },
  { symbol: 'GOLD', name: 'Gold Spot', qty: 1, avgPrice: 2220, currentPrice: 2345.60, allocation: 8.0 },
];

const TRANSACTIONS = [
  { id: 1, symbol: 'AAPL', type: 'BUY', qty: 5, price: 189.20, total: 946, date: '2024-03-15 14:32' },
  { id: 2, symbol: 'BTC/USD', type: 'BUY', qty: 0.02, price: 62100, total: 1242, date: '2024-03-14 09:15' },
  { id: 3, symbol: 'ETH/USD', type: 'SELL', qty: 0.5, price: 3380, total: 1690, date: '2024-03-13 16:45' },
  { id: 4, symbol: 'MSFT', type: 'BUY', qty: 3, price: 412.80, total: 1238.40, date: '2024-03-12 11:22' },
  { id: 5, symbol: 'GOLD', type: 'BUY', qty: 0.5, price: 2310, total: 1155, date: '2024-03-11 08:05' },
];

export default function PortfolioPage() {
  const [timeRange, setTimeRange] = useState('1M');

  const totalValue = HOLDINGS.reduce((sum, h) => sum + h.qty * h.currentPrice, 0);
  const totalCost = HOLDINGS.reduce((sum, h) => sum + h.qty * h.avgPrice, 0);
  const totalPnL = totalValue - totalCost;
  const totalPnLPercent = (totalPnL / totalCost) * 100;

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Portfolio</h2>
          <p className="text-slate-400 mt-1">Track your simulated holdings and transaction history.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" /> Add Position
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Value</p>
          <p className="text-3xl font-bold text-white mt-2">${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total P&L</p>
          <p className={cn("text-3xl font-bold mt-2", totalPnL >= 0 ? "text-green-500" : "text-red-500")}>
            {totalPnL >= 0 ? '+' : ''}${totalPnL.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Return</p>
          <div className="flex items-center gap-2 mt-2">
            <p className={cn("text-3xl font-bold", totalPnLPercent >= 0 ? "text-green-500" : "text-red-500")}>
              {totalPnLPercent >= 0 ? '+' : ''}{totalPnLPercent.toFixed(2)}%
            </p>
            {totalPnLPercent >= 0 ? <ArrowUpRight className="w-6 h-6 text-green-500" /> : <ArrowDownRight className="w-6 h-6 text-red-500" />}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Holdings Table */}
        <div className="xl:col-span-2 glass p-6">
          <h3 className="font-bold text-lg text-white mb-6">Holdings</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/5 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <th className="pb-4">Asset</th>
                  <th className="pb-4">Qty</th>
                  <th className="pb-4">Avg Price</th>
                  <th className="pb-4">Current</th>
                  <th className="pb-4">P&L</th>
                  <th className="pb-4">Alloc.</th>
                  <th className="pb-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {HOLDINGS.map((h) => {
                  const pnl = (h.currentPrice - h.avgPrice) * h.qty;
                  const pnlPct = ((h.currentPrice - h.avgPrice) / h.avgPrice) * 100;
                  return (
                    <tr key={h.symbol} className="group hover:bg-white/5 transition-colors">
                      <td className="py-4">
                        <div>
                          <p className="font-bold text-white">{h.symbol}</p>
                          <p className="text-[10px] text-slate-500">{h.name}</p>
                        </div>
                      </td>
                      <td className="py-4 text-slate-300 font-mono">{h.qty}</td>
                      <td className="py-4 text-slate-300 font-mono">${h.avgPrice.toLocaleString()}</td>
                      <td className="py-4 text-white font-mono font-bold">${h.currentPrice.toLocaleString()}</td>
                      <td className="py-4">
                        <div className={cn("font-mono font-bold", pnl >= 0 ? "text-green-500" : "text-red-500")}>
                          {pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}
                          <span className="text-[10px] ml-1">({pnlPct >= 0 ? '+' : ''}{pnlPct.toFixed(1)}%)</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <div className="w-full bg-slate-800 rounded-full h-1.5 w-20">
                          <div className="bg-primary h-1.5 rounded-full" style={{ width: `${h.allocation}%` }} />
                        </div>
                        <span className="text-[10px] text-slate-500">{h.allocation}%</span>
                      </td>
                      <td className="py-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 hover:bg-red-500/10 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Allocation Donut */}
        <div className="glass p-6">
          <h3 className="font-bold text-lg text-white mb-6">Allocation</h3>
          <div className="relative w-48 h-48 mx-auto">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              {(() => {
                let offset = 0;
                const colors = ['#F59E0B', '#8B5CF6', '#3B82F6', '#10B981', '#EF4444'];
                return HOLDINGS.map((h, i) => {
                  const dash = h.allocation * 2.83;
                  const gap = 283 - dash;
                  const el = (
                    <circle key={h.symbol} cx="50" cy="50" r="45" fill="none" stroke={colors[i % colors.length]}
                      strokeWidth="10" strokeDasharray={`${dash} ${gap}`} strokeDashoffset={-offset * 2.83}
                      className="transition-all duration-500" />
                  );
                  offset += h.allocation;
                  return el;
                });
              })()}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-xl font-bold text-white">5</p>
                <p className="text-[10px] text-slate-500 uppercase">Assets</p>
              </div>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            {HOLDINGS.map((h, i) => {
              const colors = ['bg-primary', 'bg-cta', 'bg-blue-500', 'bg-green-500', 'bg-red-500'];
              return (
                <div key={h.symbol} className="flex items-center gap-2 text-xs">
                  <div className={cn("w-2 h-2 rounded-full", colors[i % colors.length])} />
                  <span className="text-slate-400 flex-1">{h.symbol}</span>
                  <span className="text-white font-bold">{h.allocation}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="glass p-6">
        <h3 className="font-bold text-lg text-white mb-6">Transaction History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/5 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="pb-4">Asset</th>
                <th className="pb-4">Type</th>
                <th className="pb-4">Quantity</th>
                <th className="pb-4">Price</th>
                <th className="pb-4">Total</th>
                <th className="pb-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {TRANSACTIONS.map((t) => (
                <tr key={t.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 font-bold text-white">{t.symbol}</td>
                  <td className="py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold",
                      t.type === 'BUY' ? "bg-green-500/10 text-green-500" : "bg-primary/10 text-primary"
                    )}>{t.type}</span>
                  </td>
                  <td className="py-4 text-slate-300 font-mono">{t.qty}</td>
                  <td className="py-4 text-slate-300 font-mono">${t.price.toLocaleString()}</td>
                  <td className="py-4 text-white font-mono font-bold">${t.total.toLocaleString()}</td>
                  <td className="py-4 text-slate-500 text-xs">{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
