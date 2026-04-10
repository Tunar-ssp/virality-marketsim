'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Search, ArrowRight, CheckCircle, XCircle, Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const CONCEPTS = [
  {
    id: 'var',
    title: 'Value at Risk (VaR)',
    category: 'Risk Management',
    difficulty: 'Intermediate',
    summary: 'VaR estimates the maximum loss a portfolio might experience at a given confidence level over a specific time period.',
    details: 'For example, a 1-day 95% VaR of $10,000 means there is a 95% chance your portfolio will not lose more than $10,000 in a single day. VaR is calculated using historical simulation, variance-covariance, or Monte Carlo methods.',
    tryRoute: '/risk',
  },
  {
    id: 'dca',
    title: 'Dollar-Cost Averaging',
    category: 'Strategy',
    difficulty: 'Beginner',
    summary: 'Invest a fixed amount at regular intervals, regardless of the asset price.',
    details: 'DCA reduces the impact of volatility by spreading purchases over time. You buy more shares when prices are low and fewer when prices are high. Over time, this averages your cost basis and reduces timing risk.',
    tryRoute: '/strategies',
  },
  {
    id: 'sharpe',
    title: 'Sharpe Ratio',
    category: 'Metrics',
    difficulty: 'Intermediate',
    summary: 'Measures risk-adjusted return by comparing excess return to standard deviation.',
    details: 'Sharpe Ratio = (Portfolio Return - Risk-Free Rate) / Portfolio Std Dev. A ratio above 1 is considered acceptable, above 2 is very good, and above 3 is excellent. It helps compare strategies with different risk profiles.',
    tryRoute: '/simulator',
  },
  {
    id: 'monte-carlo',
    title: 'Monte Carlo Simulation',
    category: 'Risk Management',
    difficulty: 'Advanced',
    summary: 'Uses random sampling to model probability distributions of possible outcomes.',
    details: 'Monte Carlo simulation generates thousands of random price paths based on historical volatility and drift parameters. This allows you to estimate the probability of different portfolio outcomes and stress-test your strategy.',
    tryRoute: '/risk',
  },
  {
    id: 'drawdown',
    title: 'Maximum Drawdown',
    category: 'Risk Management',
    difficulty: 'Beginner',
    summary: 'The largest peak-to-trough decline in portfolio value during a specific period.',
    details: 'If your portfolio reached $110,000 and then fell to $90,000, your maximum drawdown is -18.2%. This metric helps assess the worst-case scenario and is critical for determining position sizing and risk tolerance.',
    tryRoute: '/risk',
  },
  {
    id: 'correlation',
    title: 'Asset Correlation',
    category: 'Portfolio Theory',
    difficulty: 'Intermediate',
    summary: 'Measures how two assets move relative to each other, from -1 (opposite) to +1 (identical).',
    details: 'Low or negative correlations between portfolio assets reduce overall risk through diversification. For example, gold often has a negative correlation with stocks, providing a hedge during market downturns.',
    tryRoute: '/risk',
  },
];

const QUIZ_QUESTIONS = [
  {
    question: 'What does a Sharpe Ratio of 2.0 indicate?',
    options: ['Poor risk-adjusted returns', 'Average returns', 'Very good risk-adjusted returns', 'Excessive risk'],
    correct: 2,
  },
  {
    question: 'What is the primary benefit of Dollar-Cost Averaging?',
    options: ['Maximizes short-term gains', 'Reduces impact of volatility', 'Eliminates all risk', 'Increases leverage'],
    correct: 1,
  },
  {
    question: 'A 95% VaR of $5,000 means:',
    options: ['You will always lose $5,000', 'There is a 5% chance of losing more than $5,000', 'You will gain $5,000', 'Your portfolio is worth $5,000'],
    correct: 1,
  },
];

