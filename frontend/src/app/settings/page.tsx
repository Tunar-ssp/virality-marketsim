'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Zap, 
  Globe, 
  Database, 
  Key, 
  Eye, 
  Monitor, 
  Cpu, 
  Save, 
  Trash2,
  Lock,
  Moon,
  Volume2
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('PRO_SETTINGS');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            System Preferences
            <Settings className="w-8 h-8 text-primary" />
          </h2>
          <p className="text-muted mt-2 text-lg">Configure simulation parameters, security keys, and terminal aesthetics.</p>
        </div>
        <div className="flex items-center gap-3">
           <button className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
             <Save className="w-4 h-4" />
             Commit Changes
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="xl:col-span-1 space-y-2">
           {[
             { id: 'PRO_SETTINGS', label: 'Terminal Profile', icon: User },
             { id: 'ENGINE', label: 'Simulation Engine', icon: Cpu },
             { id: 'SECURITY', label: 'API & Security', icon: Lock },
             { id: 'NOTIFICATIONS', label: 'Market Alerts', icon: Bell },
             { id: 'AESTHETICS', label: 'Appearance', icon: Monitor },
           ].map((tab) => (
             <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id)}
               className={cn(
                 "w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold transition-all border-2 text-left",
                 activeTab === tab.id 
                  ? "bg-primary/10 border-primary/20 text-primary shadow-lg shadow-primary/5" 
                  : "bg-surface text-muted border-transparent hover:bg-surface-2 hover:text-white"
               )}
             >
               <tab.icon className="w-5 h-5" />
               {tab.label}
             </button>
           ))}
        </div>

        {/* Settings Content */}
        <div className="xl:col-span-3">
           <div className="glass p-10 space-y-12">
              {activeTab === 'PRO_SETTINGS' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                   <section className="space-y-6">
                      <h4 className="text-xl font-bold text-white flex items-center gap-3">
                         <User className="w-5 h-5 text-primary" />
                         Terminal Identity
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="space-y-3">
                            <label className="text-[10px] font-black text-muted uppercase tracking-widest pl-1">Trading Alias</label>
                            <input type="text" defaultValue="SimTrader_Alpha" className="w-full bg-surface-2 border border-card-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary/50 outline-none transition-all" />
                         </div>
                         <div className="space-y-3">
                            <label className="text-[10px] font-black text-muted uppercase tracking-widest pl-1">Experience Level</label>
                            <select className="w-full bg-surface-2 border border-card-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary/50 outline-none transition-all appearance-none cursor-pointer">
                               <option>Algorithmic Ninja</option>
                               <option>Hedge Fund Pro</option>
                               <option>Retail Explorer</option>
                               <option>Day Trading Intern</option>
                            </select>
                         </div>
                      </div>
                   </section>

                   <section className="space-y-6 pt-10 border-t border-card-border">
                      <h4 className="text-xl font-bold text-white flex items-center gap-3">
                         <Globe className="w-5 h-5 text-primary" />
                         Regional Parameters
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="space-y-3">
                            <label className="text-[10px] font-black text-muted uppercase tracking-widest pl-1">Base Currency</label>
                            <select className="w-full bg-surface-2 border border-card-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary/50 outline-none transition-all appearance-none cursor-pointer">
                               <option>USD ($)</option>
                               <option>EUR (€)</option>
                               <option>BTC (₿)</option>
                               <option>ETH (Ξ)</option>
                            </select>
                         </div>
                         <div className="space-y-3">
                            <label className="text-[10px] font-black text-muted uppercase tracking-widest pl-1">Timezone Engine</label>
                            <select className="w-full bg-surface-2 border border-card-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary/50 outline-none transition-all appearance-none cursor-pointer">
                               <option>UTC (Global Standard)</option>
                               <option>EST (New York)</option>
                               <option>LDN (London)</option>
                               <option>HKT (Hong Kong)</option>
                            </select>
                         </div>
                      </div>
                   </section>

                   <section className="space-y-6 pt-10 border-t border-card-border">
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <Eye className="w-5 h-5 text-primary" />
                            <h4 className="text-xl font-bold text-white">Public Analytics</h4>
                         </div>
                         <div className="w-12 h-6 bg-surface-2 rounded-full border border-card-border relative cursor-pointer flex items-center px-1">
                            <div className="w-4 h-4 rounded-full bg-muted" />
                         </div>
                      </div>
                      <p className="text-sm text-muted leading-relaxed">
                         Allow your performance benchmarks to be visible in the Academy Global Leaderboard. Your specific holdings remain private.
                      </p>
                   </section>
                </div>
              )}

              {activeTab === 'SECURITY' && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                   <div className="p-8 rounded-2xl bg-danger/5 border border-danger/10 flex items-start gap-4">
                      <Shield className="w-6 h-6 text-danger shrink-0 mt-0.5" />
                      <div>
                         <h5 className="font-bold text-danger text-lg mb-2">Vault Security Enforced</h5>
                         <p className="text-sm text-muted leading-relaxed">
                            MarketSim does NOT store your API secrets on any server. All bridge credentials (MT5, Alpaca, etc.) are encrypted using <span className="text-white font-mono">AES-256 GCM</span> and stored in your local browser sandbox.
                         </p>
                      </div>
                   </div>

                   <section className="space-y-6">
                      <h4 className="text-xl font-bold text-white">Active Bridge Authenticators</h4>
                      <div className="space-y-4">
                         {[
                           { name: 'MetaTrader 5 Tunnel', id: 'mt5_v1', last: '2h ago' },
                           { name: 'Alpaca Cloud API', id: 'alp_v4', last: 'Yesterday' },
                         ].map((key) => (
                           <div key={key.id} className="p-4 rounded-xl bg-surface-2 border border-card-border flex items-center justify-between group">
                              <div className="flex items-center gap-4">
                                 <div className="p-2.5 rounded-lg bg-surface/50 text-muted"> <Key className="w-4 h-4" /> </div>
                                 <div>
                                    <p className="text-sm font-bold text-white">{key.name}</p>
                                    <p className="text-[10px] text-muted font-bold uppercase tracking-widest">{key.id} • Registered {key.last}</p>
                                 </div>
                              </div>
                              <button className="p-2 transition-colors text-muted hover:text-danger">
                                 <Trash2 className="w-4 h-4" />
                              </button>
                           </div>
                         ))}
                      </div>
                      <button className="w-full py-4 border-2 border-dashed border-card-border rounded-2xl text-xs font-black text-muted uppercase tracking-[0.2em] hover:bg-surface-2/50 hover:text-primary hover:border-primary/30 transition-all">
                         Register New Authenticator
                      </button>
                   </section>
                </div>
              )}

              {activeTab !== 'PRO_SETTINGS' && activeTab !== 'SECURITY' && (
                <div className="h-96 flex flex-col items-center justify-center text-muted">
                    <Zap className="w-16 h-16 mb-6 opacity-10 animate-pulse text-primary" />
                    <p className="text-sm font-black uppercase tracking-[0.2em] opacity-20">Configuration Node Offline</p>
                    <p className="text-[10px] mt-2 opacity-10">Module pending developer activation</p>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
}
