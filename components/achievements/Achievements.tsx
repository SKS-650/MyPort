'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, Award, Zap, Calendar } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { achievements, type AchievementCategory } from '@/data/achievements';

const categories: Array<'All' | AchievementCategory> = ['All', 'GPA', 'Award', 'Competition', 'Hackathon', 'Recognition'];

const categoryConfig: Record<AchievementCategory, { icon: React.ElementType; color: string; bg: string }> = {
  GPA: { icon: Star, color: 'text-amber-500', bg: 'from-amber-500 to-yellow-400' },
  Award: { icon: Trophy, color: 'text-violet-500', bg: 'from-violet-500 to-purple-400' },
  Competition: { icon: Zap, color: 'text-blue-500', bg: 'from-blue-500 to-cyan-400' },
  Hackathon: { icon: Award, color: 'text-green-500', bg: 'from-green-500 to-emerald-400' },
  Recognition: { icon: Star, color: 'text-rose-500', bg: 'from-rose-500 to-pink-400' },
};

export default function Achievements() {
  const [activeFilter, setActiveFilter] = useState<'All' | AchievementCategory>('All');

  const filtered =
    activeFilter === 'All'
      ? achievements
      : achievements.filter((a) => a.category === activeFilter);

  return (
    <section id="achievements" className="py-20 bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Achievements"
          subtitle="Awards, competitions, hackathons, and recognition throughout my academic journey"
        />

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-amber-500 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((item, i) => {
              const config = categoryConfig[item.category];
              const Icon = config.icon;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30 card-hover relative overflow-hidden"
                >
                  {/* Background gradient accent */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${config.bg} opacity-5 rounded-full translate-x-8 -translate-y-8`} />

                  {/* Rank badge */}
                  {item.rank && (
                    <div className={`absolute top-4 right-4 px-2 py-1 bg-gradient-to-r ${config.bg} text-white text-xs font-bold rounded-lg`}>
                      {item.rank}
                    </div>
                  )}

                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${config.bg} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="text-white" size={22} />
                  </div>

                  <span className={`text-xs font-bold uppercase tracking-wider ${config.color} mb-2 block`}>
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
                    {item.issuer && (
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {item.issuer}
                      </span>
                    )}
                    <span className="text-xs text-slate-400 flex items-center gap-1 ml-auto">
                      <Calendar size={11} />
                      {new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
