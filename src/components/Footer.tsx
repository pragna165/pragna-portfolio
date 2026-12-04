import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-600">
        <div>
          <p className="font-medium text-slate-900">{PROFILE.name}</p>
          <p className="text-xs text-slate-500 mt-0.5">
            {PROFILE.degree} ({PROFILE.specialization}) · {PROFILE.college}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
          <a href="#home" className="hover:text-slate-900 transition-colors">
            Back to Top
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
