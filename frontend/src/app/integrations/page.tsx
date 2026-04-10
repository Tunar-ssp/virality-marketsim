'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cable, 
  Database, 
  Wifi, 
  WifiOff, 
  RefreshCw, 
  Key, 
  ExternalLink, 
  Clock, 
  ShieldCheck, 
  Activity,
  ChevronRight,
  Info,
  Server,
  Terminal,
  Unplug
} from 'lucide-react';
import { cn } from '@/lib/utils';

const INTEGRATIONS = [
  {
    id: 'metatrader',
    name: 'MetaTrader 5 Bridge',
    category: 'Forex / CFD',
    description: 'Direct REST connection to local or remote MT5 terminals. Stream real-time quotes and execute orders.',
    status: 'disconnected' as const,
    icon: '📊',
    color: 'from-blue-500 to-blue-700',
    details: ['Low Latency', 'Multi-Terminal Support', 'REST Interface']
  },
  {
    id: 'alpaca',
    name: 'Alpaca Markets',
    category: 'Equities / Crypto',
    description: 'Brokerage API supporting commission-free paper and live trading for stocks and cryptocurrency.',
    status: 'demo' as const,
    icon: '🦙',
    color: 'from-orange-500 to-red-600',
    details: ['Paper Trading', 'Real-time WebSocket', 'IEX Data']
  },
  {
    id: 'binance',
    name: 'Binance Exchange',
    category: 'Cryptocurrency',
    description: 'World-leading crypto exchange integration. Supports spot, futures, and margin data streams.',
    status: 'disconnected' as const,
    icon: '🔶',
    color: 'from-yellow-400 to-yellow-600',
    details: ['Spot/Futures', 'Depth of Market', 'Global Access']
  },
  {
    id: 'yahoo',
    name: 'Public Feed (Yahoo)',
    category: 'Market Data',
    description: 'Global fallback data source for most major indices, stocks, and currency pairs.',
    status: 'connected' as const,
    icon: '📈',
    color: 'from-purple-500 to-purple-800',
    details: ['15m Delayed', 'Free Access', 'Wide Coverage']
  },
  {
    id: 'ib',
    name: 'Interactive Brokers',
    category: 'Prime Brokerage',
    description: 'Institutional-grade connectivity through the TWS API or IB Gateway.',
    status: 'coming-soon' as const,
    icon: '🏦',
    color: 'from-red-600 to-red-900',
    details: ['Global Assets', 'Stable API', 'Direct Routing']
  },
  {
    id: 'dummy',
    name: 'Simulation Engine',
    category: 'System Internal',
    description: 'Local synthetic data generator based on stochastic models. Always available for testing.',
    status: 'connected' as const,
    icon: '🧪',
    color: 'from-emerald-500 to-emerald-700',
    details: ['Zero Latency', 'Custom Volatility', 'Offline Mode']
  },
];

