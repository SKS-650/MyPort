'use client';

import { motion } from 'framer-motion';
import { FlaskConical, BookOpen, Target, Lightbulb, Calendar, ExternalLink } from 'lucide-react';
import { researchItems, publications, researchInterests, futureGoals } from '@/data/research';
import { formatDate } from '@/lib/utils';

const statusConfig = {
  ongoing: { label: 'Ongoing', color: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300', dot: 'bg-green-500' },
  completed: { label: 'Completed', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300', dot: 'bg-blue-500' },
  planned: { label: 'Planned', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300', dot: 'bg-amber-500' },
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4"><span className="gradient-text">Research</span></h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Exploring the frontiers of AI, ML, and IoT through rigorous research and innovation
          </p>
          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-500 mx-auto" />
        </motion.div>

        {/* Research Interests */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <Lightbulb className="text-indigo-500" size={24} /> Research Interests
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {researchInterests.map((r, i) => (
              <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }} whileHover={{ y: -4 }}
                className="glass rounded-2xl p-5 border border-slate-200/50 dark:border-slate-700/30">
                <div className="mb-3 inline-flex h-10 min-w-10 items-center justify-center rounded-xl bg-indigo-500/10 px-2 text-xs font-bold text-indigo-500">
                  {r.icon}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">{r.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{r.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Research Projects */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <FlaskConical className="text-cyan-500" size={24} /> Research Projects
          </h2>
          <div className="space-y-4">
            {researchItems.map((item, i) => {
              const sc = statusConfig[item.status];
              return (
                <motion.div key={item.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white flex-1">{item.title}</h3>
                    <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${sc.color}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${sc.dot} ${item.status === 'ongoing' ? 'animate-pulse' : ''}`} />
                      {sc.label}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">{item.description}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs text-slate-400 flex items-center gap-1"><Calendar size={11} />{formatDate(item.date)}</span>
                    <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs rounded-full">{item.area}</span>
                    {item.tags.map(t => (
                      <span key={t} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs rounded-full">{t}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Publications */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <BookOpen className="text-purple-500" size={24} /> Publications
          </h2>
          <div className="space-y-4">
            {publications.map((pub, i) => (
              <motion.div key={pub.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex-1 leading-tight">{pub.title}</h3>
                  <span className="px-2 py-0.5 bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 text-xs font-bold rounded-full capitalize">
                    {pub.type}
                  </span>
                </div>
                <p className="text-sm text-indigo-500 font-medium mb-1">{pub.venue} / {pub.year}</p>
                <p className="text-sm text-slate-500 mb-3">{pub.authors.join(', ')}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">{pub.abstract}</p>
                {pub.link && (
                  <a href={pub.link} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-indigo-500 hover:underline">
                    <ExternalLink size={13} /> View Paper
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Future Goals */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <Target className="text-emerald-500" size={24} /> Future Research Goals
          </h2>
          <div className="glass rounded-2xl p-6 border border-emerald-100/20 dark:border-emerald-900/20">
            <ul className="space-y-3">
              {futureGoals.map((goal, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                  <span className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {goal}
                </motion.li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
