'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Tag, User } from 'lucide-react';
import type { BlogPost } from '@/types';
import { formatFullDate } from '@/lib/utils';

interface Props { post: BlogPost }

// Placeholder blog content — replace with real MDX when you add content files
const placeholderContent: Record<string, string> = {
  'getting-started-with-tensorflow': `
## Introduction
TensorFlow 2.x makes it easier than ever to build and deploy machine learning models. In this guide, we'll walk through the core concepts.

## Installation
\`\`\`bash
pip install tensorflow
\`\`\`

## Your First Model
\`\`\`python
import tensorflow as tf
model = tf.keras.Sequential([
    tf.keras.layers.Dense(128, activation='relu'),
    tf.keras.layers.Dense(10, activation='softmax')
])
model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
\`\`\`

## Training
Fit the model on your dataset and evaluate performance. TensorFlow's Keras API makes this straightforward.

## Conclusion
TensorFlow is a powerful tool for building production-ready ML models. Start with simple models and scale up.
  `,
};

export default function BlogPostPage({ post }: Props) {
  const content = placeholderContent[post.slug] || `## ${post.title}\n\n${post.description}\n\n*Full content coming soon...*`;

  // Simple markdown renderer for demo (no extra deps)
  const renderContent = (md: string) => {
    return md.split('\n').map((line, i) => {
      if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">{line.slice(3)}</h2>;
      if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold text-slate-900 dark:text-white mt-6 mb-3">{line.slice(4)}</h3>;
      if (line.startsWith('```')) return null; // skip code fences (simplified)
      if (line.startsWith('*') && line.endsWith('*')) return <p key={i} className="text-slate-500 italic text-sm">{line.slice(1, -1)}</p>;
      if (line.trim() === '') return <div key={i} className="mb-2" />;
      return <p key={i} className="text-slate-600 dark:text-slate-400 leading-relaxed mb-3">{line}</p>;
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4">
        {/* Back */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-500 transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Blog
        </Link>

        <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Meta */}
          <div className="mb-6">
            <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-full">
              {post.category}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-8 pb-8 border-b border-slate-200 dark:border-slate-700">
            {post.author && (
              <span className="flex items-center gap-1"><User size={14} />{post.author}</span>
            )}
            <span className="flex items-center gap-1"><Calendar size={14} />{formatFullDate(post.date)}</span>
            <span className="flex items-center gap-1"><Clock size={14} />{post.readingTime}</span>
          </div>

          {/* Content */}
          <div className="prose-content mb-10">
            {renderContent(content)}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-8 border-t border-slate-200 dark:border-slate-700">
            {post.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded-full flex items-center gap-1">
                <Tag size={10} />{tag}
              </span>
            ))}
          </div>

          {/* Navigation */}
          <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-700">
            <Link href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold rounded-xl text-sm hover:opacity-90 transition-opacity">
              <ArrowLeft size={16} /> All Posts
            </Link>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
