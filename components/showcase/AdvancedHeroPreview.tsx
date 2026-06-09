'use client';

import { motion } from 'framer-motion';
import { Bot, Terminal, Sparkles } from 'lucide-react';

export default function AdvancedHeroPreview() {
  return (
    <div className="relative mt-7">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-2 gap-3"
      >
        <div className="glass rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-2">
            <Bot size={16} className="text-indigo-300" />
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-200">AI Assistant</span>
          </div>
          <div className="mt-2 text-sm text-slate-200/90">
            Ask “Who am I?” and get data-backed answers.
          </div>
        </div>

        <div className="glass rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-2">
            <Terminal size={16} className="text-cyan-200" />
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-200">Terminal</span>
          </div>
          <div className="mt-2 text-sm text-slate-200/90">
            Type commands like <span className="font-bold">projects</span> or <span className="font-bold">skills</span>.
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, delay: 0.45 }}
        className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-300"
      >
        <Sparkles size={14} className="text-cyan-300" />
        Premium SaaS interactions powered by portfolio data
      </motion.div>
    </div>
  );
}

