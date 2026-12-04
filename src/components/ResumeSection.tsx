import { useEffect, useState } from 'react';
import { Download, Eye, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ResumeSection() {
  const [modalAction, setModalAction] = useState<'view' | 'download' | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalAction(null);
      }
    };

    if (modalAction) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalAction]);

  return (
    <section id="resume" className="py-16 sm:py-20 border-b border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAFAFB] border border-zinc-200 rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 mb-2">05. Curriculum Vitae</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">
              Resume
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-3">
              My resume PDF will be linked here for internship and placement review. Until a
              verified file is uploaded, both buttons below open a clear placeholder notice rather
              than pointing to a missing file.
            </p>
            <p className="text-xs font-medium text-slate-500">
              Status: {PROFILE.resumeConfig.statusLabel}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setModalAction('view')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              View Resume
            </button>

            <button
              type="button"
              onClick={() => setModalAction('download')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-slate-900 bg-white border border-zinc-300 rounded-lg hover:border-slate-400 hover:bg-slate-50 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download Resume
            </button>
          </div>
        </div>
      </div>

      {/* Honest Resume Placeholder Modal */}
      {modalAction && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          onClick={() => setModalAction(null)}
        >
          <div
            className="w-full max-w-md bg-white border border-zinc-200 rounded-2xl p-6 sm:p-7 shadow-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-blue-600">
                    {modalAction === 'view' ? 'View Action' : 'Download Action'}
                  </p>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-lg font-bold text-slate-900"
                  >
                    {PROFILE.resumeConfig.placeholderTitle}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalAction(null)}
                aria-label="Close resume notice"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-zinc-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              {PROFILE.resumeConfig.placeholderDescription}
            </p>

            <div className="bg-[#FAFAFB] border border-zinc-200 rounded-xl p-4 text-xs text-slate-600 leading-relaxed">
              {PROFILE.resumeConfig.setupInstructions}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setModalAction(null)}
                className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
