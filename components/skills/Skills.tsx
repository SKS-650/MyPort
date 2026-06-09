'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionHeading from '../common/SectionHeading';
import { skillCategories } from '@/data/skills';

function SkillBar({ name, level, delay = 0 }: { name: string; level: number; delay?: number }) {
  const [ref, inView] = useInView({ triggerOnce: true });

  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-slate-700 dark:text-slate-300 font-medium">{name}</span>
        <span className="text-indigo-500 font-semibold">{level}%</span>
      </div>
      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="A comprehensive overview of my technical skills across various domains"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.05 }}
              whileHover={{ y: -5 }}
              className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30 card-hover"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-[10px] font-bold text-white shadow-lg`}
                >
                  {category.icon}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white">{category.title}</h3>
              </div>

              {/* Skills */}
              <div>
                {category.skills.map((skill, idx) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={idx * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack bubbles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider font-medium mb-6">
            Technologies I work with
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Python', 'TensorFlow', 'PyTorch', 'React', 'Next.js', 'TypeScript',
              'Docker', 'AWS', 'OpenCV', 'Scikit-Learn', 'Pandas', 'Arduino',
              'ESP32', 'Raspberry Pi', 'Git', 'Linux', 'MQTT', 'Flask',
            ].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 bg-white dark:bg-slate-800 border border-indigo-100 dark:border-indigo-900/30 text-slate-700 dark:text-slate-300 text-sm rounded-full shadow-sm hover:border-indigo-500 hover:text-indigo-500 transition-all cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
