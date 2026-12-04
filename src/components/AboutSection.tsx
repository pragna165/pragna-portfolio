import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 border-b border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-blue-600 mb-2">01. Introduction</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              About Me
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 text-base text-slate-600 leading-relaxed max-w-[70ch]">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
