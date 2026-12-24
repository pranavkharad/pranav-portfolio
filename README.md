# Pranav Kharad — Premium Developer Portfolio

An Apple-inspired, minimal, production-ready developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

Maintains the strict monochrome palette:
- **Obsidian Black** (`#000000`) — primary background
- **Space Black** (`#1D1D1F`) — cards and surfaces
- **Titanium Grey** (`#424245`) — borders and secondary surfaces
- **Silver** (`#A1A1A6`) — secondary typography
- **Pure White** (`#F5F5F7`) — headings and primary text

---

## Features Implemented

- **Cinematic Hero Experience** — Animated headline reveal, subtle ambient monochrome lighting, verified availability indicator, location (`Pune, India`), sculptural PK portrait placeholder frame (ready for your headshot), magnetic CTAs, and scroll cue.
- **Apple-Style Flagship Product Launches** — Full-width alternating product presentations for **AI Resume ATS Scorer**, **AttendAI** (with real cropped deployment screenshot), and **AI Gym Coach**.
- **Interactive Project Showcase** — Filterable catalog of 9 projects (`All`, `AI / ML`, `NLP & LLM`, `Computer Vision`, `Systems & Data`, `Java`) with expandable inline briefs and dedicated case-study pages (`/projects/[slug]`).
- **Custom Interaction System** — Desktop-only precision cursor (`pointer: fine`), magnetic primary buttons, animated active navigation pill (`layoutId`), subtle scroll-reveals, and branded `PK` loading intro (session-scoped, respects `prefers-reduced-motion`).
- **Interactive Monochrome Tech Stack** — Organized across all 7 requested categories with hover/focus usage explanations grounded in real projects (no fake proficiency percentages).
- **Recruiter Mode** — Homepage 30-second brief plus dedicated `/recruiter` summary page.
- **Resume Experience (`/resume`)** — View online, print cleanly (`@media print`), or download `/Pranav_Kharad_Resume.pdf` (auto-generated strictly from verified details).
- **Command Palette (`⌘K` / `Ctrl+K`)** — Built with native accessible `<dialog>` (`showModal()`, `closedby="any"` + pointer fallback, `overscroll-behavior: contain`, keyboard navigation).
- **Ask Pranav AI Assistant** — Floating dark chat interface powered by `/api/chat` with Groq LLM support when `GROQ_API_KEY` is configured, gracefully falling back to a verified local knowledge base.
- **Live GitHub Integration** — Server-cached `/api/github` proxy fetching public repositories for `@pranavkharad` with static verified fallback.
- **Validated Contact Form** — Connected to `/api/contact` with Zod validation and honest delivery feedback (never fakes email delivery when `RESEND_API_KEY` is unset; provides a pre-filled `mailto:` fallback).
- **Personal Branding & SEO** — Custom `PK` geometric monogram (`src/app/icon.svg`), wordmark, Open Graph metadata, `sitemap.ts`, and `robots.ts`.

---

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run lint
npm run build
npm start
```

---

## Environment Variables (`.env.local`)

All keys remain strictly server-side (never exposed to browser bundles):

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

## Remaining Placeholders to Customize

1. **Professional Portrait**: Add your headshot to `public/images/portrait.jpg` and swap it into the frame in `src/components/HeroSection.tsx`.
2. **Final Signed Resume PDF**: Replace `public/Pranav_Kharad_Resume.pdf` with your finalized PDF.
3. **Academic Dates / Optional CGPA**: Update `PROFILE.education.period` and `PROFILE.education.cgpa` in `src/data/portfolio.ts`.
4. **WePitch 1.0 Details**: Add official organizer name and date in `PROFILE.achievements`.
5. **Project Links Pending**: Add public repository/demo URLs for *Weather Planning Agent*, *MediFlow AI Pro*, and *Bike-Sharing Data Warehouse & Predictive Analytics* once published.
6. **Live Email & LLM Keys**: Populate `RESEND_API_KEY` and `GROQ_API_KEY` in `.env.local` if you want server-side email delivery and live LLM chat.

---

## Verification Policy

No internships, employment history, GPAs, performance benchmarks, repository URLs, or credentials were fabricated. GitHub repositories, live deployments, the Coursera UC Davis Tableau certificate (`6BUB8PQ6BPN0`), the AttendAI screenshot, and the Weather Planning Agent source files were verified directly from Pranav Kharad's public profile and local workspace files.
