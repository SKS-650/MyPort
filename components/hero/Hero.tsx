'use client';

import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowDown, BrainCircuit, Cpu, Download, Mail, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon, YoutubeIcon } from '../icons/SocialIcons';
import AdvancedHeroPreview from './AdvancedHeroPreview';

const socialIcons = [
  { icon: GithubIcon, href: 'https://github.com/shyamkishorsah', label: 'GitHub' },
  { icon: LinkedinIcon, href: 'https://linkedin.com/in/shyamkishorsah', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:shyamkishorsah@gmail.com', label: 'Email' },
  { icon: YoutubeIcon, href: 'https://youtube.com/@shyamkishorsah', label: 'YouTube' },
];

const stats = [
  { value: '3.9', label: 'GPA' },
  { value: '5+', label: 'Projects' },
  { value: '6+', label: 'Certifications' },
  { value: '3+', label: 'Awards' },
];

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.22),transparent_38%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.18),transparent_42%),linear-gradient(135deg,#020617_0%,#111827_52%,#020617_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent dark:from-slate-950" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-white/5 px-4 py-2 text-sm font-medium text-cyan-200 shadow-lg shadow-cyan-500/5 backdrop-blur"
            >
              <span className="h-2 w-2 rounded-full bg-green-400 shadow-sm shadow-green-400/80" />
              Available for opportunities
            </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
              >
              Hi, I&apos;m <span className="gradient-text">Shyam Kishor Sah</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            className="mt-5 flex min-h-10 items-center justify-center text-lg text-slate-300 sm:text-2xl lg:justify-start"
            >
              <span className="font-semibold text-cyan-300">
                <TypeAnimation
                  sequence={[
                    'AI / ML Engineer',
                    2000,
                    'Computer Engineering Student',
                    2000,
                    'IoT Developer',
                    2000,
                    'Research Enthusiast',
                    2000,
                    'Full-Stack Developer',
                    2000,
                    'Data Scientist',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300/90 sm:text-lg lg:mx-0"
            >
              Passionate about building intelligent systems that solve real-world problems. I work across
              AI/ML, IoT, software development, research, cloud, DevOps, cybersecurity, and data science.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row sm:gap-3.5 lg:justify-start"
            >
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="#projects"
                onClick={(event) => {
                  event.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:shadow-indigo-500/40"
              >
                View Projects
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="/resume/Shyam_Kishor_Sah_Resume.pdf"
                download
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 font-semibold text-cyan-100 backdrop-blur transition-all duration-300 hover:border-cyan-400/60 hover:bg-cyan-400/10"
              >
                <Download size={18} />
                Resume
              </motion.a>
            </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-7 flex justify-center gap-3 lg:justify-start"
          >
              {socialIcons.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  whileHover={{ scale: 1.12, y: -3 }}
                  whileTap={{ scale: 0.92 }}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="glass flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-slate-300 transition-all hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-10 grid grid-cols-2 justify-center gap-3 sm:flex sm:gap-4 lg:justify-start"
            >
              {stats.map(({ value, label }) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3 text-center backdrop-blur">
                  <div className="text-2xl font-bold gradient-text">{value}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-wide text-slate-400">{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 flex justify-center lg:mt-0 lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[430px]">
              <div className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 blur-2xl" />
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-indigo-500/20 backdrop-blur"
              >
                <div className="relative flex h-full w-full flex-col justify-between rounded-[1.5rem] bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                      Portfolio
                    </span>
                    <Sparkles className="text-cyan-300" size={22} />
                  </div>

                  <div className="space-y-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg">
                      <BrainCircuit size={42} />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/70">Computer Engineering</p>
                      <h2 className="mt-2 text-3xl font-bold text-white">AI / ML + IoT</h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {['Research', 'Cloud', 'DevOps', 'Security'].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-center text-xs font-semibold text-slate-200"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -top-3 right-2 flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-3 py-2 text-xs font-bold text-white shadow-lg sm:-right-5"
              >
                <BrainCircuit size={15} />
                AI Engineer
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-3 left-2 flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-2 text-xs font-bold text-white shadow-lg sm:-left-5"
              >
                <Cpu size={15} />
                IoT Dev
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center pb-8 pt-12 sm:pt-16"
        >
          <motion.button
            onClick={scrollToAbout}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-slate-500 transition-colors hover:text-cyan-300"
            aria-label="Scroll down"
          >
            <ArrowDown size={24} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
