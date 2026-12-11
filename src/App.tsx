import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FolderGit2,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import {
  CERTIFICATIONS,
  DEFAULT_CONTACT_DETAILS,
  EDUCATION,
  PORTFOLIO_OWNER,
  PROJECTS,
  SKILL_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: 'All', label: 'All Projects' },
  { value: 'Web Development', label: 'Web Development' },
  { value: 'C Programming / Graphics Development', label: 'C & Graphics' },
  { value: 'Python / Application Development', label: 'Python' },
];

const CONTRIBUTION_STORAGE_KEY = 'portfolio_project_contributions_v2';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [heroImageError, setHeroImageError] = useState(false);

  const [contributionNotes, setContributionNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = window.localStorage.getItem(CONTRIBUTION_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as Record<string, string>;
      }
    } catch {
      // Ignore storage access failures in restricted browsing contexts
    }
    return {};
  });

  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CONTRIBUTION_STORAGE_KEY, JSON.stringify(contributionNotes));
    } catch {
      // Ignore storage access failures
    }
  }, [contributionNotes]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const handleSaveContributionNote = (projectId: string, note: string) => {
    setContributionNotes((prev) => ({ ...prev, [projectId]: note }));
  };

  const handleCopyValue = async (field: 'email' | 'phone', value: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Header />

      <main>
        {/* 1. Home / Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Typographic Hierarchy */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-7"
            >
              <div>
                <p className="text-sm font-medium text-[#2563EB]">
                  {PORTFOLIO_OWNER.college} · {PORTFOLIO_OWNER.academicStatus}
                </p>

                <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-slate-900 text-balance">
                  Hi, I&apos;m {PORTFOLIO_OWNER.name}. {PORTFOLIO_OWNER.headline}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
                  {PORTFOLIO_OWNER.degree} student focused on software development, frontend
                  engineering, and practical problem solving.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href="#about"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <span>About Me</span>
                </a>
              </div>
            </motion.div>

            {/* Right Column: Matching Height Editorial Visual */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-white">
                {!heroImageError ? (
                  <img
                    src={PORTFOLIO_OWNER.heroImage}
                    alt={PORTFOLIO_OWNER.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="h-full w-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="flex h-full min-h-[280px] flex-col justify-end bg-gradient-to-br from-slate-100 to-blue-50 p-6">
                    <p className="font-display text-lg font-semibold text-slate-900">
                      {PORTFOLIO_OWNER.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{PORTFOLIO_OWNER.degree}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Full-Width 4-Column Summary Row */}
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-slate-500">University</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-slate-900">
                REVA University
              </p>
              <p className="mt-0.5 text-xs text-slate-600">B.Tech CSE (AI &amp; ML)</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Academic Standing</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-slate-900">
                2nd Year
              </p>
              <p className="mt-0.5 text-xs text-slate-600">3rd Semester</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Portfolio Projects</p>
              <p className="mt-1.5 font-display text-lg font-semibold tabular-nums text-slate-900">
                5 Repositories
              </p>
              <p className="mt-0.5 text-xs text-slate-600">Web · C Graphics · Python</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Certification</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-slate-900">
                Data Structures
              </p>
              <p className="mt-0.5 text-xs text-slate-600">Udemy · Algorithms</p>
            </div>
          </div>
        </section>

        {/* 2. About Me Section */}
        <section id="about" className="border-t border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#2563EB]">
                  <User className="h-4 w-4" />
                  <span>About Me</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                  Focused on software fundamentals and real-world engineering.
                </h2>
              </div>

              <div className="lg:col-span-8">
                <p className="text-base leading-relaxed text-slate-700 sm:text-[17px]">
                  {PORTFOLIO_OWNER.aboutIntro}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-100 pt-6 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Degree</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      B.Tech CSE (AI &amp; ML)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Institution</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {PORTFOLIO_OWNER.college}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Current Progress</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {PORTFOLIO_OWNER.academicStatus}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Technical Skills Section */}
        <section id="skills" className="border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                Technical Capabilities
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                Technical Skills
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                Programming languages, web technologies, databases, and core problem-solving skills
                applied across coursework and development projects.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                      <h3 className="font-display text-lg font-semibold text-slate-900">
                        {category.title}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-slate-400">
                        {category.index}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-500">
                      {category.description}
                    </p>

                    <ul className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
                      {category.items.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-center justify-between py-2.5 text-sm font-medium text-slate-800"
                        >
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Projects Section */}
        <section id="projects" className="border-t border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                  Selected Work
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                  Projects
                </h2>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">
                  Software projects spanning collaborative web applications, C graphics development,
                  and Python tooling.
                </p>
              </div>

              {/* Interactive Category Filter Segmented Control */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(option.value)}
                      className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        isActive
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

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  customContributionNote={contributionNotes[project.id]}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 5. Education & 6. Certifications Sections */}
        <section className="border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* 5. Education */}
              <div id="education" className="scroll-mt-24">
                <div className="mb-6">
                  <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                    Academic Background
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Education
                  </h2>
                </div>

                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
                  >
                    <div>
                      <div className="flex items-center gap-2.5 text-xs font-semibold text-[#2563EB]">
                        <GraduationCap className="h-4 w-4" />
                        <span>Undergraduate Degree</span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-slate-900">
                        {edu.degree}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-slate-700">
                        <span>{edu.institution}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-600">{edu.duration}</span>
                      </div>

                      <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                        {edu.focus}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 6. Certifications */}
              <div id="certifications" className="scroll-mt-24">
                <div className="mb-6">
                  <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                    Verified Learning
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Certifications
                  </h2>
                </div>

                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
                  >
                    <div>
                      <div className="flex items-center gap-2.5 text-xs font-semibold text-[#2563EB]">
                        <Award className="h-4 w-4" />
                        <span>Coursework Certificate</span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-slate-900">
                        {cert.title} – {cert.issuer}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-slate-700">
                        Issued by {cert.issuer}
                      </p>

                      <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                        {cert.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Contact Me Section */}
        <section id="contact" className="border-t border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10">
              <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                    Contact Me
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                    Get in Touch with {PORTFOLIO_OWNER.name}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                    Open to software development internships, collaborative projects, and
                    engineering opportunities.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={DEFAULT_CONTACT_DETAILS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={DEFAULT_CONTACT_DETAILS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    <FolderGit2 className="h-4 w-4 text-slate-700" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" />
                  </a>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {/* Email Card */}
                <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Mail className="h-4 w-4 text-[#2563EB]" />
                      <span>Email</span>
                    </div>
                    <a
                      href={`mailto:${DEFAULT_CONTACT_DETAILS.email}`}
                      className="mt-3 block break-all text-sm font-medium text-slate-900 transition-colors hover:text-[#2563EB]"
                    >
                      {DEFAULT_CONTACT_DETAILS.email}
                    </a>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <a
                      href={`mailto:${DEFAULT_CONTACT_DETAILS.email}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>Send Email</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyValue('email', DEFAULT_CONTACT_DETAILS.email)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Phone className="h-4 w-4 text-[#2563EB]" />
                      <span>Phone</span>
                    </div>
                    <a
                      href={`tel:${DEFAULT_CONTACT_DETAILS.phone}`}
                      className="mt-3 block text-sm font-medium tabular-nums text-slate-900 transition-colors hover:text-[#2563EB]"
                    >
                      {DEFAULT_CONTACT_DETAILS.phone}
                    </a>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <a
                      href={`tel:${DEFAULT_CONTACT_DETAILS.phone}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>Call Now</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyValue('phone', DEFAULT_CONTACT_DETAILS.phone)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* LinkedIn Card */}
                <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Linkedin className="h-4 w-4 text-[#2563EB]" />
                      <span>LinkedIn</span>
                    </div>
                    <p className="mt-3 text-sm font-medium text-slate-900">
                      {PORTFOLIO_OWNER.name} · LinkedIn
                    </p>
                  </div>
                  <div className="mt-4">
                    <a
                      href={DEFAULT_CONTACT_DETAILS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>Visit LinkedIn Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* GitHub Card */}
                <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <FolderGit2 className="h-4 w-4 text-[#2563EB]" />
                      <span>GitHub</span>
                    </div>
                    <p className="mt-3 text-sm font-medium text-slate-900">
                      github.com/pragna165
                    </p>
                  </div>
                  <div className="mt-4">
                    <a
                      href={DEFAULT_CONTACT_DETAILS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>Visit GitHub Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-5 text-center sm:text-left">
                <p className="font-display text-base font-semibold text-slate-900">
                  Let&apos;s Connect and Build Something Great Together!
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_OWNER.name}. B.Tech CSE (AI &amp; ML),{' '}
            {PORTFOLIO_OWNER.college}.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#about" className="transition-colors hover:text-slate-900">
              About
            </a>
            <a href="#skills" className="transition-colors hover:text-slate-900">
              Skills
            </a>
            <a href="#projects" className="transition-colors hover:text-slate-900">
              Projects
            </a>
            <a href="#education" className="transition-colors hover:text-slate-900">
              Education
            </a>
            <a href="#certifications" className="transition-colors hover:text-slate-900">
              Certifications
            </a>
            <a href="#contact" className="transition-colors hover:text-slate-900">
              Contact
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        contributionNote={
          selectedProject
            ? contributionNotes[selectedProject.id] ?? selectedProject.defaultContributionNote ?? ''
            : ''
        }
        onSaveContributionNote={handleSaveContributionNote}
      />
    </div>
  );
}
