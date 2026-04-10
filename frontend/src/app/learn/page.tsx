'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Search, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Target, 
  GraduationCap, 
  PlayCircle, 
  ChevronRight, 
  Bot, 
  Sparkles,
  Info,
  CheckCircle2,
  Lock,
  MessageSquare,
  Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';

const MODULES = [
  {
    id: 'intro',
    title: 'Market Fundamentals',
    category: 'Level 1',
    duration: '15 min',
    lessons: 4,
    progress: 100,
    icon: Globe,
    desc: 'Understanding order books, liquidity basics, and the psychology of price action.',
    locked: false,
  },
  {
    id: 'risk',
    title: 'Professional Risk Management',
    category: 'Level 2',
    duration: '45 min',
    lessons: 6,
    progress: 40,
    icon: ShieldCheck,
    desc: 'Mastering Value at Risk (VaR), position sizing, and the Kelly Criterion.',
    locked: false,
  },
  {
    id: 'algo',
    title: 'Algorithmic Architectures',
    category: 'Level 3',
    duration: '1.2 hr',
    lessons: 8,
    progress: 0,
    icon: Zap,
    desc: 'Designing mean-reversion and momentum bots using stochastic modeling.',
    locked: true,
  },
];

const CURATED_CONCEPTS = [
  { 
    title: 'Monte Carlo Path Analysis', 
    desc: 'Using random walks to project 10,000 potential outcomes for your portfolio.',
    tag: 'Advanced',
    color: 'text-primary'
  },
  { 
    title: 'Alpha vs Beta', 
    desc: 'Distinguishing between systematic market returns and skill-based technical edge.',
    tag: 'Intermediate',
    color: 'text-cta'
  },
  { 
    title: 'Drawdown Tolerance', 
    desc: 'The psychological impact and mathematical repair time of peak-to-trough losses.',
    tag: 'Beginner',
    color: 'text-success'
  },
];


