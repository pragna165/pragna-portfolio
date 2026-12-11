import { ArrowUpRight, Check, FolderGit2, Globe, Pencil, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  contributionNote: string;
  onSaveContributionNote: (projectId: string, note: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  contributionNote,
  onSaveContributionNote,
}: ProjectModalProps) {
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [draftNote, setDraftNote] = useState(contributionNote);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setDraftNote(contributionNote);
    setIsEditingNote(false);
    setImageError(false);
  }, [project, contributionNote]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
          >
            {/* Modal Media Header */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
              {!imageError ? (
                <img
                  src={project.imagePath}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-slate-100">
                  <span className="font-display text-xl font-semibold text-slate-700">
                    {project.title}
                  </span>
                </div>
              )}

              <button
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900/80 text-white transition-colors hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                <span className="font-mono tabular-nums text-slate-700">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#2563EB]">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.collaborationType}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                {project.description}
              </p>

              {/* Key Highlights */}
              <div className="mt-6 border-t border-slate-100 pt-5">
                <h4 className="text-sm font-semibold text-slate-900">Key Capabilities</h4>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Editable Individual Contributions for Collaborative / Referenced Projects */}
              {project.allowsContributionNotes && (
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {project.collaborationType === 'Collaborative / Referenced Project'
                        ? 'Attribution & Contribution Notes'
                        : 'Individual Contributions'}
                    </h4>
                    {!isEditingNote && (
                      <button
                        type="button"
                        onClick={() => setIsEditingNote(true)}
                        className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#2563EB] transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit Notes</span>
                      </button>
                    )}
                  </div>

                  {isEditingNote ? (
                    <div className="mt-3 space-y-3">
                      <textarea
                        rows={3}
                        value={draftNote}
                        onChange={(event) => setDraftNote(event.target.value)}
                        placeholder="Describe your individual contributions, modules worked on, or collaboration context..."
                        className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-800 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setDraftNote(contributionNote);
                            setIsEditingNote(false);
                          }}
                          className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const trimmed = draftNote.trim();
                            onSaveContributionNote(
                              project.id,
                              trimmed || project.defaultContributionNote || ''
                            );
                            setIsEditingNote(false);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8]"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Save Note</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {contributionNote || project.defaultContributionNote}
                    </p>
                  )}
                </div>
              )}

              {/* Technology Stack */}
              <div className="mt-6 border-t border-slate-100 pt-5">
                <h4 className="text-sm font-semibold text-slate-900">Technology Stack</h4>
                <p className="mt-2 text-sm font-medium text-slate-700">
                  {project.techStack.join(' · ')}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    <span>View on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    <Globe className="h-4 w-4 text-slate-600" />
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto inline-flex min-h-[42px] items-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
