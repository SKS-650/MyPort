'use client';

import { motion } from 'framer-motion';
import { BarChart3, Download, Eye, FileText, Users } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';

const analytics = [
  { label: 'Total Visitors', value: '12.8K', detail: '+18% this month', icon: Users, color: 'from-indigo-500 to-blue-500' },
  { label: 'Resume Downloads', value: '426', detail: '+34 this month', icon: Download, color: 'from-emerald-500 to-teal-500' },
  { label: 'Project Views', value: '8.4K', detail: 'Top: Healthcare AI', icon: Eye, color: 'from-cyan-500 to-sky-500' },
  { label: 'Blog Views', value: '5.1K', detail: 'Top: TensorFlow guide', icon: FileText, color: 'from-purple-500 to-fuchsia-500' },
];

export default function VisitorAnalytics() {
  return (
    <section className="py-20 bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Visitor Analytics"
          subtitle="A concise snapshot of portfolio engagement across resume, projects, and writing"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {analytics.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl border border-slate-200/50 p-6 dark:border-slate-700/30"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg`}>
                    <Icon size={22} />
                  </div>
                  <BarChart3 className="text-slate-300 dark:text-slate-700" size={20} />
                </div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
                <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">{item.value}</p>
                <p className="mt-2 text-xs font-medium text-indigo-500">{item.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