export default function AcademyPage() {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Trading Academy
            <GraduationCap className="w-8 h-8 text-primary" />
          </h2>
          <p className="text-muted mt-2 text-lg">Interactive curriculum designed to transform beginners into algorithmic traders.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="bg-surface-2/50 border border-card-border px-6 py-4 rounded-2xl flex items-center gap-4">
              <div className="text-right">
                 <p className="text-[10px] font-black text-muted uppercase tracking-widest">Global Rank</p>
                 <p className="text-xl font-black text-white">#1,240</p>
              </div>
              <div className="w-px h-10 bg-card-border" />
              <div className="flex flex-col gap-1">
                 <div className="flex items-center gap-8 justify-between">
                    <span className="text-[10px] font-bold text-muted uppercase">EXP</span>
                    <span className="text-[10px] font-bold text-primary">2,450 / 5,000</span>
                 </div>
                 <div className="w-32 h-1.5 bg-surface-2 rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '49%' }} />
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Curriculum */}
        <div className="xl:col-span-2 space-y-8">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
              <input 
                type="text" 
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search curriculum, concepts, or simulators..." 
                className="w-full bg-surface-2 border border-card-border rounded-2xl py-4 pl-12 pr-6 text-sm text-white focus:outline-none focus:border-primary/50 focus:bg-surface-2/80 transition-all"
              />
           </div>

           <div className="space-y-6">
              <h4 className="text-xl font-bold text-white flex items-center gap-2 px-2">
                 Active Learning Path
              </h4>
              <div className="grid grid-cols-1 gap-4">
                {MODULES.map((m, i) => (
                  <motion.div 
                    key={m.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={cn(
                      "glass p-6 group transition-all relative overflow-hidden flex flex-col md:flex-row md:items-center gap-6",
                      m.locked ? "opacity-60 grayscale cursor-not-allowed" : "glass-hover cursor-pointer"
                    )}
                  >
                    <div className={cn(
                      "w-16 h-16 rounded-2xl bg-surface-2 border border-card-border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-lg",
                      m.progress === 100 ? "text-success border-success/20" : "text-primary"
                    )}>
                       {m.progress === 100 ? <CheckCircle2 className="w-8 h-8" /> : (m.locked ? <Lock className="w-6 h-6 text-muted" /> : <m.icon className="w-8 h-8" />)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                       <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-black text-primary uppercase tracking-widest">{m.category}</span>
                          <span className="text-muted text-[10px]">•</span>
                          <span className="text-muted text-[10px] font-bold">{m.duration}</span>
                       </div>
                       <h5 className="text-lg font-extrabold text-white mb-2">{m.title}</h5>
                       <p className="text-sm text-slate-400 leading-relaxed mb-4">{m.desc}</p>
                       <div className="flex items-center gap-3">
                          <div className="flex-1 max-w-[200px] h-1.5 bg-surface-2 rounded-full overflow-hidden">
                             <div className={cn("h-full", m.progress === 100 ? "bg-success" : "bg-primary")} style={{ width: `${m.progress}%` }} />
                          </div>
                          <span className="text-[10px] font-black text-muted uppercase tracking-widest">{m.progress}% Complete</span>
                       </div>
                    </div>

                    <div className="shrink-0 flex items-center justify-end">
                       <button className={cn(
                         "flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition-all",
                         m.locked ? "bg-surface-2 text-muted" : "bg-primary text-white shadow-lg shadow-primary/20 hover:scale-105"
                       )}>
                          {m.progress === 100 ? 'Review Lesson' : (m.locked ? 'Unlock Module' : 'Resume Lesson')}
                          <ChevronRight className="w-4 h-4" />
                       </button>
                    </div>
                  </motion.div>
                ))}
              </div>
           </div>
        </div>

        {/* AI & Quick Insights Sidebar */}
        <div className="space-y-8">
           <div className="glass p-8 bg-gradient-to-br from-primary/10 via-transparent to-cta/10 border-primary/20 relative group">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors" />
              <div className="flex items-center gap-4 mb-6">
                 <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-cta flex items-center justify-center border border-primary/20 shadow-lg shadow-primary/20">
                    <Bot className="w-7 h-7 text-white" />
                 </div>
                 <div>
                    <h4 className="text-lg font-extrabold text-white flex items-center gap-2">
                       Academy AI
                       <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                    </h4>
                    <p className="text-[11px] text-muted font-bold uppercase tracking-widest">Dedicated Tutor</p>
                 </div>
              </div>
              
              <div className="bg-surface-2/50 border border-card-border p-4 rounded-xl mb-6 italic text-[13px] text-slate-300 leading-relaxed">
                 "Hello Trader! I see you're starting Level 2. I've analyzed your recent simulations and noticed you're over-leveraging on high-volatility pairs. Let's focus on the Kelly Criterion lesson next."
              </div>

              <button className="w-full py-4 bg-white text-black rounded-xl font-black text-sm shadow-xl shadow-white/10 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
                 <MessageSquare className="w-4 h-4 fill-current" />
                 Open Tutor Session
              </button>
           </div>

           <div className="glass p-8 space-y-8">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                 <Zap className="w-5 h-5 text-primary" />
                 Smart Glossary
              </h4>
              <div className="space-y-6">
                {CURATED_CONCEPTS.map((c, i) => (
                  <div key={i} className="group cursor-help">
                     <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-black text-white group-hover:text-primary transition-colors">{c.title}</span>
                        <span className={cn("text-[8px] font-black uppercase px-2 py-0.5 rounded-md bg-surface-2 border border-card-border", c.color)}>
                           {c.tag}
                        </span>
                     </div>
                     <p className="text-[11px] text-muted leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
              <button className="w-full py-3 border border-card-border text-[10px] font-black text-muted uppercase tracking-[0.2em] rounded-xl hover:bg-surface-2 transition-all">
                 Browse 50+ Concepts
              </button>
           </div>

           <div className="glass p-8 bg-surface-2/30 border-dashed">
              <div className="flex items-center gap-3 mb-4">
                 <Info className="w-5 h-5 text-muted" />
                 <h4 className="text-sm font-bold text-white uppercase tracking-widest">Certification</h4>
              </div>
              <p className="text-[11px] text-muted leading-relaxed mb-6">
                 Complete all 3 levels to unlock the <span className="text-primary font-bold italic">"Alpha Certified"</span> badge and get access to the high-throughput Alpaca API bridge.
              </p>
              <div className="h-1.5 w-full bg-surface-2 rounded-full overflow-hidden">
                 <div className="h-full bg-surface-2 border-r-2 border-primary" style={{ width: '40%' }} />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
