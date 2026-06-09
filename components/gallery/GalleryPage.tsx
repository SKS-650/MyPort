'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Calendar } from 'lucide-react';
import { galleryItems } from '@/data/gallery';
import type { GalleryCategory } from '@/types';

const categories: Array<'all' | GalleryCategory> = ['all', 'hackathon', 'competition', 'event', 'team', 'certification'];

const catColors: Record<GalleryCategory, string> = {
  hackathon: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  competition: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  event: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  team: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  certification: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
};

const catEmoji: Record<GalleryCategory, string> = {
  hackathon: '💻', competition: '🏆', event: '📅', team: '👥', certification: '🎓',
};

export default function GalleryPage() {
  const [active, setActive] = useState<'all' | GalleryCategory>('all');
  const [lightbox, setLightbox] = useState<typeof galleryItems[0] | null>(null);

  const filtered = active === 'all' ? galleryItems : galleryItems.filter(g => g.category === active);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold mb-4"><span className="gradient-text">Gallery</span></h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">Memories from hackathons, competitions, events, and team activities</p>
          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-500 mx-auto" />
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold capitalize transition-all ${
                active === cat
                  ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-500'
              }`}>
              {cat === 'all' ? 'All' : `${catEmoji[cat as GalleryCategory]} ${cat}`}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div key={item.id} layout
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3, delay: i * 0.03 }}
                onClick={() => setLightbox(item)} whileHover={{ y: -4 }}
                className="group cursor-pointer rounded-2xl overflow-hidden glass border border-slate-200/50 dark:border-slate-700/30">
                {/* Image placeholder */}
                <div className="h-48 bg-gradient-to-br from-indigo-900 via-slate-800 to-cyan-900 relative flex items-center justify-center">
                  <span className="text-6xl opacity-30">{catEmoji[item.category]}</span>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={28} />
                  </div>
                  <span className={`absolute top-3 right-3 px-2 py-0.5 text-xs font-bold rounded-full capitalize ${catColors[item.category]}`}>
                    {item.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-tight mb-1">{item.title}</h3>
                  {item.date && (
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar size={10} />{new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}>
            <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl max-w-lg w-full">
              <div className="h-56 bg-gradient-to-br from-indigo-900 via-slate-800 to-cyan-900 relative flex items-center justify-center">
                <span className="text-8xl opacity-30">{catEmoji[lightbox.category]}</span>
                <button onClick={() => setLightbox(null)}
                  className="absolute top-3 right-3 w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white hover:bg-black/60">
                  <X size={16} />
                </button>
              </div>
              <div className="p-6">
                <span className={`px-2 py-0.5 text-xs font-bold rounded-full capitalize ${catColors[lightbox.category]}`}>{lightbox.category}</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-3 mb-2">{lightbox.title}</h3>
                {lightbox.description && <p className="text-slate-600 dark:text-slate-400 text-sm">{lightbox.description}</p>}
                {lightbox.date && (
                  <p className="text-xs text-slate-400 mt-3 flex items-center gap-1">
                    <Calendar size={11} />
                    {new Date(lightbox.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
