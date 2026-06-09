'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookOpen, Code2, FlaskConical, FolderGit2, Search } from 'lucide-react';
import { blogPosts } from '@/data/blog';
import { projects } from '@/data/projects';
import { researchItems } from '@/data/research';
import { skillCategories } from '@/data/skills';

type SearchType = 'All' | 'Projects' | 'Blogs' | 'Skills' | 'Research';

type SearchResult = {
  type: Exclude<SearchType, 'All'>;
  title: string;
  description: string;
  href: string;
  meta: string;
  tags: string[];
};

const filters: SearchType[] = ['All', 'Projects', 'Blogs', 'Skills', 'Research'];

const typeConfig = {
  Projects: { icon: FolderGit2, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
  Blogs: { icon: BookOpen, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
  Skills: { icon: Code2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  Research: { icon: FlaskConical, color: 'text-purple-500', bg: 'bg-purple-500/10' },
};

const searchIndex: SearchResult[] = [
  ...projects.map((project) => ({
    type: 'Projects' as const,
    title: project.title,
    description: project.description,
    href: `/projects/${project.slug}`,
    meta: project.categories.join(' / '),
    tags: [...project.technologies, ...project.categories],
  })),
  ...blogPosts
    .filter((post) => post.published)
    .map((post) => ({
      type: 'Blogs' as const,
      title: post.title,
      description: post.description,
      href: `/blog/${post.slug}`,
      meta: `${post.category} / ${post.readingTime}`,
      tags: post.tags,
    })),
  ...skillCategories.flatMap((category) =>
    category.skills.map((skill) => ({
      type: 'Skills' as const,
      title: skill.name,
      description: `${skill.name} within ${category.title}, currently represented at ${skill.level}% proficiency.`,
      href: '/#skills',
      meta: category.title,
      tags: [category.title, skill.name],
    }))
  ),
  ...researchItems.map((item) => ({
    type: 'Research' as const,
    title: item.title,
    description: item.description,
    href: '/research',
    meta: `${item.area} / ${item.status}`,
    tags: item.tags,
  })),
];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState<SearchType>('All');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    return searchIndex.filter((item) => {
      const matchesType = activeType === 'All' || item.type === activeType;
      const haystack = [item.title, item.description, item.meta, ...item.tags].join(' ').toLowerCase();
      return matchesType && (!q || haystack.includes(q));
    });
  }, [activeType, query]);

  return (
    <main className="min-h-screen bg-white pt-24 pb-20 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            <span className="gradient-text">Search</span>
          </h1>
          <p className="mx-auto max-w-2xl text-slate-600 dark:text-slate-400">
            Explore projects, blogs, skills, and research from one focused search surface.
          </p>
        </motion.div>

        <div className="glass mb-8 rounded-2xl border border-slate-200/50 p-4 dark:border-slate-700/30">
          <label className="relative block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search AI, TensorFlow, ESP32, research, blogs..."
              className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>

          <div className="mt-4 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveType(filter)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  activeType === filter
                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-500 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-950/40'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
          <span>{results.length} results found</span>
          <span>{activeType === 'All' ? 'All content' : activeType}</span>
        </div>

        {results.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {results.map((item, index) => {
              const config = typeConfig[item.type];
              const Icon = config.icon;

              return (
                <motion.div
                  key={`${item.type}-${item.title}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.03, 0.3) }}
                >
                  <Link
                    href={item.href}
                    className="group block h-full rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${config.bg} ${config.color}`}>
                        <Icon size={14} />
                        {item.type}
                      </span>
                      <span className="text-xs text-slate-400">{item.meta}</span>
                    </div>
                    <h2 className="mb-2 text-lg font-bold text-slate-900 transition-colors group-hover:text-indigo-500 dark:text-white">
                      {item.title}
                    </h2>
                    <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
            No results matched your search.
          </div>
        )}
      </div>
    </main>
  );
}
