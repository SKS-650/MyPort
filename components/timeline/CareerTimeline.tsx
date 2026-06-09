'use client';

import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import { timelineEvents, type TimelineType } from '@/data/timeline';
import { Calendar } from 'lucide-react';

const typeColors: Record<TimelineType, string> = {
  education: 'from-blue-500 to-indigo-500',
  project: 'from-emerald-500 to-teal-500',
  achievement: 'from-amber-500 to-orange-500',
  competition: 'from-violet-500 to-purple-500',
  milestone: 'from-cyan-500 to-sky-500',
};

const typeBadge: Record<TimelineType, string> = {
  education: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  project: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  achievement: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  competition: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  milestone: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
};

export default function CareerTimeline() {
  return (
    <section id="timeline" className="py-20 bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="My Journey"
          subtitle="A timeline of my education, projects, achievements, and milestones"
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-cyan-500 to-purple-500 -translate-x-0.5 md:-translate-x-px" />

          <div className="space-y-8">
            {timelineEvents.map((event, i) => {
              const isLeft = i % 2 === 0;
              const gradient = typeColors[event.type];
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } pl-16 md:pl-0`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-4 w-5 h-5 rounded-full border-3 border-white dark:border-slate-900 shadow-lg z-10 bg-gradient-to-br from-indigo-500 to-cyan-500" />

                  {/* Content */}
                  <div className={`md:w-5/12 ${isLeft ? 'md:pr-8' : 'md:pl-8'}`}>
                    <motion.div
                      whileHover={{ y: -3 }}
                      className="glass rounded-2xl p-5 border border-slate-200/50 dark:border-slate-700/30 card-hover"
                    >
                      <div className="flex items-start gap-3 mb-2">
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-lg flex-shrink-0 shadow-md`}
                        >
                          {event.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded-full ${typeBadge[event.type]}`}>
                              {event.type}
                            </span>
                          </div>
                          <h3 className="font-bold text-slate-900 dark:text-white leading-tight text-sm">
                            {event.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-2">
                        {event.description}
                      </p>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar size={11} />
                        {new Date(event.date).toLocaleDateString('en-US', {
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                    </motion.div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block md:w-5/12" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
