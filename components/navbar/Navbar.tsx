'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import ThemeSwitcher from '../common/ThemeSwitcher';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/#hero', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#achievements', label: 'Achievements' },
  { href: '/#certifications', label: 'Certs' },
  { href: '/#contact', label: 'Contact' },
];

const moreLinks = [
  { href: '/blog', label: 'Blog' },
  { href: '/research', label: 'Research' },
  { href: '/github', label: 'GitHub' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/search', label: 'Search' },
  { href: '/resume', label: 'Resume' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMoreOpen(false);

    if (!isHome) {
      setMenuOpen(false);
      router.push(href);
      return;
    }

    const id = href.replace('/#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/80 dark:bg-slate-950/75 backdrop-blur-xl shadow-md border-b border-indigo-100/10 dark:border-indigo-900/20'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">

            <motion.div whileHover={{ scale: 1.05 }}>
              <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                  SK
                </div>
                <span className="gradient-text hidden sm:block">Shyam Kishor</span>
              </Link>
            </motion.div>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="px-2.5 py-1.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-all"
                >
                  {link.label}
                </button>
              ))}

              <div className="relative">
                <button
                  onClick={() => setMoreOpen((open) => !open)}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-all"
                  aria-expanded={moreOpen}
                  aria-haspopup="menu"
                >
                  More <ChevronDown size={14} className={cn('transition-transform', moreOpen && 'rotate-180')} />
                </button>
                <AnimatePresence>
                  {moreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 top-full mt-2 w-44 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
                      role="menu"
                    >
                      {moreLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMoreOpen(false)}
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors"
                          role="menuitem"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ThemeSwitcher />
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/resume/Shyam_Kishor_Sah_Resume.pdf"
                download
                className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-sm font-semibold rounded-xl shadow-lg hover:shadow-indigo-500/25 transition-all"
              >
                Resume
              </motion.a>
              <button
                onClick={() => setMenuOpen((open) => !open)}
                className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shadow-xl lg:hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="w-full text-left px-4 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-all font-medium"
                >
                  {link.label}
                </button>
              ))}
              <div className="border-t border-slate-200 dark:border-slate-700 my-2" />
              {moreLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="w-full block px-4 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-all font-medium"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="/resume/Shyam_Kishor_Sah_Resume.pdf"
                download
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-4 py-3 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-center font-semibold rounded-xl"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
