'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Cpu, GraduationCap, Target, Trophy, Sparkles } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { projects } from '@/data/projects';
import { certificates } from '@/data/certificates';
import { skillCategories } from '@/data/skills';
import { researchInterests, futureGoals } from '@/data/research';
import { getGitHubStats } from '@/lib/github';

// Keep it simple client-wise: compute counts locally + fetch GitHub stats via an API-like call.
// This component is optional to cache; next route-level caching already exists in lib.
export default function PersonalDashboard({ githubStats }: { githubStats?: Awaited<ReturnType<typeof getGitHubStats>> }) {
  const totalProjects = projects.length;
  const totalCertifications = certificates.length;

  const technologiesMastered = useMemo(() => {
    const techs = new Set<string>();
    for (const cat of skillCategories) {
      for (const s of cat.skills) techs.add(s.name);
    }
    return Array.from(techs).slice(0, 10);
  }, []);

  const research = useMemo(() => researchInterests.map((r) => r.title).slice(0, 6), []);
  const careerGoals = useMemo(() => futureGoals.slice(0, 4).map((g) => g).slice(0, 4), []);

  const safeStats =
      githubStats ??
    ({
      totalStars: 0,
      totalForks: 0,
      totalRepos: 0,
      followers: 0,
      following: 0,
      languages: {} as Record<string, number>,
    } as Awaited<ReturnType<typeof getGitHubStats>>);

  const cards = [
    { icon: Sparkles, label: 'Projects', value: totalProjects, sub: 'Shipped & experimental builds' },
    { icon: Trophy, label: 'Certifications', value: totalCertifications, sub: 'Credentials & specialization' },
    { icon: Cpu, label: 'Tech mastered', value: technologiesMastered.length, sub: technologiesMastered.join(', ') },
    { icon: GraduationCap, label: 'GitHub stars', value: safeStats.totalStars, sub: 'Open-source ecosystem' },
    { icon: Target, label: 'Research areas', value: research.length, sub: research.join(' • ') },
  ];

  return (
    <section aria-label="Personal dashboard" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Personal Dashboard"
          subtitle="A premium overview of projects, credentials, mastery, and research focus."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 mt-10"
        >
          {cards.map((c) => (
            <motion.div
              key={c.label}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-5 border border-slate-200/50 dark:border-slate-700/30 card-hover"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-2">
                  <c.icon size={18} className="text-indigo-400" />
                  <div className="text-xs font-bold uppercase tracking-wide text-slate-500">{c.label}</div>
                </div>
                <div className="text-slate-500 text-xs">↗</div>
              </div>
              <div className="text-3xl font-extrabold gradient-text mb-2">{c.value}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{c.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30"
          >
            <h3 className="font-bold text-slate-900 dark:text-white mb-3">Career Goals</h3>
            <ul className="space-y-2">
              {careerGoals.map((g, i) => (
                <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex gap-3">
                  <span className="mt-1 w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-white text-xs flex items-center justify-center font-bold">{i + 1}</span>
                  <span className="leading-relaxed">{g}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30"
          >
            <h3 className="font-bold text-slate-900 dark:text-white mb-3">Top Research Interests</h3>
            <div className="flex flex-wrap gap-2">
              {research.map((r) => (
                <span
                  key={r}
                  className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-xs font-semibold"
                >
                  {r}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

