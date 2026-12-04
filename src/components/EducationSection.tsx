import { motion } from 'motion/react';
import { EDUCATION_LIST } from '../data/portfolio';

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-20 border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-medium text-blue-600 mb-2">02. Academic Background</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Education
          </h2>
        </div>

        <div className="space-y-4">
          {EDUCATION_LIST.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 transition-colors duration-150 hover:border-zinc-300"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-6">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
                    <span>{item.status}</span>
                    {item.location && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {item.institution}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-slate-700">
                    {item.program}
                  </p>
                </div>

                <span className="text-xs font-medium text-slate-400 tabular-nums shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <p className="mt-4 pt-4 border-t border-zinc-100 text-sm text-slate-600 leading-relaxed max-w-[72ch]">
                {item.details}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
