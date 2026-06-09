'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { projects } from '@/data/projects';
import { certificates } from '@/data/certificates';
import { achievements } from '@/data/achievements';
import { researchInterests } from '@/data/research';
import { skillCategories } from '@/data/skills';

type Command =
  | 'help'
  | 'about'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'achievements'
  | 'research'
  | 'resume'
  | 'contact'
  | 'clear';

type TermLine = {
  id: string;
  kind: 'input' | 'output' | 'system';
  text: string;
};

const commands: Array<{ cmd: Command; desc: string }> = [
  { cmd: 'help', desc: 'Show available commands' },
  { cmd: 'about', desc: 'Who am I?' },
  { cmd: 'skills', desc: 'List key skills & technologies' },
  { cmd: 'projects', desc: 'Show projects overview' },
  { cmd: 'certifications', desc: 'List certifications' },
  { cmd: 'achievements', desc: 'Show achievements' },
  { cmd: 'research', desc: 'Research interests' },
  { cmd: 'resume', desc: 'Resume download info' },
  { cmd: 'contact', desc: 'How to contact me' },
  { cmd: 'clear', desc: 'Clear the terminal' },
];

function formatList(items: string[], max = 6) {
  return items.slice(0, max).map((x) => `• ${x}`).join('\n');
}

function safeTrim(s: string) {
  return s.replace(/\s+/g, ' ').trim();
}

export default function DeveloperTerminal() {
  const [lines, setLines] = useState<TermLine[]>([
    {
      id: 'sys-1',
      kind: 'system',
      text: 'Premium Portfolio Terminal — type a command (try: help).',
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  const helpText = useMemo(() => {
    return commands.map((c) => `${c.cmd.padEnd(16, ' ')} ${c.desc}`).join('\n');
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const runCommand = (raw: string) => {
    const cmd = safeTrim(raw).toLowerCase();
    if (!cmd) return;

    const accepted = commands.some((c) => c.cmd === cmd);
    const id = Math.random().toString(16).slice(2);

    setLines((prev) => [...prev, { id: `in-${id}`, kind: 'input', text: `$ ${cmd}` }]);

    if (!accepted) {
      setLines((prev) => [
        ...prev,
        {
          id: `out-${id}`,
          kind: 'output',
          text: `Command not found: ${cmd}. Type 'help' to see the list.`,
        },
      ]);
      return;
    }

    const pushOutput = (text: string) => {
      setLines((prev) => [...prev, { id: `out-${id}`, kind: 'output', text }]);
    };

    switch (cmd) {
      case 'clear':
        setLines([{ id: `sys-${id}`, kind: 'system', text: 'Terminal cleared.' }]);
        break;
      case 'help':
        pushOutput(helpText);
        break;
      case 'about':
        pushOutput('I am Shyam Kishor Sah — a Computer Engineering student focused on AI/ML, IoT, and full-stack development.');
        break;
      case 'skills': {
        const techs = skillCategories.flatMap((c) => c.skills.map((s) => `${s.name} (${s.level}%)`));
        pushOutput(`Key skills (top areas):\n${formatList(techs, 10)}`);
        break;
      }
      case 'projects': {
        const items = projects.map((p) => `${p.title} [${p.categories.join(', ')}]`);
        pushOutput(`Projects overview:\n${formatList(items, 10)}`);
        break;
      }
      case 'certifications':
        pushOutput(`Certifications:\n${formatList(certificates.map((c) => `${c.title} — ${c.issuer}`), 10)}`);
        break;
      case 'achievements':
        pushOutput(`Achievements:\n${formatList(achievements.map((a) => `${a.title} (${a.category})`), 10)}`);
        break;
      case 'research':
        pushOutput(`Research interests:\n${formatList(researchInterests.map((r) => `${r.title}`), 10)}`);
        break;
      case 'resume':
        pushOutput('Resume: use the “Resume” button in the top navigation or hero section. Also available at /resume.');
        break;
      case 'contact':
        pushOutput('Contact: use the Contact section on this site or email shyamkishorsah@gmail.com.');
        break;
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section aria-label="Developer terminal" className="mt-10">
      <div className="glass rounded-2xl border border-slate-200/50 dark:border-slate-700/30 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200/50 dark:border-slate-700/30">
          <div className="flex items-center gap-2">
            <Terminal size={18} className="text-indigo-400" />
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">Developer Terminal</h3>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">Local / data-backed responses</span>
        </div>

        <div className="p-4">
          <div className="bg-slate-950 text-slate-100 rounded-xl border border-white/10 p-4 min-h-[280px] max-h-[420px] overflow-auto">
            <div className="space-y-2 text-sm">
              {lines.map((l) => (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={l.kind === 'input' ? 'text-cyan-200' : l.kind === 'system' ? 'text-slate-300' : 'text-slate-100'}
                >
                  {l.text.split('\n').map((chunk, idx) => (
                    <div key={idx} className="whitespace-pre-wrap">
                      {chunk}
                    </div>
                  ))}
                </motion.div>
              ))}
              <div ref={endRef} />
            </div>
          </div>

          <form onSubmit={onSubmit} className="mt-3 flex items-center gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">$</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200/70 bg-white dark:bg-slate-900 dark:border-slate-700/50 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              placeholder="Type a command (help, projects, skills...)"
              aria-label="Terminal input"
              maxLength={80}
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-indigo-500/20"
            >
              Run
            </motion.button>
          </form>

          <AnimatePresence>
            {/* Suggestions */}
            <div className="mt-3 flex flex-wrap gap-2">
              {(['help', 'projects', 'skills', 'certifications', 'research'] as Command[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setInput(c);
                    runCommand(c);
                    setInput('');
                  }}
                  className="text-xs font-semibold rounded-full px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 hover:bg-indigo-500/15"
                >
                  {c}
                </button>
              ))}
            </div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

