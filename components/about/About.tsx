'use client';

import { motion } from 'framer-motion';
import { Brain, Calendar, CheckCircle, Code2, GraduationCap, Hand, MapPin, Target } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { educationData } from '@/data/education';

const researchInterests = [
  { icon: Brain, title: 'Artificial Intelligence', color: 'text-violet-400' },
  { icon: Code2, title: 'Machine Learning', color: 'text-cyan-400' },
  { icon: Target, title: 'IoT Systems', color: 'text-emerald-400' },
  { icon: GraduationCap, title: 'Deep Learning', color: 'text-orange-400' },
];

const quickFacts = [
  { label: 'Location', value: 'Nepal', icon: MapPin },
  { label: 'Status', value: 'Student', icon: GraduationCap },
  { label: 'Focus', value: 'AI / ML', icon: Brain },
  { label: 'Available', value: 'For Hire', icon: CheckCircle },
];

export default function About() {
  return (
    <section id="about" className="relative py-14 sm:py-18 lg:py-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-indigo-950/5 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          title="About Me"
          subtitle="A Computer Engineering student building toward AI research, intelligent systems, and practical software products"
        />

        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8 xl:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 sm:space-y-6"
          >
            <div className="glass rounded-2xl border border-indigo-100/10 p-4 dark:border-indigo-900/20 sm:p-6">
              <h3 className="mb-4 flex items-center gap-3 text-xl font-bold text-slate-900 dark:text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
                  <Hand size={18} />
                </span>
                Personal Introduction
              </h3>
              <p className="mb-4 text-[15px] leading-8 text-slate-600 dark:text-slate-400 sm:text-base">
                I&apos;m <strong className="text-indigo-500">Shyam Kishor Sah</strong>, a final-year Computer
                Engineering student with a strong passion for building intelligent systems. I specialize in
                artificial intelligence, machine learning, and IoT development.
              </p>
              <p className="text-[15px] leading-8 text-slate-600 dark:text-slate-400 sm:text-base">
                My goal is to bridge research and practical applications that positively impact society. I actively
                participate in competitions, hackathons, and research projects to keep sharpening my skills.
              </p>
            </div>

            <div className="glass rounded-2xl border border-cyan-100/10 p-4 dark:border-cyan-900/20 sm:p-6">
              <h3 className="mb-3 flex items-center gap-3 text-xl font-bold text-slate-900 dark:text-white">
                <Target className="text-cyan-500" size={20} />
                Career Goal
              </h3>
              <p className="text-[15px] leading-8 text-slate-600 dark:text-slate-400 sm:text-base">
                To contribute to AI research and development by building scalable, intelligent systems that solve
                real-world challenges in healthcare, agriculture, smart cities, and education.
              </p>
            </div>

            <div className="glass rounded-2xl border border-purple-100/10 p-4 dark:border-purple-900/20 sm:p-6">
              <h3 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Research Interests</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {researchInterests.map(({ icon: Icon, title, color }) => (
                  <div
                    key={title}
                    className="flex min-h-14 items-center gap-3 rounded-xl bg-slate-100/60 p-3 dark:bg-slate-800/60"
                  >
                    <Icon className={color} size={18} />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{title}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 sm:space-y-6"
          >
            <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <GraduationCap className="text-indigo-500" size={24} />
              Education
            </h3>

            {educationData.map((edu) => (
              <motion.div
                key={edu.id}
                whileHover={{ y: -2 }}
                className="glass card-hover rounded-2xl border border-indigo-100/10 p-4 dark:border-indigo-900/20 sm:p-6"
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-bold leading-tight text-slate-900 dark:text-white">{edu.degree}</h4>
                    <p className="mt-1 font-medium text-indigo-500">{edu.institution}</p>
                  </div>
                  {edu.gpa && (
                    <div className="flex-shrink-0 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 px-3 py-1 text-sm font-bold text-white shadow-sm">
                      {edu.gpa}
                    </div>
                  )}
                </div>

                <div className="mb-4 flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400 sm:gap-4">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {edu.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {new Date(edu.startDate).getFullYear()} - {new Date(edu.endDate).getFullYear()}
                  </span>
                </div>

                <p className="mb-4 text-sm leading-7 text-slate-600 dark:text-slate-400">{edu.description}</p>

                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Key Courses</p>
                <div className="flex flex-wrap gap-2">
                  {edu.courses.map((course) => (
                    <span
                      key={course}
                      className="rounded-lg bg-indigo-50 px-2 py-1 text-xs text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}

            <div className="grid grid-cols-2 gap-3">
              {quickFacts.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="glass rounded-xl border border-slate-200/50 p-3.5 text-center dark:border-slate-700/50"
                >
                  <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
                    <Icon size={18} />
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{value}</div>
                  <div className="mt-1 text-xs text-slate-500">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
