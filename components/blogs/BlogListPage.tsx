'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Search, Calendar, Clock, Tag, ArrowRight } from 'lucide-react';
import { blogPosts, blogCategories } from '@/data/blog';
import { formatFullDate } from '@/lib/utils';

export default function BlogListPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    return blogPosts.filter(p => {
      const q = search.toLowerCase();
      const matchSearch = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
      const matchCat = category === 'All' || p.category === category;
      return matchSearch && matchCat && p.published;
    });
  }, [search, category]);

  const coverEmoji: Record<string, string> = {
    'AI/ML': '🤖', 'IoT': '🔌', 'Web Dev': '🌐', 'Research': '🔬', 'Tutorial': '📚',
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Thoughts and tutorials on AI, ML, IoT, and software development
          </p>
          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-500 mx-auto" />
        </motion.div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text" placeholder="Search posts..." value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {blogCategories.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  category === cat
                    ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-500'
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Posts grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500">No posts found for &quot;{search}&quot;</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((post, i) => (
              <motion.article key={post.slug}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="glass rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-700/30 group hover:-translate-y-1 transition-transform duration-300">
                {/* Cover */}
                <div className="h-40 bg-gradient-to-br from-indigo-900 via-slate-800 to-cyan-900 flex items-center justify-center text-7xl opacity-70 group-hover:opacity-90 transition-opacity">
                  {coverEmoji[post.category] || '📝'}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock size={11} />{post.readingTime}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-500 transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">{post.description}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs rounded-lg flex items-center gap-1">
                        <Tag size={9} />{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar size={11} />{formatFullDate(post.date)}
                    </span>
                    <Link href={`/blog/${post.slug}`}
                      className="flex items-center gap-1 text-sm text-indigo-500 font-semibold hover:gap-2 transition-all">
                      Read more <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
