'use client';

import { motion } from 'framer-motion';
import { Star, GitFork, GitBranch, ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/icons/SocialIcons';
import SectionHeading from '@/components/common/SectionHeading';
import Link from 'next/link';
import type { GitHubRepo, GitHubStats } from '@/types';

const LANG_COLORS: Record<string, string> = {
  Python: '#3776AB', TypeScript: '#3178C6', JavaScript: '#F7DF1E',
  'Jupyter Notebook': '#DA5B0B', 'C++': '#00599C', default: '#6366f1',
};

interface Props { repos: GitHubRepo[]; stats: GitHubStats }

export default function GithubStats({ repos, stats }: Props) {
  const featured = repos.slice(0, 6);
  const total = Object.values(stats.languages).reduce((a, b) => a + b, 0);

  return (
    <section id="github" className="py-20 bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="GitHub Activity" subtitle="Open source contributions and project repositories" />

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Star, label: 'Stars', value: stats.totalStars, color: 'text-amber-500' },
            { icon: GitFork, label: 'Forks', value: stats.totalForks, color: 'text-cyan-500' },
            { icon: GitBranch, label: 'Repos', value: stats.totalRepos, color: 'text-indigo-500' },
            { icon: GithubIcon, label: 'Followers', value: stats.followers, color: 'text-slate-500' },
          ].map(({ icon: Icon, label, value, color }, i) => (
            <motion.div key={label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="glass rounded-2xl p-5 border border-slate-200/50 dark:border-slate-700/30 text-center">
              <Icon className={`${color} mx-auto mb-2`} size={22} />
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
              <div className="text-xs text-slate-500 mt-1">{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Language bar */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30 mb-10">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Language Distribution</p>
          <div className="flex h-3 rounded-full overflow-hidden gap-0.5 mb-3">
            {Object.entries(stats.languages).map(([l, count]) => (
              <div key={l} className="h-full" style={{ width: `${(count / total) * 100}%`, backgroundColor: LANG_COLORS[l] || LANG_COLORS.default }} title={l} />
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {Object.entries(stats.languages).map(([l, count]) => (
              <span key={l} className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: LANG_COLORS[l] || LANG_COLORS.default }} />
                {l} <span className="text-slate-400">{Math.round((count / total) * 100)}%</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Repos grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {featured.map((repo, i) => (
            <motion.a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5 border border-slate-200/50 dark:border-slate-700/30 group card-hover block">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <GithubIcon size={15} className="text-slate-400" />
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-indigo-500 transition-colors truncate">{repo.name}</h3>
                </div>
                <ExternalLink size={13} className="text-slate-300 group-hover:text-indigo-400 flex-shrink-0" />
              </div>
              <p className="text-xs text-slate-500 mb-3 line-clamp-2 min-h-[2.5rem]">{repo.description || 'No description.'}</p>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                {repo.language && (
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: LANG_COLORS[repo.language] || LANG_COLORS.default }} />
                    {repo.language}
                  </span>
                )}
                <span className="flex items-center gap-1"><Star size={10} />{repo.stargazers_count}</span>
                <span className="flex items-center gap-1"><GitFork size={10} />{repo.forks_count}</span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="text-center">
          <Link href="/github"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold rounded-xl shadow-lg hover:opacity-90 transition-opacity">
            <GithubIcon size={18} /> View All Repositories
          </Link>
        </div>
      </div>
    </section>
  );
}