export default function IntegrationsPage() {
  const [activeTab, setActiveTab] = useState('ALL');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            System Connections
            <Cable className="w-8 h-8 text-primary" />
          </h2>
          <p className="text-muted mt-2 text-lg">Manage your data bridges and broker API authentications.</p>
        </div>
        <div className="flex items-center gap-4 bg-surface-2/50 border border-card-border p-4 rounded-2xl">
           <div className="flex flex-col">
              <span className="text-[10px] font-black text-muted uppercase tracking-widest">Global Status</span>
              <span className="text-sm font-bold text-success flex items-center gap-1.5 mt-1">
                 <ShieldCheck className="w-4 h-4" /> Secure Tunnel Active
              </span>
           </div>
           <div className="w-px h-10 bg-card-border" />
           <button className="p-2.5 rounded-xl bg-surface-2 border border-card-border hover:border-primary/50 text-muted hover:text-white transition-all">
              <RefreshCw className="w-5 h-5" />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Connection Management */}
        <div className="xl:col-span-3 space-y-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {INTEGRATIONS.map((integration, i) => {
                const isConnected = integration.status === 'connected';
                const isDemo = integration.status === 'demo';
                const isComing = integration.status === 'coming-soon';
                return (
                  <motion.div 
                    key={integration.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className={cn(
                      "glass p-8 relative overflow-hidden group border-2 transition-all",
                      isConnected ? "border-primary/20 bg-primary/[0.02]" : "border-transparent"
                    )}
                  >
                    <div className="flex items-start justify-between mb-8 relative z-10">
                       <div className="flex items-center gap-4">
                          <div className={cn(
                            "w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center text-xl shadow-lg transition-transform group-hover:scale-110",
                            integration.color
                          )}>
                             {integration.icon}
                          </div>
                          <div>
                             <h4 className="text-lg font-extrabold text-white leading-tight">{integration.name}</h4>
                             <p className="text-[10px] font-bold text-muted uppercase mt-1">{integration.category}</p>
                          </div>
                       </div>
                       <div className={cn(
                         "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
                         isConnected ? "bg-success/10 border-success/20 text-success" :
                         isDemo ? "bg-primary/10 border-primary/20 text-primary" :
                         isComing ? "bg-surface-2 border-transparent text-muted" :
                         "bg-white/5 border-card-border text-slate-500"
                       )}>
                          {integration.status}
                       </div>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed mb-8 relative z-10">
                       {integration.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8 relative z-10">
                       {integration.details.map((d, di) => (
                         <span key={di} className="px-2 py-1 rounded-md bg-surface-2/50 border border-card-border text-[9px] font-black text-muted uppercase tracking-wider italic">
                            {d}
                         </span>
                       ))}
                    </div>

                    <div className="pt-6 border-t border-card-border flex items-center justify-between relative z-10">
                       {isComing ? (
                         <span className="text-[10px] font-bold text-muted italic">Developer Alpha Pending</span>
                       ) : (
                         <>
                            <div className="flex items-center gap-2">
                               <Server className="w-3.5 h-3.5 text-muted" />
                               <span className="text-[10px] font-bold text-muted">v1.2.4</span>
                            </div>
                            <button className={cn(
                              "flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition-all",
                              isConnected ? "bg-surface-2 border border-card-border text-slate-300 hover:bg-surface-2/80" : "bg-primary text-white shadow-lg shadow-primary/20 hover:scale-105"
                            )}>
                               {isConnected ? <Unplug className="w-3.5 h-3.5" /> : <Key className="w-3.5 h-3.5" />}
                               {isConnected ? 'Disconnect' : isDemo ? 'Configure Keys' : 'Authenticate'}
                            </button>
                         </>
                       )}
                    </div>

                    {/* Background Detail */}
                    <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                       <Database className="w-32 h-32" />
                    </div>
                  </motion.div>
                );
              })}
           </div>
        </div>

        {/* Status Dashboard */}
        <div className="xl:col-span-1 space-y-8">
           <div className="glass p-8">
              <h4 className="text-lg font-bold text-white mb-8 border-b border-card-border pb-4">Connection Health</h4>
              <div className="space-y-8">
                 <div className="p-4 rounded-xl bg-surface-2/30 border border-card-border">
                    <div className="flex justify-between items-center mb-4">
                       <span className="text-xs font-bold text-muted uppercase">Bridge Latency</span>
                       <span className="text-xs font-bold text-success font-mono">14ms</span>
                    </div>
                    <div className="h-10 flex items-end gap-1">
                       {[...Array(15)].map((_, i) => (
                         <div key={i} className="flex-1 bg-primary/20 rounded-t-[1px]" style={{ height: `${20 + Math.random() * 80}%` }} />
                       ))}
                    </div>
                 </div>

                 <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-2">
                          <Terminal className="w-4 h-4 text-primary" />
                          <span className="text-xs font-bold text-white">Log Stream</span>
                       </div>
                       <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    </div>
                    <div className="bg-surface-2/50 border border-card-border p-4 rounded-xl font-mono text-[9px] text-muted space-y-1 overflow-hidden h-32">
                       <p>[14:22:01] &gt; AUTH_REQ (ID: AL_88)</p>
                       <p>[14:22:04] &gt; STREAM_ESTABLISHED: NASDAQ_1</p>
                       <p className="text-primary">[14:22:15] &gt; HEARTBEAT_OK</p>
                       <p>[14:22:18] &gt; DUMMY_FALLBACK_IDLE</p>
                       <p>[14:23:01] &gt; POLLING_MT5: [DOWN_TIMEOUT]</p>
                    </div>
                 </div>
              </div>
           </div>

           <div className="glass p-8 border-cta/20 bg-cta/[0.02]">
              <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 rounded-xl bg-cta/10 border border-cta/20 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-cta" />
                 </div>
                 <h4 className="text-lg font-bold text-white">Security Protocol</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                 All bridge connections use end-to-end encryption. Your API keys are stored locally in your browser's secure memory and are never sent to our servers.
              </p>
              <div className="mt-8 flex items-center justify-between p-3 rounded-xl bg-surface-2 border border-card-border">
                 <span className="text-[10px] font-bold text-muted uppercase">Encryption</span>
                 <span className="text-[10px] font-bold text-white">AES-256 GCM</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
