'use client';

import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles } from 'lucide-react';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import { answerQuestion } from '@/lib/assistantResponder';

type ChatMessage = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
};

const initialMessages: ChatMessage[] = [
  {
    id: 'sys-1',
    role: 'system',
    text: 'Ask about who you are, skills, projects, certifications, achievements, research interests, or resume-related info.',
  },
];

function validateInput(s: string) {
  const trimmed = s.trim();
  if (!trimmed) return { ok: false, reason: 'Empty input.' };
  if (trimmed.length > 240) return { ok: false, reason: 'Keep questions under 240 characters.' };
  return { ok: true as const };
}

export default function PortfolioAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  const suggestions = useMemo(
    () => [
      'Who am I?',
      'What are my skills?',
      'Show my AI/ML projects.',
      'List my certifications.',
      'What are my research interests?',
      'Resume details: where can I download it?',
    ],
    []
  );

  const submit = async (q: string) => {
    const v = validateInput(q);
    const idBase = (messages.length + 1).toString(16);

    if (!v.ok) {
      setMessages((prev) => [
        ...prev,
        {
          id: `u-${prev.length + 1}-invalid`,
          role: 'assistant',
          text: v.reason,
        },
      ]);
      return;
    }


    const userMsg: ChatMessage = { id: `u-${idBase}-${q.length}`, role: 'user', text: q.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    setIsThinking(true);

    // Simulate “premium” assistant feel while keeping deterministic local answers.
    await new Promise((r) => setTimeout(r, 450));
    const res = answerQuestion(q);

    setIsThinking(false);

    setMessages((prev) => [
      ...prev,
      {
        id: `a-${idBase}-${res.answer.length}`,
        role: 'assistant',
        text: `${res.answer}`,
      },
    ]);
  };

  return (
    <ErrorBoundary>
      <section aria-label="AI portfolio assistant" className="mt-10">
        <div className="glass rounded-2xl border border-slate-200/50 dark:border-slate-700/30 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200/50 dark:border-slate-700/30">
            <div className="flex items-center gap-2">
              <Bot size={18} className="text-indigo-400" />
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">AI Portfolio Assistant</h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">Answers from portfolio data</span>
          </div>

          <div className="p-4">
            <div className="h-[340px] max-h-[420px] overflow-auto rounded-xl bg-slate-950 border border-white/10 p-4">
              <div className="space-y-3 text-sm">
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={
                      m.role === 'user'
                        ? 'text-cyan-200'
                        : m.role === 'system'
                          ? 'text-slate-300'
                          : 'text-slate-50'
                    }
                  >
                    <div className="whitespace-pre-wrap">{m.text}</div>
                  </motion.div>
                ))}
                {isThinking && (
                  <motion.div className="text-slate-300" initial={{ opacity: 0.4 }} animate={{ opacity: 1 }}>
                    <div className="flex items-center gap-2">
                      <Sparkles className="text-cyan-300" size={16} />
                      Thinking...
                    </div>
                  </motion.div>
                )}
                <div ref={endRef} />
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => submit(s)}
                  className="text-xs font-semibold rounded-full px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 hover:bg-indigo-500/15"
                >
                  {s}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit(input);
              }}
              className="mt-4 flex items-center gap-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-xl border border-slate-200/70 bg-white dark:bg-slate-900 dark:border-slate-700/50 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                placeholder="Ask something... (e.g., 'skills', 'projects', 'certifications')"
                aria-label="Assistant input"
                maxLength={240}
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isThinking}
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 disabled:opacity-70"
              >
                Send
              </motion.button>
            </form>

            <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Tip: ask “What are my skills?” then refine with “AI/ML” or a technology name.
            </div>
          </div>
        </div>
      </section>
    </ErrorBoundary>
  );
}

