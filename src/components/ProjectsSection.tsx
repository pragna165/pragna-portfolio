import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Info, X } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

const FILTER_OPTIONS: { label: string; value: ProjectCategory }[] = [
  { label: 'All Projects', value: 'all' },
  { label: 'Web & Concept', value: 'web' },
  { label: 'Systems & CLI', value: 'systems' },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-16 sm:py-20 border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-blue-600 mb-2">04. Selected Work</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1 bg-zinc-200/70 rounded-lg self-start sm:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.value)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const isFeaturedSpan =
              activeFilter === 'all' && index === 0 ? 'md:col-span-2 lg:col-span-2' : '';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`group bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-zinc-300 ${isFeaturedSpan}`}
              >
                <div>
                  <div className="aspect-video w-full overflow-hidden bg-slate-100 border-b border-zinc-100">
                    <ImageWithFallback
                      src={project.image}
                      alt={`${project.title} visual preview`}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-medium text-slate-500 mb-2">
                      {project.technologies.join(' · ')}
                    </p>

                    <h3 className="font-display text-xl font-semibold text-slate-900 mb-2.5">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-zinc-100 flex flex-wrap items-center gap-3">
                  <a
                    href={project.githubProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Opens GitHub profile (direct repository link placeholder)"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    GitHub Profile
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-zinc-300 rounded-lg hover:border-slate-400 hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <Info className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                    Demo (Placeholder)
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Honest Placeholder Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg bg-white border border-zinc-200 rounded-2xl p-6 sm:p-7 shadow-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-medium text-blue-600 mb-1">
                  Link & Demo Placeholder Notice
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-zinc-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              {selectedProject.description}
            </p>

            <div className="space-y-3 bg-[#FAFAFB] border border-zinc-200 rounded-xl p-4 text-sm">
              <div>
                <p className="font-semibold text-slate-900 mb-0.5">GitHub Repository</p>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {selectedProject.repoPlaceholderNote}
                </p>
              </div>
              <div className="pt-3 border-t border-zinc-200">
                <p className="font-semibold text-slate-900 mb-0.5">Live Demo Link</p>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {selectedProject.demoPlaceholderNote}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-zinc-300 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <a
                href={selectedProject.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Open GitHub Profile
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
