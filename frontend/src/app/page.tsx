'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  BarChart3, 
  ArrowUpRight, 
  ArrowDownRight,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Dashboard() {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Investment Dashboard</h2>
          <p className="text-slate-400 mt-1">Welcome back, Tunar. Here&apos;s your current portfolio performance.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white/5 border border-card-border rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
            Export Report
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors">
            Start New Simulation
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Portfolio Value" 
          value="$104,231.89" 
          change="+4.2%" 
          isPositive={true} 
          icon={BarChart3}
        />
        <StatCard 
          title="Daily P&L" 
          value="+$1,240.50" 
          change="+1.2%" 
          isPositive={true} 
          icon={TrendingUp}
        />
        <StatCard 
          title="Win Rate" 
          value="68.4%" 
          change="-2.1%" 
          isPositive={false} 
          icon={Activity}
        />
        <StatCard 
          title="Active Sims" 
          value="4" 
          change="Real-time" 
          isNeutral={true} 
          icon={Zap}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          <div className="glass p-6 min-h-[400px]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg text-white">Portfolio Performance</h3>
              <div className="flex items-center gap-2 p-1 bg-white/5 rounded-lg border border-white/5">
                {['1D', '1W', '1M', '3M', 'YTD', 'ALL'].map((range) => (
                  <button 
                    key={range} 
                    className={cn(
                      "px-3 py-1 text-[10px] font-bold rounded-md transition-colors",
                      range === '1M' ? "bg-primary text-white" : "text-slate-500 hover:text-white"
                    )}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center h-64 border-2 border-dashed border-white/5 rounded-xl">
              <p className="text-slate-500 text-sm">Interactive Chart Component Loading...</p>
            </div>
          </div>

          <div className="glass p-6">
            <h3 className="font-bold text-lg text-white mb-6">Recent Transactions</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/5 text-slate-500 font-medium">
                    <th className="pb-4">Asset</th>
                    <th className="pb-4">Type</th>
                    <th className="pb-4">Price</th>
                    <th className="pb-4">Amount</th>
                    <th className="pb-4">Result</th>
                    <th className="pb-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <TableRow 
                    symbol="BTC/USD" 
                    type="BUY" 
                    price="$63,450" 
                    amount="0.05" 
                    result="+2.4%" 
                    isPositive={true} 
                    date="2 mins ago"
                  />
                  <TableRow 
                    symbol="AAPL" 
                    type="SELL" 
                    price="$192.30" 
                    amount="10" 
                    result="+1.1%" 
                    isPositive={true} 
                    date="15 mins ago"
                  />
                  <TableRow 
                    symbol="ETH/USD" 
                    type="BUY" 
                    price="$3,420" 
                    amount="1.2" 
                    result="-0.5%" 
                    isPositive={false} 
                    date="1 hour ago"
                  />
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="glass p-6">
            <h3 className="font-bold text-lg text-white mb-6">Market Mood</h3>
            <div className="relative h-48 flex items-center justify-center">
              <div className="w-40 h-40 rounded-full border-[12px] border-slate-800 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">64</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Greed</p>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-400 text-center mt-4">Market sentiment is currently bullish. Volatility is high.</p>
          </div>

          <div className="glass p-6">
            <h3 className="font-bold text-lg text-white mb-6">Active Simulations</h3>
            <div className="space-y-4">
              <ActiveSimItem 
                title="Random Walk Test" 
                status="Running" 
                progress={78} 
              />
              <ActiveSimItem 
                title="Momentum Strategy #2" 
                status="Paused" 
                progress={45} 
              />
              <ActiveSimItem 
                title="Mean Reversion BTC" 
                status="Running" 
                progress={92} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, isPositive, isNeutral, icon: Icon }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-5 glass-hover"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        {!isNeutral && (
          <div className={cn(
            "flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold",
            isPositive ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
          )}>
            {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {change}
          </div>
        )}
        {isNeutral && (
          <div className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/5 text-slate-400 border border-white/5">
            {change}
          </div>
        )}
      </div>
      <div>
        <h4 className="text-slate-400 text-xs font-medium uppercase tracking-wider">{title}</h4>
        <p className="text-2xl font-bold text-white mt-1">{value}</p>
      </div>
    </motion.div>
  );
}

function TableRow({ symbol, type, price, amount, result, isPositive, date }: any) {
  return (
    <tr className="group hover:bg-white/5 transition-colors">
      <td className="py-4 font-medium text-white">{symbol}</td>
      <td className="py-4">
        <span className={cn(
          "px-2 py-0.5 rounded text-[10px] font-bold",
          type === 'BUY' ? "bg-green-500/10 text-green-500" : "bg-primary/10 text-primary"
        )}>
          {type}
        </span>
      </td>
      <td className="py-4 text-slate-300">{price}</td>
      <td className="py-4 text-slate-300">{amount}</td>
      <td className="py-4 font-mono font-bold">
        <span className={isPositive ? "text-green-500" : "text-red-500"}>
          {result}
        </span>
      </td>
      <td className="py-4 text-slate-500 text-xs">{date}</td>
    </tr>
  );
}

function ActiveSimItem({ title, status, progress }: any) {
  return (
    <div className="space-y-2 group">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-300 group-hover:text-white transition-colors">{title}</span>
        <span className={cn(
          "font-bold uppercase tracking-tighter text-[9px]",
          status === 'Running' ? "text-primary" : "text-slate-500"
        )}>{status}</span>
      </div>
      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-primary"
        />
      </div>
    </div>
  );
}
