'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Target, Sparkles, GraduationCap, Cpu } from 'lucide-react';
import { timelineEvents } from '@/data/timeline';
import type React from 'react';

type Stage = {
  id: 'student' | 'engineer' | 'ai_engineer' | 'researcher' | 'ai_scientist';
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  description: string;
  timelineTypes: Array<string>;
  accent: string;
};

const stages: Stage[] = [
  {
    id: 'student',
    label: 'Student',
    icon: GraduationCap,
    description: 'Foundations in computer engineering and early IoT exposure.',
    timelineTypes: ['education', 'milestone'],
    accent: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'engineer',
    label: 'Engineer',
    icon: Cpu,
    description: 'Shipping systems across software, cloud fundamentals, and practical development.',
    timelineTypes: ['project', 'milestone'],
    accent: 'from-indigo-500 to-purple-500',
  },
  {
    id: 'ai_engineer',
    label: 'AI Engineer',
    icon: Sparkles,
    description: 'Building AI/ML pipelines, model training, and applied intelligence.',
    timelineTypes: ['project', 'competition', 'milestone'],
    accent: 'from-violet-500 to-cyan-500',
  },
  {
    id: 'researcher',
    label: 'Researcher',
    icon: Target,
    description: 'Deep research into vision, datasets, and experimental validation.',
    timelineTypes: ['achievement', 'project'],
    accent: 'from-amber-500 to-orange-500',
  },
  {
    id: 'ai_scientist',
    label: 'AI Scientist',
    icon: Target,
    description: 'Long-term goal: contribute to frontier AI with reproducible research.',
    timelineTypes: ['achievement', 'milestone', 'competition'],
    accent: 'from-emerald-500 to-teal-500',
  },
];

export default function CareerRoadmap() {
  const [activeStageId, setActiveStageId] = useState<Stage['id']>('ai_engineer');

  const progress = useMemo(() => {
    // Simple heuristic: count timeline events matching stage type bucket.
    // Later we can map exact milestones; for now it drives UI progress bars.
    const map = new Map<Stage['id'], number>();
    for (const s of stages) map.set(s.id, 0);
    for (const e of timelineEvents) {
      for (const s of stages) {
        if (s.timelineTypes.includes(e.type)) map.set(s.id, (map.get(s.id) ?? 0) + 1);
      }
    }
    // Normalize to 0-100
    const max = Math.max(...Array.from(map.values()), 1);
    const normalized = stages.map((s) => {
      const v = map.get(s.id) ?? 0;
      return { id: s.id, value: Math.round((v / max) * 100) };
    });
    return Object.fromEntries(normalized.map((x) => [x.id, x.value]));
  }, []);

  const activeStage = stages.find((s) => s.id === activeStageId) ?? stages[2];

  const stageMilestones = useMemo(() => {
    const events = timelineEvents
      .filter((e) => activeStage.timelineTypes.includes(e.type))
      .slice(0, 4);

    return events;
  }, [activeStage]);

  return (
    <section id="roadmap" aria-label="Career roadmap" className="py-16 bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold gradient-text">Career Roadmap</h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
              Student → Engineer → AI Engineer → Researcher → AI Scientist. Click stages to see milestones.
            </p>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Progress is derived from timeline buckets.</div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="glass rounded-2xl border border-slate-200/50 dark:border-slate-700/30 p-6">
            <div className="space-y-4">
              {stages.map((s, idx) => {
                const isActive = s.id === activeStageId;
                const Icon = s.icon;
                const p = progress[s.id as keyof typeof progress] ?? 0;

                return (
                  <motion.button
                    key={s.id}
                    onClick={() => setActiveStageId(s.id)}
                    whileHover={{ y: -3 }}
                    className={`w-full text-left rounded-2xl border p-4 transition-all ${
                      isActive
                        ? 'border-indigo-300/50 bg-white/70 dark:bg-slate-900/30 shadow-lg'
                        : 'border-slate-200/60 dark:border-slate-700/30 bg-transparent hover:bg-white/40 dark:hover:bg-slate-900/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.accent} flex items-center justify-center border border-white/10`}>
                          <Icon size={18} className="text-white" />
                        </div>
                        <div>
                          <div className="font-extrabold text-slate-900 dark:text-white">{s.label}</div>
                          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{s.description}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-indigo-500 dark:text-indigo-300">{p}%</div>
                        <div className="mt-2 h-2 w-20 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <motion.div
                            initial={false}
                            animate={{ width: `${p}%` }}
                            className={`h-full bg-gradient-to-r ${s.accent}`}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                      </div>
                    </div>

                    {idx < stages.length - 1 && (
                      <div className="mt-4 flex items-center gap-2 text-slate-400">
                        <ArrowRight size={14} />
                        <span className="text-xs">Next</span>
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="glass rounded-2xl border border-slate-200/50 dark:border-slate-700/30 p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activeStage.accent} flex items-center justify-center border border-white/10`}>
                  {(() => {
                    const Icon = activeStage.icon;
                    return <Icon size={18} className="text-white" />;
                  })()}
                </div>
                <div>
                  <div className="font-extrabold text-slate-900 dark:text-white">{activeStage.label} Milestones</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Curated from the portfolio timeline</div>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <AnimatePresence>
                {stageMilestones.length ? (
                  stageMilestones.map((m) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="rounded-xl border border-slate-200/60 dark:border-slate-700/30 p-4 bg-white/50 dark:bg-slate-900/20"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                            <span className="text-lg">{m.icon ?? '•'}</span>
                            {m.title}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">{m.description}</div>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{m.date}</div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-sm text-slate-500 dark:text-slate-400">No milestones found for this stage yet.</div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-5 text-xs text-slate-500 dark:text-slate-400">
              Goal: upgrade the mapping to precise milestones as the timeline data grows.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

