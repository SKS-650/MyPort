'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Cpu, Package, Shield, Sparkles } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { projects, type ProjectCategory } from '@/data/projects';

type ShowCategory = 'AI Projects' | 'Machine Learning Projects' | 'Computer Vision Projects' | 'IoT Projects' | 'Research Projects';

const categoryMap: Record<ShowCategory, { filter: (p: typeof projects[number]) => boolean; icon: React.ComponentType<{ size?: number; className?: string }>; gradient: string }> = {
  'AI Projects': {
    filter: (p) => p.categories.includes('AI/ML'),
    icon: Sparkles,
    gradient: 'from-indigo-500/30 to-cyan-500/10',
  },
  'Machine Learning Projects': {
    filter: (p) => p.categories.includes('AI/ML') && p.technologies.some((t) => /tensorflow|pytorch|sklearn|pandas/i.test(t)),
    icon: BrainCircuit,
    gradient: 'from-violet-500/30 to-indigo-500/10',
  },
  'Computer Vision Projects': {
    filter: (p) => p.technologies.some((t) => /opencv|vision|resnet|yolo/i.test(t)),
    icon: Cpu,
    gradient: 'from-cyan-500/30 to-sky-500/10',
  },
  'IoT Projects': {
    filter: (p) => p.categories.includes('IoT'),
    icon: Package,
    gradient: 'from-emerald-500/30 to-teal-500/10',
  },
  'Research Projects': {
    filter: (p) => p.categories.includes('Research'),
    icon: Shield,
    gradient: 'from-amber-500/30 to-orange-500/10',
  },
};

const categories: ShowCategory[] = [
  'AI Projects',
  'Machine Learning Projects',
  'Computer Vision Projects',
  'IoT Projects',
  'Research Projects',
];

export default function AIShowcase() {
  const [active, setActive] = useState<ShowCategory>('AI Projects');

  const filtered = useMemo(() => {
    const cfg = categoryMap[active];
    return projects.filter(cfg.filter);
  }, [active]);

  return (
    <section aria-label="AI/ML showcase" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="AI/ML Showcase"
          subtitle="Dedicated surfaces for AI, ML, Computer Vision, IoT, and research work."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                active === c
                  ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white border-indigo-500/30 shadow-lg shadow-indigo-500/25'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border-slate-200/60 dark:border-slate-700/40'
              }`}
            >
              {c}
            </button>
          ))}
        </motion.div>

        <div className="mt-8">
          <div className="glass rounded-2xl border border-slate-200/50 dark:border-slate-700/30 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200/50 dark:border-slate-700/30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {(() => {
                  const cfg = categoryMap[active];
                  const Icon = cfg.icon;
                  return (
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cfg.gradient} flex items-center justify-center border border-white/10`}>
                      <Icon size={18} className="text-indigo-200" />
                    </div>
                  );
                })()}
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{active}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{filtered.length} items curated from your portfolio data.</p>
                </div>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">Premium curated view</span>
            </div>

            <div className="p-5 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnimatePresence>
                {filtered.slice(0, 9).map((p) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    whileHover={{ y: -6 }}
                    className="rounded-2xl border border-slate-200/60 dark:border-slate-700/30 bg-white/60 dark:bg-slate-900/20 p-5 card-hover"
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{p.title}</h4>
                      <span className="text-xs text-indigo-500 dark:text-indigo-300 font-bold">{new Date(p.date).getFullYear()}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3 line-clamp-3">{p.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {p.technologies.slice(0, 4).map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-semibold">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <a
                        href={`/projects/${p.slug}`}
                        className="text-xs font-bold text-indigo-500 hover:underline"
                      >
                        View details →
                      </a>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">{p.categories.join(' • ')}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