export default function LearnPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const filtered = CONCEPTS.filter(c =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const correctCount = Object.entries(quizAnswers).filter(([qi, ai]) => QUIZ_QUESTIONS[parseInt(qi)].correct === ai).length;

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h2 className="text-3xl font-bold text-white">Learning Center</h2>
        <p className="text-slate-400 mt-1">Master investment concepts and test your knowledge with interactive quizzes.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Concepts */}
        <div className="xl:col-span-2 space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search concepts..." className="w-full bg-slate-900 border border-card-border rounded-lg py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50" />
          </div>

          <div className="space-y-4">
            {filtered.map((concept, i) => (
              <motion.div key={concept.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="glass overflow-hidden"
              >
                <button onClick={() => setExpandedId(expandedId === concept.id ? null : concept.id)}
                  className="w-full p-5 flex items-start justify-between cursor-pointer hover:bg-white/[0.02] transition-colors text-left">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={cn("px-2 py-0.5 rounded text-[9px] font-bold uppercase",
                        concept.difficulty === 'Beginner' ? "bg-green-500/10 text-green-500" :
                        concept.difficulty === 'Intermediate' ? "bg-primary/10 text-primary" :
                        "bg-red-500/10 text-red-500"
                      )}>{concept.difficulty}</span>
                      <span className="text-[9px] text-slate-600">•</span>
                      <span className="text-[9px] text-slate-500 uppercase tracking-wider font-bold">{concept.category}</span>
                    </div>
                    <h4 className="font-bold text-white">{concept.title}</h4>
                    <p className="text-xs text-slate-400 mt-1">{concept.summary}</p>
                  </div>
                  {expandedId === concept.id ? <ChevronUp className="w-5 h-5 text-slate-500 ml-4" /> : <ChevronDown className="w-5 h-5 text-slate-500 ml-4" />}
                </button>
                {expandedId === concept.id && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }}
                    className="px-5 pb-5 border-t border-white/5">
                    <p className="text-sm text-slate-300 leading-relaxed mt-4">{concept.details}</p>
                    <a href={concept.tryRoute}
                      className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                      Try this in Simulator <ArrowRight className="w-3 h-3" />
                    </a>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quiz */}
        <div className="glass p-6 h-fit sticky top-24">
          <div className="flex items-center gap-2 mb-6">
            <Lightbulb className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-white">Quick Quiz</h3>
          </div>

          <div className="space-y-6">
            {QUIZ_QUESTIONS.map((q, qi) => (
              <div key={qi}>
                <p className="text-sm text-white font-medium mb-3">{qi + 1}. {q.question}</p>
                <div className="space-y-2">
                  {q.options.map((opt, oi) => {
                    const isSelected = quizAnswers[qi] === oi;
                    const isCorrect = showResults && q.correct === oi;
                    const isWrong = showResults && isSelected && q.correct !== oi;
                    return (
                      <button key={oi}
                        onClick={() => !showResults && setQuizAnswers(prev => ({ ...prev, [qi]: oi }))}
                        className={cn(
                          "w-full text-left px-3 py-2 rounded-lg text-xs transition-all border",
                          isCorrect ? "bg-green-500/10 border-green-500/30 text-green-400" :
                          isWrong ? "bg-red-500/10 border-red-500/30 text-red-400" :
                          isSelected ? "bg-primary/10 border-primary/30 text-primary" :
                          "bg-white/[0.03] border-white/5 text-slate-400 hover:bg-white/5"
                        )}>
                        <div className="flex items-center gap-2">
                          {isCorrect && <CheckCircle className="w-3 h-3 text-green-500" />}
                          {isWrong && <XCircle className="w-3 h-3 text-red-500" />}
                          {opt}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-white/5">
            {!showResults ? (
              <button onClick={() => setShowResults(true)}
                disabled={Object.keys(quizAnswers).length < QUIZ_QUESTIONS.length}
                className="w-full py-2.5 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 disabled:opacity-50">
                Check Answers
              </button>
            ) : (
              <div className="text-center">
                <p className="text-lg font-bold text-white">{correctCount}/{QUIZ_QUESTIONS.length} Correct</p>
                <p className="text-xs text-slate-400 mt-1">
                  {correctCount === QUIZ_QUESTIONS.length ? '🎉 Perfect score!' : 'Keep learning!'}
                </p>
                <button onClick={() => { setQuizAnswers({}); setShowResults(false); }}
                  className="mt-3 text-xs text-primary font-bold hover:underline">
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
