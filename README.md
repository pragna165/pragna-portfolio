# Pragna Onteddu — Personal Portfolio

A modern, responsive personal portfolio website built for **Pragna Onteddu**, a 2nd-year (3rd semester) B.Tech Computer Science and Engineering (Artificial Intelligence and Machine Learning) student at **REVA University**.

## Sections Included

- **Home / Introduction**: Name, degree, specialization, introduction, and direct actions (`View My Projects`, `Contact Me`).
- **About Me**: Concise student-focused overview of academic focus and interest in software development.
- **Education**: Academic background covering REVA University, Narayana Junior College (Kadapa, Andhra Pradesh), and Nagarjuna School.
- **Technical Skills**: Organized by Programming (`C Programming Fundamentals`, `Python`), Web Development (`Frontend Development`), and Database (`Database Management`).
- **Projects**: Filterable showcase featuring:
  - *TaskFlow — To-Do List Manager* (React, TypeScript, Supabase)
  - *Hospital Scan Booking System* (Web Application)
  - *TeamConnect* (Collaboration Application Concept)
  - *Resume Analyzer* (Python)
  - *2D Graphics Editor* (C)
- **Resume**: View and Download actions wired to an explicit placeholder notice until a resume PDF is added.
- **Contact**: Links to GitHub and LinkedIn, contact detail placeholders, and a client-side validated contact form.

## Technologies Used

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- **Motion** (subtle scroll and entrance animations)

## Updating Placeholders

All profile data, project links, resume settings, and contact placeholders are centralized in `src/data/portfolio.ts`:

1. **Resume PDF**: Place your resume file inside `public/` (e.g., `public/Pragna_Onteddu_Resume.pdf`) and update `RESUME_CONFIG` in `src/data/portfolio.ts` and `src/components/ResumeSection.tsx`.
2. **Project Links**: Replace `githubProfileUrl` / `demoPlaceholderNote` on individual entries in `PROJECTS` (`src/data/portfolio.ts`) with direct repository and live deployment URLs as they become available.
3. **Contact Details & Backend**: Update `contactPlaceholders` in `src/data/portfolio.ts`, and optionally connect `ContactSection.tsx` to a form service (such as Formspree or EmailJS) when ready.

## Running Locally

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to your GitHub account (`https://github.com/pragna165`).
2. Import the repository in [Vercel](https://vercel.com).
3. Vercel automatically detects Vite (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.
