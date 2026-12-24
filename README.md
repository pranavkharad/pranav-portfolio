# Pranav Kharad — Personal Developer Portfolio

**Live Site:** [https://pranavkharad.github.io/pranav-portfolio/](https://pranavkharad.github.io/pranav-portfolio/)  
**Recruiter Overview:** [/recruiter](https://pranavkharad.github.io/pranav-portfolio/recruiter/) · **Online Resume:** [/resume](https://pranavkharad.github.io/pranav-portfolio/resume/) · **PDF Resume:** [Pranav_Kharad_Resume.pdf](https://pranavkharad.github.io/pranav-portfolio/Pranav_Kharad_Resume.pdf)

[![Live Portfolio](https://img.shields.io/badge/Live%20Portfolio-GitHub%20Pages-000000?style=flat-square&logo=githubpages&logoColor=white)](https://pranavkharad.github.io/pranav-portfolio/)
[![Deploy Status](https://img.shields.io/github/actions/workflow/status/pranavkharad/pranav-portfolio/deploy-pages.yml?branch=main&style=flat-square&label=Pages%20Deploy)](https://github.com/pranavkharad/pranav-portfolio/actions/workflows/deploy-pages.yml)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-pranav--kharad-1D1D1F?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pranav-kharad)
[![GitHub](https://img.shields.io/badge/GitHub-pranavkharad-1D1D1F?style=flat-square&logo=github&logoColor=white)](https://github.com/pranavkharad)

An Apple-inspired, minimal, production-ready developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

### Colour System
- **Obsidian Black** (`#000000`) — primary background
- **Space Black** (`#1D1D1F`) — cards and surfaces
- **Titanium Grey** (`#424245`) — borders and secondary surfaces
- **Silver** (`#A1A1A6`) — secondary typography
- **Pure White** (`#F5F5F7`) — headings and primary text

---

## Features Implemented

- **Cinematic Hero Experience** — Animated headline reveal, subtle ambient monochrome lighting, scroll-linked parallax depth, verified availability indicator, location (`Pune, India`), active GitHub + LinkedIn links, sculptural `PK` portrait placeholder frame, magnetic CTAs, and scroll cue.
- **Apple-Style Flagship Product Launches** — Full-width alternating product presentations for **AI Resume ATS Scorer**, **AttendAI** (with real cropped deployment screenshot), and **AI Gym Coach**.
- **Interactive Project Showcase** — Filterable catalog of 9 projects (`All`, `AI / ML`, `NLP & LLM`, `Computer Vision`, `Systems & Data`, `Java`) with expandable inline briefs and dedicated case-study pages (`/projects/[slug]`).
- **Custom Interaction System** — Desktop-only precision cursor (`pointer: fine`), magnetic primary buttons, hairline scroll-progress indicator, animated active navigation pill (`layoutId`), subtle scroll reveals, and branded `PK` loading intro (session-scoped, respects `prefers-reduced-motion`).
- **Interactive Monochrome Tech Stack** — Organized across 7 categories with hover/focus usage explanations grounded in real projects (no fake proficiency percentages).
- **Recruiter Mode** — Homepage 30-second brief plus dedicated [/recruiter](https://pranavkharad.github.io/pranav-portfolio/recruiter/) executive summary page.
- **Resume Experience (`/resume`)** — View online, print cleanly (`@media print`), or download [Pranav_Kharad_Resume.pdf](public/Pranav_Kharad_Resume.pdf) (generated strictly from verified details).
- **Command Palette (`⌘K` / `Ctrl+K`)** — Native accessible `<dialog>` (`showModal()`, `closedby="any"` + pointer fallback, `overscroll-behavior: contain`, keyboard navigation, instant `Escape` close).
- **Ask Pranav AI Assistant** — Floating dark chat interface powered by `/api/chat` (Groq LLM when `GROQ_API_KEY` is set) with seamless verified local knowledge-base mode for static hosting.
- **Live GitHub Integration** — Server-cached `/api/github` proxy on Node hosts and direct public GitHub API fetch on GitHub Pages, both backed by a verified static snapshot fallback.
- **Validated Contact Form** — Connected to `/api/contact` (Zod + Resend when `RESEND_API_KEY` is set). On static hosting or when unconfigured, validates client-side and honestly offers a pre-filled `mailto:` link instead of faking delivery.
- **Personal Branding & SEO** — Custom `PK` geometric monogram (`src/app/icon.svg`), wordmark, Open Graph metadata, `sitemap.ts`, and `robots.ts`.

---

## Deployment Architecture

This repository supports **both** static and full-stack hosting from the same `main` branch:

- **GitHub Pages (currently live):** [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) runs on every push to `main`. It temporarily moves `src/app/api` aside inside the runner, builds a static export (`GITHUB_PAGES=true`, `basePath: "/pranav-portfolio"`, `images.unoptimized: true`), and deploys `./out` to `https://pranavkharad.github.io/pranav-portfolio/`. Client-side fallbacks automatically power **Live from GitHub**, **Ask Pranav**, and `mailto:` contact with zero `404` errors.
- **Vercel / Railway / Node Hosting:** All server API routes (`src/app/api/chat`, `src/app/api/contact`, `src/app/api/github`) remain intact on `main`. Deploy directly without changing any source code and configure optional keys from `.env.example`.

---

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build & Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm start
```

### Environment Variables (`.env.local`, Server-Side Only)

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL for `sitemap.xml` and `robots.txt` |
| `GITHUB_TOKEN` | Optional | Increases GitHub API rate limits in `/api/github` |
| `RESEND_API_KEY` | Optional | Enables real email delivery in `/api/contact` |
| `CONTACT_TO_EMAIL` | Optional | Override recipient email (defaults to `kharadpranav@gmail.com`) |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address for Resend |
| `GROQ_API_KEY` | Optional | Enables live LLM mode in **Ask Pranav** (`/api/chat`) |
| `GROQ_MODEL` | Optional | Defaults to `llama-3.3-70b-versatile` |

---

## Remaining Optional Customizations

1. **Professional Portrait**: Add your headshot at `public/images/portrait.jpg` and swap it into `src/components/HeroSection.tsx`.
2. **Signed Final Resume PDF**: Replace `public/Pranav_Kharad_Resume.pdf` with your finalized PDF if desired.
3. **Academic Dates / Optional CGPA**: Update `PROFILE.education.period` and `PROFILE.education.cgpa` in `src/data/portfolio.ts`.
4. **WePitch 1.0 Details**: Add official organizer name and date in `PROFILE.achievements`.
5. **Pending Project Links**: Add public repo/demo URLs for *Weather Planning Agent*, *MediFlow AI Pro*, and *Bike-Sharing Data Warehouse & Predictive Analytics* once published.
6. **Optional Full-Stack Hosting Keys**: Add `RESEND_API_KEY` and `GROQ_API_KEY` if you later deploy to Vercel or Railway.

---

## Verification Policy

No internships, employment history, GPAs, performance benchmarks, repository URLs, or credentials were fabricated. GitHub repositories, live deployments, LinkedIn (`linkedin.com/in/pranav-kharad`), the Coursera UC Davis Tableau certificate (`6BUB8PQ6BPN0`), the AttendAI screenshot, and the Weather Planning Agent source files were verified directly from Pranav Kharad's public profile and local workspace files.
