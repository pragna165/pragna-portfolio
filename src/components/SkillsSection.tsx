import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-20 border-b border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-medium text-blue-600 mb-2">03. Core Competencies</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Technical Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group, index) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#FAFAFB] border border-zinc-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2 tabular-nums">
                  {String(index + 1).padStart(2, '0')} / Category
                </p>
                <h3 className="font-display text-xl font-semibold text-slate-900 mb-2">
                  {group.category}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {group.summary}
                </p>
              </div>

              <ul className="divide-y divide-zinc-200 border-t border-zinc-200">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="py-3 text-sm font-medium text-slate-900 flex items-center justify-between"
                  >
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
