'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Shield, Calendar, X } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { certificates } from '@/data/certificates';

const issuerColors: Record<string, string> = {
  Google: 'from-blue-500 to-green-500',
  'IBM / Coursera': 'from-blue-700 to-indigo-600',
  'Amazon Web Services': 'from-orange-500 to-amber-400',
  Cisco: 'from-blue-600 to-cyan-500',
  'DeepLearning.AI / Coursera': 'from-indigo-600 to-violet-500',
  'DeepLearning.AI': 'from-violet-600 to-purple-500',
};

export default function Certifications() {
  const [selected, setSelected] = useState<(typeof certificates)[0] | null>(null);

  return (
    <section id="certifications" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Certifications"
          subtitle="Professional certifications that validate my expertise across various technology domains"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => {
            const gradient = issuerColors[cert.issuer] || 'from-indigo-500 to-cyan-500';
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelected(cert)}
                className="glass rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-700/30 cursor-pointer card-hover group"
              >
                {/* Header gradient */}
                <div className={`h-28 bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-2 left-4 w-16 h-16 rounded-full bg-white/30 blur-xl" />
                    <div className="absolute bottom-2 right-4 w-12 h-12 rounded-full bg-white/30 blur-xl" />
                  </div>
                  <Shield className="text-white/90 drop-shadow-lg" size={48} />
                </div>

                <div className="p-5">
                  <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider">
                    {cert.category}
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white mt-1 mb-1 leading-tight group-hover:text-indigo-500 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                    {cert.issuer}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar size={11} />
                      {new Date(cert.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                    <span className="text-xs text-indigo-500 font-medium group-hover:underline">
                      View →
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
            >
              <div
                className={`h-40 bg-gradient-to-br ${issuerColors[selected.issuer] || 'from-indigo-500 to-cyan-500'} flex items-center justify-center`}
              >
                <Shield className="text-white/90" size={64} />
              </div>
              <div className="p-6">
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30"
                >
                  <X size={16} />
                </button>
                <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider">
                  {selected.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1 mb-1">
                  {selected.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-2">{selected.issuer}</p>
                <p className="text-sm text-slate-500 flex items-center gap-1 mb-5">
                  <Calendar size={13} />
                  Issued: {new Date(selected.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </p>
                {selected.credentialUrl && (
                  <a
                    href={selected.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold rounded-xl text-sm hover:shadow-lg transition-shadow"
                  >
                    <ExternalLink size={16} />
                    View Credential
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
