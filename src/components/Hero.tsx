import { motion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

const HERO_FACTS = [
  { label: 'Institution', value: PROFILE.college },
  { label: 'Program', value: 'B.Tech CSE (AI & ML)' },
  { label: 'Academic Standing', value: PROFILE.academicLevel },
  { label: 'Portfolio Scope', value: '5 Featured Projects' },
];

export function Hero() {
  return (
    <section id="home" className="pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center py-2"
          >
            <p className="text-sm font-medium text-blue-600 mb-4">
              {PROFILE.degree} · {PROFILE.specialization}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 leading-[1.08] text-balance mb-5">
              {PROFILE.name}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
              {PROFILE.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                View My Projects
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-slate-900 bg-white border border-zinc-300 rounded-lg hover:border-slate-400 hover:bg-slate-50 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Contact Me
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-blue-600 transition-colors duration-150"
              >
                GitHub
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-zinc-300">
                /
              </span>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-blue-600 transition-colors duration-150"
              >
                LinkedIn
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right column: Balanced Architectural Visual */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="w-full h-72 sm:h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden border border-zinc-200 bg-white">
              <ImageWithFallback
                src={PROFILE.heroImage}
                alt="Minimalist geometric studio composition representing computer science and AI engineering"
                fallbackTitle="Computer Science & AI/ML"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-width factual summary strip below the hero split */}
        <div className="mt-12 pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-zinc-200">
          {HERO_FACTS.map((fact, index) => (
            <div
              key={fact.label}
              className={index === 0 ? 'lg:pr-6' : index === HERO_FACTS.length - 1 ? 'lg:pl-6' : 'lg:px-6'}
            >
              <p className="text-xs font-medium text-slate-500 mb-1">{fact.label}</p>
              <p className="text-sm font-semibold text-slate-900">{fact.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
