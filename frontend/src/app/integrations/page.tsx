'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Link2, Wifi, WifiOff, RefreshCw, Key, ExternalLink, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

const INTEGRATIONS = [
  {
    id: 'metatrader',
    name: 'MetaTrader 5',
    description: 'Connect to MetaTrader 5 terminal via REST bridge for real-time forex and CFD data.',
    status: 'disconnected' as const,
    icon: '📊',
    color: 'bg-blue-500',
    lastSync: null,
    setup: 'Requires MT5 HTTP Bridge running on localhost:8080',
  },
  {
    id: 'alpaca',
    name: 'Alpaca Markets',
    description: 'Commission-free stock trading API. Supports paper and live trading.',
    status: 'demo' as const,
    icon: '🦙',
    color: 'bg-yellow-500',
    lastSync: '5 mins ago',
    setup: 'Enter API Key and Secret Key to connect',
  },
  {
    id: 'yahoo',
    name: 'Yahoo Finance',
    description: 'Public market data feed for stocks, ETFs, and indices. Auto-enabled with dummy fallback.',
    status: 'connected' as const,
    icon: '📈',
    color: 'bg-purple-500',
    lastSync: '2 mins ago',
    setup: 'No setup required — uses public endpoints',
  },
  {
    id: 'binance',
    name: 'Binance',
    description: 'Spot and futures cryptocurrency market data and trading.',
    status: 'disconnected' as const,
    icon: '🔶',
    color: 'bg-yellow-400',
    lastSync: null,
    setup: 'Enter API Key and Secret Key to connect',
  },
  {
    id: 'ib',
    name: 'Interactive Brokers',
    description: 'Professional-grade brokerage with access to 150+ markets worldwide.',
    status: 'coming-soon' as const,
    icon: '🏦',
    color: 'bg-red-500',
    lastSync: null,
    setup: 'Coming in Phase 2',
  },
  {
    id: 'dummy',
    name: 'Dummy Engine',
    description: 'Built-in random walk data generator for simulation and testing. Always available.',
    status: 'connected' as const,
    icon: '🧪',
    color: 'bg-green-500',
    lastSync: 'Real-time',
    setup: 'Default data source — no configuration needed',
  },
];

const statusConfig = {
  connected: { label: 'Connected', color: 'text-green-500 bg-green-500/10', dot: 'bg-green-500' },
  disconnected: { label: 'Disconnected', color: 'text-slate-400 bg-white/5', dot: 'bg-slate-500' },
  demo: { label: 'Demo Mode', color: 'text-primary bg-primary/10', dot: 'bg-primary' },
  'coming-soon': { label: 'Coming Soon', color: 'text-slate-500 bg-white/5', dot: 'bg-slate-700' },
};

export default function IntegrationsPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <h2 className="text-3xl font-bold text-white">Integrations</h2>
        <p className="text-slate-400 mt-1">Connect external data sources and trading platforms to power your simulations.</p>
      </div>

      {/* Data Source Priority */}
      <div className="glass p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-white">Active Data Source</h3>
          </div>
          <select className="bg-slate-900 border border-card-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50">
            <option value="dummy">Dummy Engine (Default)</option>
            <option value="yahoo">Yahoo Finance</option>
            <option value="alpaca">Alpaca Markets</option>
            <option value="metatrader">MetaTrader 5</option>
            <option value="binance">Binance</option>
          </select>
        </div>
        <p className="text-xs text-slate-500">The selected data source will be used across all simulators and market data views. If the source disconnects, the system automatically falls back to the Dummy Engine.</p>
      </div>

      {/* Integration Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {INTEGRATIONS.map((integration, i) => {
          const status = statusConfig[integration.status];
          return (
            <motion.div key={integration.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass p-6 glass-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center text-lg", integration.color + '/10')}>
                    {integration.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{integration.name}</h4>
                    <div className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold mt-1", status.color)}>
                      <div className={cn("w-1.5 h-1.5 rounded-full", status.dot, integration.status === 'connected' && "animate-pulse")} />
                      {status.label}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-4">{integration.description}</p>

              <div className="pt-4 border-t border-white/5 space-y-3">
                {integration.lastSync && (
                  <div className="flex items-center gap-2 text-[10px] text-slate-500">
                    <Clock className="w-3 h-3" />
                    Last sync: {integration.lastSync}
                  </div>
                )}
                <p className="text-[10px] text-slate-600">{integration.setup}</p>

                {integration.status === 'disconnected' && (
                  <button className="w-full flex items-center justify-center gap-2 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                    <Key className="w-3 h-3" /> Connect
                  </button>
                )}
                {integration.status === 'connected' && (
                  <button className="w-full flex items-center justify-center gap-2 py-2 bg-white/5 border border-card-border rounded-lg text-xs font-medium hover:bg-white/10 transition-colors">
                    <ExternalLink className="w-3 h-3" /> Manage
                  </button>
                )}
                {integration.status === 'demo' && (
                  <button className="w-full flex items-center justify-center gap-2 py-2 bg-cta/10 border border-cta/20 rounded-lg text-xs font-bold text-cta hover:bg-cta/20 transition-colors">
                    <Key className="w-3 h-3" /> Enter API Keys
                  </button>
                )}
                {integration.status === 'coming-soon' && (
                  <button disabled className="w-full flex items-center justify-center gap-2 py-2 bg-white/5 border border-card-border rounded-lg text-xs font-medium text-slate-500 opacity-50 cursor-not-allowed">
                    Coming Soon
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
