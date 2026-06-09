'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Calendar, CheckCircle, AlertTriangle, Lightbulb, Rocket, BarChart2 } from 'lucide-react';
import { GithubIcon } from '@/components/icons/SocialIcons';
import type { Project } from '@/data/projects';
import { formatDate } from '@/lib/utils';

const categoryColors: Record<string, string> = {
  'AI/ML': 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  'IoT': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  'Web': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'Research': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  'Cybersecurity': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
};

interface Props { project: Project }

export default function ProjectDetail({ project }: Props) {
  const emoji = project.categories.includes('AI/ML') ? '🤖'
    : project.categories.includes('IoT') ? '🔌'
    : project.categories.includes('Web') ? '🌐' : '🔬';

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Back */}
      <div className="max-w-5xl mx-auto px-4 pt-24 pb-4">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-500 transition-colors">
          <ArrowLeft size={16} /> Back to Projects
        </Link>
      </div>

      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 bg-gradient-to-br from-indigo-900 via-slate-800 to-cyan-900 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-9xl opacity-10">{emoji}</div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-5xl mx-auto px-4 pb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex flex-wrap gap-2 mb-3">
              {project.categories.map(cat => (
                <span key={cat} className={`px-2 py-0.5 text-xs font-bold rounded-full ${categoryColors[cat] || ''}`}>{cat}</span>
              ))}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{project.title}</h1>
            <div className="flex items-center gap-4 text-slate-400 text-sm">
              <span className="flex items-center gap-1"><Calendar size={13} />{formatDate(project.date)}</span>
              {project.featured && <span className="text-amber-400 font-semibold">⭐ Featured</span>}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Overview</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{project.longDescription}</p>
            </motion.div>

            {/* Stats */}
            {project.stats && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {project.stats.map(s => (
                  <div key={s.label} className="glass rounded-xl p-4 text-center border border-indigo-100/20 dark:border-indigo-900/20">
                    <div className="text-2xl font-bold gradient-text">{s.value}</div>
                    <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Features */}
            {project.features && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <CheckCircle className="text-emerald-500" size={20} /> Key Features
                </h2>
                <ul className="space-y-2">
                  {project.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-600 dark:text-slate-400 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Challenges & Lessons */}
            <div className="grid md:grid-cols-2 gap-6">
              {project.challenges && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                  className="glass rounded-2xl p-6 border border-amber-100/20 dark:border-amber-900/20">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <AlertTriangle className="text-amber-500" size={18} /> Challenges
                  </h2>
                  <ul className="space-y-2">
                    {project.challenges.map((c, i) => (
                      <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
              {project.lessons && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                  className="glass rounded-2xl p-6 border border-cyan-100/20 dark:border-cyan-900/20">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <Lightbulb className="text-cyan-500" size={18} /> Lessons Learned
                  </h2>
                  <ul className="space-y-2">
                    {project.lessons.map((l, i) => (
                      <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>

            {/* Future Improvements */}
            {project.improvements && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                className="glass rounded-2xl p-6 border border-purple-100/20 dark:border-purple-900/20">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Rocket className="text-purple-500" size={20} /> Future Improvements
                </h2>
                <ul className="space-y-2">
                  {project.improvements.map((imp, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-600 dark:text-slate-400 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                      {imp}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Links */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Project Links</h3>
              <div className="space-y-3">
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors group">
                    <GithubIcon size={18} className="text-slate-500 group-hover:text-indigo-500" />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-indigo-500">GitHub Repository</span>
                  </a>
                )}
                {project.liveUrl && project.liveUrl !== '#' && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white rounded-xl hover:opacity-90 transition-opacity">
                    <ExternalLink size={18} />
                    <span className="text-sm font-medium">Live Demo</span>
                  </a>
                )}
              </div>
            </motion.div>

            {/* Tech Stack */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}
              className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <BarChart2 size={16} className="text-indigo-500" /> Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(t => (
                  <span key={t} className="px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-semibold rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* More Projects */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Navigation</h3>
              <Link href="/#projects"
                className="block w-full text-center px-4 py-3 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold rounded-xl text-sm hover:opacity-90 transition-opacity">
                ← All Projects
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
