'use client';

import { motion } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon, YoutubeIcon, FacebookIcon, InstagramIcon } from '../icons/SocialIcons';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: GithubIcon, href: 'https://github.com/shyamkishorsah', label: 'GitHub' },
  { icon: LinkedinIcon, href: 'https://linkedin.com/in/shyamkishorsah', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:shyamkishorsah@gmail.com', label: 'Email' },
  { icon: YoutubeIcon, href: 'https://youtube.com/@shyamkishorsah', label: 'YouTube' },
  { icon: FacebookIcon, href: 'https://facebook.com/shyamkishorsah', label: 'Facebook' },
  { icon: InstagramIcon, href: 'https://instagram.com/shyamkishorsah', label: 'Instagram' },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                SK
              </div>
              <span className="font-bold text-lg gradient-text">Shyam Kishor Sah</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              Computer Engineering student passionate about AI, ML, IoT, and building systems that matter.
            </p>
            <a
              href="/resume/Shyam_Kishor_Sah_Resume.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-sm font-semibold rounded-xl hover:shadow-lg transition-shadow"
            >
              Download Resume
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors text-left"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-4">Connect With Me</h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  href={href}
                  target={href.startsWith('mailto') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-all"
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
            <div className="mt-5 space-y-1">
              {[
                { label: 'Kaggle', href: 'https://kaggle.com/shyamkishorsah' },
                { label: 'LeetCode', href: 'https://leetcode.com/shyamkishorsah' },
                { label: 'HackerRank', href: 'https://hackerrank.com/shyamkishorsah' },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-slate-500 hover:text-indigo-500 transition-colors"
                >
                  → {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Shyam Kishor Sah. All rights reserved.
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
            Built with <Heart className="text-red-500 fill-red-500" size={14} /> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
