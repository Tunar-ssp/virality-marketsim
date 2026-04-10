'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, User, Sliders, Bell, Palette, Database, RotateCcw, Save, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const [capital, setCapital] = useState(100000);
  const [riskTolerance, setRiskTolerance] = useState('moderate');
  const [notifications, setNotifications] = useState({
    tradeAlerts: true,
    priceAlerts: true,
    simulationComplete: true,
    weeklyReport: false,
  });
  const [darkMode, setDarkMode] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8 pb-10 max-w-4xl">
      <div>
        <h2 className="text-3xl font-bold text-white">Settings</h2>
        <p className="text-slate-400 mt-1">Configure your simulation defaults, notifications, and data sources.</p>
      </div>

      {/* Profile */}
      <div className="glass p-6">
        <div className="flex items-center gap-2 mb-6">
          <User className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-white">Profile</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Display Name</label>
            <input type="text" defaultValue="Tunar Samadov" className="mt-1 w-full bg-slate-900 border border-card-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary/50" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email</label>
            <input type="email" defaultValue="tunar@virality.io" className="mt-1 w-full bg-slate-900 border border-card-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary/50" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Account Type</label>
            <div className="mt-1 px-3 py-2.5 bg-primary/10 border border-primary/20 rounded-lg text-sm text-primary font-bold">
              Pro Trader (Demo)
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Member Since</label>
            <div className="mt-1 px-3 py-2.5 bg-white/5 border border-card-border rounded-lg text-sm text-slate-300">
              March 2024
            </div>
          </div>
        </div>
      </div>

      {/* Simulation Defaults */}
      <div className="glass p-6">
        <div className="flex items-center gap-2 mb-6">
          <Sliders className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-white">Simulation Defaults</h3>
        </div>
        <div className="space-y-6">
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Starting Capital ($)</label>
            <input type="number" value={capital} onChange={e => setCapital(+e.target.value)}
              className="mt-1 w-full bg-slate-900 border border-card-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary/50" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 block">Risk Tolerance</label>
            <div className="flex gap-3">
              {[
                { id: 'conservative', label: 'Conservative', desc: 'Low risk, steady returns' },
                { id: 'moderate', label: 'Moderate', desc: 'Balanced risk/reward' },
                { id: 'aggressive', label: 'Aggressive', desc: 'High risk, high potential' },
              ].map(r => (
                <button key={r.id} onClick={() => setRiskTolerance(r.id)}
                  className={cn(
                    "flex-1 p-4 rounded-lg text-left border transition-all cursor-pointer",
                    riskTolerance === r.id
                      ? "bg-primary/10 border-primary/30"
                      : "bg-white/5 border-card-border hover:bg-white/10"
                  )}>
                  <p className={cn("text-sm font-bold", riskTolerance === r.id ? "text-primary" : "text-white")}>{r.label}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{r.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="glass p-6">
        <div className="flex items-center gap-2 mb-6">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-white">Notifications</h3>
        </div>
        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm text-white font-medium">
                  {key === 'tradeAlerts' ? 'Trade Execution Alerts' :
                   key === 'priceAlerts' ? 'Price Movement Alerts' :
                   key === 'simulationComplete' ? 'Simulation Complete' :
                   'Weekly Performance Report'}
                </p>
                <p className="text-[10px] text-slate-500">
                  {key === 'tradeAlerts' ? 'Get notified when a simulated trade executes' :
                   key === 'priceAlerts' ? 'Alert when tracked assets move significantly' :
                   key === 'simulationComplete' ? 'Notify when long-running simulations finish' :
                   'Receive a weekly summary of your performance'}
                </p>
              </div>
              <button onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                className={cn(
                  "w-11 h-6 rounded-full transition-colors relative",
                  value ? "bg-primary" : "bg-slate-700"
                )}>
                <div className={cn(
                  "w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all shadow-lg",
                  value ? "left-[22px]" : "left-0.5"
                )} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div className="glass p-6">
        <div className="flex items-center gap-2 mb-6">
          <Palette className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-white">Appearance</h3>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setDarkMode(true)}
            className={cn("flex-1 p-4 rounded-lg border transition-all cursor-pointer flex items-center justify-center gap-3",
              darkMode ? "bg-primary/10 border-primary/30" : "bg-white/5 border-card-border")}>
            <Moon className={cn("w-5 h-5", darkMode ? "text-primary" : "text-slate-500")} />
            <span className={cn("text-sm font-bold", darkMode ? "text-primary" : "text-slate-400")}>Dark Mode</span>
          </button>
          <button onClick={() => setDarkMode(false)}
            className={cn("flex-1 p-4 rounded-lg border transition-all cursor-pointer flex items-center justify-center gap-3",
              !darkMode ? "bg-primary/10 border-primary/30" : "bg-white/5 border-card-border")}>
            <Sun className={cn("w-5 h-5", !darkMode ? "text-primary" : "text-slate-500")} />
            <span className={cn("text-sm font-bold", !darkMode ? "text-primary" : "text-slate-400")}>Light Mode</span>
          </button>
        </div>
      </div>

      {/* Data */}
      <div className="glass p-6">
        <div className="flex items-center gap-2 mb-6">
          <Database className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-white">Data Management</h3>
        </div>
        <div className="flex items-center justify-between p-4 bg-red-500/5 border border-red-500/10 rounded-lg">
          <div>
            <p className="text-sm font-bold text-white">Reset All Simulation Data</p>
            <p className="text-[10px] text-slate-500 mt-1">This will clear all portfolios, transactions, and simulation history.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-sm font-bold text-red-500 hover:bg-red-500/20 transition-colors">
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </div>
      </div>

      {/* Save */}
      <div className="flex justify-end gap-3 sticky bottom-8">
        <button className="px-6 py-2.5 bg-white/5 border border-card-border rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
          Cancel
        </button>
        <motion.button onClick={handleSave}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all shadow-lg",
            saved ? "bg-green-500 text-white shadow-green-500/20" : "bg-primary text-white shadow-primary/20 hover:bg-primary/90"
          )}>
          {saved ? <CheckMark /> : <Save className="w-4 h-4" />}
          {saved ? 'Saved!' : 'Save Changes'}
        </motion.button>
      </div>
    </div>
  );
}

function CheckMark() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}
