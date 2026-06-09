'use client';

import { motion } from 'framer-motion';
import { Download, Eye, FileText, ExternalLink } from 'lucide-react';

const RESUME_URL = '/resume/Shyam_Kishor_Sah_Resume.pdf';

export default function ResumeViewer() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4"><span className="gradient-text">Resume</span></h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">View or download my professional resume</p>
          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-500 mx-auto" />
        </motion.div>

        {/* Action buttons */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-10">
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            href={RESUME_URL} download
            className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-indigo-500/25 transition-shadow">
            <Download size={18} /> Download PDF
          </motion.a>
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            href={RESUME_URL} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-3.5 border-2 border-indigo-500 text-indigo-500 font-semibold rounded-xl hover:bg-indigo-500 hover:text-white transition-all">
            <ExternalLink size={18} /> Open in New Tab
          </motion.a>
        </motion.div>

        {/* PDF Viewer */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-700/30 shadow-xl">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
              <FileText size={18} className="text-indigo-500" />
              Shyam_Kishor_Sah_Resume.pdf
            </div>
            <div className="flex items-center gap-3">
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-indigo-500 hover:underline">
                <Eye size={14} /> Full Screen
              </a>
              <a href={RESUME_URL} download
                className="flex items-center gap-1 text-sm text-indigo-500 hover:underline">
                <Download size={14} /> Download
              </a>
            </div>
          </div>

          {/* Embedded PDF */}
          <div className="relative bg-slate-100 dark:bg-slate-900">
            <iframe
              src={`${RESUME_URL}#toolbar=0&navpanes=0`}
              className="w-full h-[80vh] min-h-[600px]"
              title="Resume"
            />
            {/* Fallback message */}
            <noscript>
              <div className="flex flex-col items-center justify-center h-96 text-slate-500 gap-4">
                <FileText size={48} />
                <p>Your browser does not support PDF preview.</p>
                <a href={RESUME_URL} download className="text-indigo-500 hover:underline flex items-center gap-1">
                  <Download size={16} /> Download Resume
                </a>
              </div>
            </noscript>
          </div>
        </motion.div>

        {/* Resume highlights */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="mt-10 grid sm:grid-cols-3 gap-6">
          {[
            { icon: '🎓', title: 'Education', desc: 'B.E. Computer Engineering, Pokhara University — GPA 3.9/4.0' },
            { icon: '🛠️', title: 'Skills', desc: 'Python, TensorFlow, PyTorch, React, Next.js, AWS, Arduino, ESP32' },
            { icon: '🏆', title: 'Achievements', desc: 'National AI Competition Winner, HackTech 2023 Champion, Best Research Paper' },
          ].map(item => (
            <div key={item.title} className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/30 text-center">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
