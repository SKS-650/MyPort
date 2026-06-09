'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, ExternalLink, Code2, Users, GitBranch } from 'lucide-react';
import type { GitHubRepo, GitHubStats } from '@/types';
import { GithubIcon } from '@/components/icons/SocialIcons';

interface Props { repos: GitHubRepo[]; stats: GitHubStats }

const LANG_COLORS: Record<string, string> = {
  Python: '#3776AB', TypeScript: '#3178C6', JavaScript: '#F7DF1E',
  'Jupyter Notebook': '#DA5B0B', 'C++': '#00599C', default: '#6366f1',
};

export default function GitHubPageClient({ repos, stats }: Props) {
  const [search, setSearch] = useState('');
  const [lang, setLang] = useState('All');

  const languages = ['All', ...Object.keys(stats.languages).sort((a, b) => stats.languages[b] - stats.languages[a])];

  const filtered = repos.filter(r => {
    const q = search.toLowerCase();
    const matchQ = !q || r.name.toLowerCase().includes(q) || (r.description || '').toLowerCase().includes(q);
    const matchL = lang === 'All' || r.language === lang;
    return matchQ && matchL;
  });

  // Language chart percentages
  const total = Object.values(stats.languages).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold mb-4"><span className="gradient-text">GitHub</span></h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">Open source projects, contributions and stats</p>
          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-500 mx-auto" />
        </motion.div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-12">
          {[
            { icon: Star, label: 'Total Stars', value: stats.totalStars, color: 'text-amber-500' },
            { icon: GitFork, label: 'Total Forks', value: stats.totalForks, color: 'text-cyan-500' },
            { icon: GitBranch, label: 'Repositories', value: stats.totalRepos, color: 'text-indigo-500' },
            { icon: Users, label: 'Followers', value: stats.followers, color: 'text-green-500' },
            { icon: Code2, label: 'Following', value: stats.following, color: 'text-purple-500' },
          ].map(({ icon: Icon, label, value, color }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-2xl p-5 border border-slate-200/50 dark:border-slate-700/30 text-center">
              <Icon className={`${color} mx-auto mb-2`} size={22} />
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
              <div className="text-xs text-slate-500 mt-1">{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Language Distribution */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30 mb-10">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5">Language Distribution</h2>
          {/* Bar */}
          <div className="flex h-4 rounded-full overflow-hidden mb-4 gap-0.5">
            {Object.entries(stats.languages).map(([l, count]) => (
              <div key={l} className="h-full transition-all"
                style={{ width: `${(count / total) * 100}%`, backgroundColor: LANG_COLORS[l] || LANG_COLORS.default }}
                title={`${l}: ${Math.round((count / total) * 100)}%`} />
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {Object.entries(stats.languages).map(([l, count]) => (
              <div key={l} className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: LANG_COLORS[l] || LANG_COLORS.default }} />
                <span className="text-sm text-slate-600 dark:text-slate-400">{l}</span>
                <span className="text-xs text-slate-400">{Math.round((count / total) * 100)}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <input type="text" placeholder="Search repositories..." value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          <div className="flex flex-wrap gap-2">
            {languages.slice(0, 5).map(l => (
              <button key={l} onClick={() => setLang(l)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  lang === l ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-500'
                }`}>{l}</button>
            ))}
          </div>
        </div>

        {/* Repos Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((repo, i) => (
            <motion.a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.04 }} whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5 border border-slate-200/50 dark:border-slate-700/30 group block card-hover">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <GithubIcon size={16} className="text-slate-400 flex-shrink-0" />
                  <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-500 transition-colors text-sm leading-tight truncate">
                    {repo.name}
                  </h3>
                </div>
                <ExternalLink size={14} className="text-slate-300 group-hover:text-indigo-400 flex-shrink-0" />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2 leading-relaxed min-h-[2.5rem]">
                {repo.description || 'No description provided.'}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {repo.topics.slice(0, 3).map(t => (
                  <span key={t} className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 text-xs rounded-full">{t}</span>
                ))}
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400 border-t border-slate-200/50 dark:border-slate-700/50 pt-3">
                {repo.language && (
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: LANG_COLORS[repo.language] || LANG_COLORS.default }} />
                    {repo.language}
                  </span>
                )}
                <span className="flex items-center gap-1"><Star size={11} />{repo.stargazers_count}</span>
                <span className="flex items-center gap-1"><GitFork size={11} />{repo.forks_count}</span>
              </div>
            </motion.a>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-slate-500 py-12">No repositories match your search.</p>
        )}

        {/* Link to GitHub */}
        <div className="text-center mt-12">
          <a href="https://github.com/shyamkishorsah" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold rounded-xl shadow-lg hover:opacity-90 transition-opacity">
            <GithubIcon size={18} /> View All on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
