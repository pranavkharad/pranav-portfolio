import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
} from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { PROFILE } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import { LinkedInIcon } from "@/components/SocialIcons";
import { withBasePath } from "@/lib/paths";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Recruiter Overview",
  description:
    "30-second recruiter summary of Pranav Kharad: verified education, deployed AI/ML projects, technical stack, certifications, and contact information.",
};

export default function RecruiterPage() {
  const featured = PROJECTS.filter(
    (p) => p.featuredLaunch || p.slug === "ai-nst-project"
  );

  return (
    <main className="bg-black py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-[#A1A1A6] hover:text-[#F5F5F7]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <PrintButton label="Print Summary" />
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-[#424245] px-4 py-2 text-xs text-[#F5F5F7] hover:border-[#A1A1A6]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Online Resume</span>
            </Link>
            <a
              href={withBasePath("/Pranav_Kharad_Resume.pdf")}
              download
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-black hover:opacity-88"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <div className="print-sheet titanium-card space-y-10 rounded-[2rem] p-7 sm:p-11">
          <header className="border-b border-[#424245]/60 pb-8">
            <p className="print-muted font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1A6]">
              Recruiter Overview · Verified Candidate Profile
            </p>
            <h1
              id="main-content"
              tabIndex={-1}
              className="mt-3 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-[#F5F5F7] focus:outline-none"
            >
              {PROFILE.fullName}
            </h1>
            <p className="print-muted mt-2 text-base text-[#A1A1A6]">
              {PROFILE.roles.join(" · ")}
            </p>
            <div className="print-muted mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#A1A1A6]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex items-center gap-1.5 text-[#F5F5F7] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.contact.email}
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5F5F7] hover:underline"
              >
                <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                github.com/pranavkharad
              </a>
              {PROFILE.contact.linkedin && (
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5F5F7] hover:underline"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  linkedin.com/in/pranav-kharad
                </a>
              )}
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#A1A1A6]">
              {PROFILE.about.summary}
            </p>
          </header>

          <section aria-labelledby="rec-edu">
            <h2
              id="rec-edu"
              className="print-muted font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1A6]"
            >
              Education &amp; Target Roles
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#424245]/60 bg-black/50 p-5">
                <h3 className="text-sm font-semibold text-[#F5F5F7]">
                  {PROFILE.education.degree}
                </h3>
                <p className="print-muted mt-1 text-xs text-[#A1A1A6]">
                  {PROFILE.education.institution} · {PROFILE.education.stage}
                </p>
                <p className="print-muted mt-2 text-[11px] text-[#A1A1A6]/80">
                  {PROFILE.education.period}
                </p>
              </div>
              <div className="rounded-2xl border border-[#424245]/60 bg-black/50 p-5">
                <h3 className="text-sm font-semibold text-[#F5F5F7]">
                  Open To Opportunities
                </h3>
                <ul className="mt-2.5 flex flex-wrap gap-1.5" role="list">
                  {PROFILE.openToRoles.map((role) => (
                    <li
                      key={role}
                      className="rounded-full border border-[#424245] px-2.5 py-1 text-[11px] text-[#F5F5F7]"
                    >
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section aria-labelledby="rec-projects">
            <h2
              id="rec-projects"
              className="print-muted font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1A6]"
            >
              Deployed &amp; Verified Projects
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {featured.map((p) => (
                <article
                  key={p.slug}
                  className="rounded-2xl border border-[#424245]/60 bg-black/50 p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#F5F5F7]">
                      {p.name}
                    </h3>
                    <span className="print-muted font-mono text-[10px] text-[#A1A1A6]">
                      {p.year}
                    </span>
                  </div>
                  <p className="print-muted mt-2 text-xs leading-relaxed text-[#A1A1A6]">
                    {p.shortDescription}
                  </p>
                  <p className="print-muted mt-3 font-mono text-[11px] text-[#A1A1A6]">
                    {p.techStack.slice(0, 6).join(" · ")}
                  </p>
                  <div className="no-print mt-4 flex flex-wrap gap-3 text-xs">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="inline-flex items-center gap-1 text-[#F5F5F7] hover:underline"
                    >
                      Case Study
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                    {p.liveDemoUrl && (
                      <a
                        href={p.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#A1A1A6] hover:text-[#F5F5F7]"
                      >
                        Live App
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#A1A1A6] hover:text-[#F5F5F7]"
                      >
                        GitHub
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="rec-skills">
            <h2
              id="rec-skills"
              className="print-muted font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1A6]"
            >
              Technical Skills Matrix
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-xl border border-[#424245]/50 bg-black/40 p-4"
                >
                  <h3 className="text-xs font-medium text-[#F5F5F7]">
                    {cat.title}
                  </h3>
                  <p className="print-muted mt-1.5 text-xs leading-relaxed text-[#A1A1A6]">
                    {cat.skills.map((s) => s.name).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="rec-creds">
            <h2
              id="rec-creds"
              className="print-muted font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1A6]"
            >
              Verified Achievements &amp; Certifications
            </h2>
            <ul className="mt-4 space-y-3" role="list">
              {PROFILE.achievements.map((a) => (
                <li
                  key={a.id}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-[#424245]/60 bg-black/50 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F5F5F7]">
                      {a.title}
                    </p>
                    <p className="print-muted text-xs text-[#A1A1A6]">
                      {a.issuer} · {a.date}
                    </p>
                  </div>
                  {a.verifyUrl && (
                    <a
                      href={a.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-print inline-flex items-center gap-1 text-xs text-[#F5F5F7] hover:underline"
                    >
                      Verify ({a.credentialId})
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
