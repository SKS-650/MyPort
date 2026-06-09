'use client';

import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';
import { Monitor, Moon, Sun } from 'lucide-react';

const modeToIcon = {
  light: Sun,
  dark: Moon,
  system: Monitor,
} as const;

type Mode = 'light' | 'dark' | 'system';

export default function ModeSwitcher() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const mounted = resolvedTheme ? true : true;
  if (!mounted) return null;

  const effective = (theme ?? 'system') as Mode;
  const Icon = modeToIcon[effective];

  const options: Array<{ mode: Mode; label: string }> = [
    { mode: 'light', label: 'Light' },
    { mode: 'dark', label: 'Dark' },
    { mode: 'system', label: 'System' },
  ];

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          // cycle modes
          const next: Mode = effective === 'light' ? 'dark' : effective === 'dark' ? 'system' : 'light';
          setTheme(next);
        }}
        className="relative p-2 rounded-xl glass border border-white/10 text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
        aria-label="Change theme mode"
        title="Cycle theme: Light / Dark / System"
      >
        <Icon size={18} />
      </motion.button>

      {/* small mode dropdown */}
      <div className="hidden md:block">
        <div className="absolute right-0 top-full mt-2 w-40 rounded-xl border border-slate-200/60 dark:border-slate-700/30 bg-white/90 dark:bg-slate-900/90 shadow-xl overflow-hidden">
          {options.map((o) => {
            const isActive = effective === o.mode;
            return (
              <button
                key={o.mode}
                onClick={() => setTheme(o.mode)}
                className={`w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-indigo-600 dark:text-indigo-300 bg-indigo-50/70 dark:bg-indigo-950/40'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/30'
                }`}
              >
                <span className="capitalize">{o.label}</span>
                {isActive && <span className="ml-auto text-[11px] text-indigo-500 dark:text-indigo-300">Active</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

