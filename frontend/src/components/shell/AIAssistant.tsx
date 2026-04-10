'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Send, 
  X, 
  Sparkles, 
  HelpCircle, 
  TrendingUp, 
  ShieldCheck, 
  Zap,
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    { role: 'assistant', text: "Hello! I'm your MarketSim AI. I can help you understand the simulators, risk metrics, or basic trading concepts. What would you like to learn today?" }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    
    // Simple mock response for demo
    setTimeout(() => {
      let response = "That's an interesting question about the markets. Specifically in our simulator, we use stochastic models to mimic real-world price behavior.";
      if (userMsg.toLowerCase().includes('risk')) response = "Risk management is key. Try the Risk Lab to calculate your Value at Risk (VaR) and run Monte Carlo simulations.";
      if (userMsg.toLowerCase().includes('momentum')) response = "The Momentum Trend Engine uses positive feedback loops. It's great for simulating how trends accelerate during retail FOMO.";
      
      setMessages(prev => [...prev, { role: 'assistant', text: response }]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Toggle */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-8 right-8 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-cta flex items-center justify-center shadow-2xl shadow-primary/40 z-50 text-white cursor-pointer",
          isOpen && "hidden"
        )}
      >
        <Bot className="w-8 h-8" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-surface animate-pulse" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-8 right-8 w-[400px] h-[600px] glass overflow-hidden z-[100] flex flex-col shadow-2xl shadow-black/80 ring-1 ring-primary/20"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-primary/10 to-cta/10 border-b border-card-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-cta flex items-center justify-center border border-primary/20 shadow-lg shadow-primary/20">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    MarketSim AI
                    <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                  </h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                    <span className="text-[10px] text-muted font-bold uppercase tracking-widest">Active Assistant</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/5 rounded-lg text-muted hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.map((m, i) => (
                <div key={i} className={cn(
                  "flex gap-3",
                  m.role === 'user' ? "flex-row-reverse" : "flex-row"
                )}>
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border",
                    m.role === 'assistant' ? "bg-primary/10 border-primary/20 text-primary" : "bg-surface-2 border-card-border text-muted"
                  )}>
                    {m.role === 'assistant' ? <Bot className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
                  </div>
                  <div className={cn(
                    "max-w-[80%] p-4 rounded-2xl text-[13px] leading-relaxed shadow-sm",
                    m.role === 'assistant' ? "bg-surface-2/50 border border-card-border text-slate-200" : "bg-primary text-white font-medium"
                  )}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Suggestions */}
            <div className="px-6 py-3 border-t border-card-border bg-surface-2/20">
              <p className="text-[9px] text-muted font-bold uppercase tracking-widest mb-2">Popular Academy Topics</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { icon: Zap, label: 'Momentum Strat' },
                  { icon: ShieldCheck, label: 'VaR Metrics' },
                  { icon: TrendingUp, label: 'Equity Risk' },
                ].map((s, i) => (
                  <button key={i} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface-2/50 border border-card-border hover:bg-surface-2 hover:border-primary/30 transition-all text-[10px] font-bold text-slate-300">
                    <s.icon className="w-3 h-3 text-primary" />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-card-border bg-surface/50">
              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about risk, strategies, or simulation..."
                  className="w-full bg-surface-2 border border-card-border rounded-xl py-3 pl-4 pr-12 text-sm text-white placeholder:text-muted/50 focus:outline-none focus:border-primary/50 transition-all"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[9px] text-muted mt-3 text-center">Powered by Virality AI. Market data simulated for educational use.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
