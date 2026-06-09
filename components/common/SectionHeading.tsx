'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn('mb-10 sm:mb-14', centered && 'text-center', className)}
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && (
        <p className={cn(
          'text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-8 max-w-2xl',
          centered && 'mx-auto'
        )}>
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          'mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-500',
          centered && 'mx-auto'
        )}
      />
    </motion.div>
  );
}
