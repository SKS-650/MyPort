'use client';

import { useMemo, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { AlertCircle, BarChart3, CheckCircle, Clock, Code2, Mail, MapPin, Send, Trophy } from 'lucide-react';
import { GithubIcon, LinkedinIcon, YoutubeIcon, FacebookIcon, InstagramIcon } from '../icons/SocialIcons';
import SectionHeading from '../common/SectionHeading';

const socialLinks = [
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/shyamkishorsah', color: 'hover:text-gray-900 dark:hover:text-white' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com/in/shyamkishorsah', color: 'hover:text-blue-600' },
  { icon: Mail, label: 'Email', href: 'mailto:shyamkishorsah@gmail.com', color: 'hover:text-red-500' },
  { icon: YoutubeIcon, label: 'YouTube', href: 'https://youtube.com/@shyamkishorsah', color: 'hover:text-red-600' },
  { icon: FacebookIcon, label: 'Facebook', href: 'https://facebook.com/shyamkishorsah', color: 'hover:text-blue-500' },
  { icon: InstagramIcon, label: 'Instagram', href: 'https://instagram.com/shyamkishorsah', color: 'hover:text-pink-500' },
];

const codingProfiles = [
  { label: 'Kaggle', href: 'https://kaggle.com/shyamkishorsah', icon: BarChart3 },
  { label: 'LeetCode', href: 'https://leetcode.com/shyamkishorsah', icon: Code2 },
  { label: 'HackerRank', href: 'https://hackerrank.com/shyamkishorsah', icon: Trophy },
];

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

type ContactForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

const initialForm: ContactForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const emailConfig = useMemo(
    () => ({
      serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
    }),
    []
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateForm = () => {
    if (form.website) return 'Spam submission blocked.';
    if (form.name.trim().length < 2) return 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Please enter a valid email address.';
    if (form.subject.trim().length < 3) return 'Please add a clear subject.';
    if (form.message.trim().length < 20) return 'Please write a message of at least 20 characters.';
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateForm();

    if (validationError) {
      setErrorMessage(validationError);
      setStatus('error');
      return;
    }

    if (!emailConfig.serviceId || !emailConfig.templateId || !emailConfig.publicKey) {
      setErrorMessage('EmailJS is not configured yet. Please add the public EmailJS environment variables.');
      setStatus('error');
      return;
    }

    try {
      setStatus('loading');
      setErrorMessage('');
      await emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
        emailConfig.publicKey
      );
      setStatus('success');
      setForm(initialForm);
      window.setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setErrorMessage('Something went wrong while sending your message. Please try again or email me directly.');
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project idea or want to collaborate? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass rounded-2xl p-6 border border-indigo-100/10 dark:border-indigo-900/20">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                    <Mail className="text-indigo-500" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">Email</p>
                    <a
                      href="mailto:shyamkishorsah@gmail.com"
                      className="text-sm text-slate-700 dark:text-slate-300 hover:text-indigo-500 transition-colors"
                    >
                      shyamkishorsah@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                    <MapPin className="text-emerald-500" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">Location</p>
                    <p className="text-sm text-slate-700 dark:text-slate-300">Nepal</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                    <Clock className="text-cyan-500" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">Response Time</p>
                    <p className="text-sm text-slate-700 dark:text-slate-300">Within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 border border-indigo-100/10 dark:border-indigo-900/20">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Follow Me</h3>
              <div className="grid grid-cols-3 gap-3">
                {socialLinks.map(({ icon: Icon, label, href, color }) => (
                  <motion.a
                    key={label}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    href={href}
                    target={href.startsWith('mailto') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl bg-slate-100/50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 ${color} transition-all hover:bg-indigo-50 dark:hover:bg-indigo-950/30`}
                  >
                    <Icon size={20} />
                    <span className="text-xs font-medium">{label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-6 border border-indigo-100/10 dark:border-indigo-900/20">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Also Find Me On</h3>
              <div className="space-y-3">
                {codingProfiles.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors group"
                  >
                    <Icon size={20} className="text-indigo-500" />
                    <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-indigo-500 transition-colors font-medium">
                      {label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8 border border-indigo-100/10 dark:border-indigo-900/20">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Send a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      minLength={2}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    minLength={3}
                    placeholder="Project collaboration, job opportunity..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    minLength={20}
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                  />
                </div>

                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl text-green-700 dark:text-green-400"
                  >
                    <CheckCircle size={18} />
                    <span className="text-sm font-medium">Message sent successfully. I&apos;ll get back to you soon.</span>
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400"
                  >
                    <AlertCircle size={18} />
                    <span className="text-sm font-medium">{errorMessage}</span>
                  </motion.div>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-indigo-500/25 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
