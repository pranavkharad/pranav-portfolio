import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import { withBasePath } from "@/lib/paths";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "View, print, or download Pranav Kharad's resume built strictly from verified education, projects, skills, and certifications.",
};

export default function ResumePage() {
  const resumeProjects = PROJECTS.filter(
    (p) =>
      p.featuredLaunch ||
      p.slug === "ai-nst-project" ||
      p.slug === "weather-intelligence-agent" ||
      p.slug === "mediflow-ai-pro"
  );

  return (
    <main className="bg-black py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-[#A1A1A6] hover:text-[#F5F5F7]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <PrintButton label="Print Resume" />
            <a
              href={withBasePath("/Pranav_Kharad_Resume.pdf")}
              download
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-2 text-xs font-medium text-black hover:opacity-88"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <article className="print-sheet titanium-card rounded-[2rem] p-8 sm:p-12">
          <header className="border-b border-[#424245]/70 pb-6">
            <h1
              id="main-content"
              tabIndex={-1}
              className="text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] focus:outline-none sm:text-4xl"
            >
              {PROFILE.fullName}
            </h1>
            <p className="print-muted mt-1.5 text-sm text-[#A1A1A6]">
              {PROFILE.roles.join(" | ")}
            </p>
            <div className="print-muted mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#A1A1A6]">
              <span>{PROFILE.location}</span>
              <span>·</span>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="text-[#F5F5F7] hover:underline"
              >
                {PROFILE.contact.email}
              </a>
              <span>·</span>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5F5F7] hover:underline"
              >
                github.com/pranavkharad
              </a>
              <span>·</span>
              <span>
                {PROFILE.contact.linkedin ? (
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5F5F7] hover:underline"
                  >
                    linkedin.com/in/pranav-kharad
                  </a>
                ) : (
                  "LinkedIn: [Add URL in portfolio.ts]"
                )}
              </span>
            </div>
          </header>

          <section className="mt-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F5F7]">
              Summary
            </h2>
            <p className="print-muted mt-2.5 text-sm leading-relaxed text-[#A1A1A6]">
              {PROFILE.about.summary}
            </p>
          </section>

          <section className="mt-7 border-t border-[#424245]/50 pt-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F5F7]">
              Education
            </h2>
            <div className="mt-3 flex flex-col justify-between gap-1 sm:flex-row">
              <div>
                <h3 className="text-sm font-medium text-[#F5F5F7]">
                  {PROFILE.education.degree} ({PROFILE.education.stage})
                </h3>
                <p className="print-muted text-xs text-[#A1A1A6]">
                  {PROFILE.education.institution}
                </p>
              </div>
              <p className="print-muted font-mono text-[11px] text-[#A1A1A6]">
                {PROFILE.education.period}
              </p>
            </div>
          </section>

          <section className="mt-7 border-t border-[#424245]/50 pt-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F5F7]">
              Technical Skills
            </h2>
            <dl className="mt-3 space-y-2 text-xs leading-relaxed">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="grid gap-1 sm:grid-cols-12">
                  <dt className="font-medium text-[#F5F5F7] sm:col-span-4">
                    {cat.title}
                  </dt>
                  <dd className="print-muted text-[#A1A1A6] sm:col-span-8">
                    {cat.skills.map((s) => s.name).join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-7 border-t border-[#424245]/50 pt-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F5F7]">
              Selected Projects
            </h2>
            <div className="mt-4 space-y-5">
              {resumeProjects.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#F5F5F7]">
                      {project.name}
                    </h3>
                    <span className="print-muted font-mono text-[11px] text-[#A1A1A6]">
                      {project.status}
                    </span>
                  </div>
                  <p className="print-muted mt-0.5 font-mono text-[11px] text-[#A1A1A6]">
                    {project.techStack.join(" · ")}
                  </p>
                  <ul className="print-muted mt-2 space-y-1 text-xs leading-relaxed text-[#A1A1A6]" role="list">
                    {project.keyFeatures.slice(0, 3).map((feat) => (
                      <li key={feat}>• {feat}</li>
                    ))}
                  </ul>
                  <div className="no-print mt-1.5 flex flex-wrap gap-4 text-[11px]">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#A1A1A6] hover:text-[#F5F5F7]"
                      >
                        GitHub
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#A1A1A6] hover:text-[#F5F5F7]"
                      >
                        Live App
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7 border-t border-[#424245]/50 pt-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F5F7]">
              Certifications &amp; Achievements
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs" role="list">
              {PROFILE.achievements.map((a) => (
                <li key={a.id} className="flex flex-col justify-between gap-1 sm:flex-row">
                  <div>
                    <span className="font-medium text-[#F5F5F7]">{a.title}</span>
                    <span className="print-muted text-[#A1A1A6]">
                      {" "}
                      — {a.issuer}
                    </span>
                  </div>
                  <span className="print-muted font-mono text-[11px] text-[#A1A1A6]">
                    {a.date}
                    {a.credentialId ? ` · ID: ${a.credentialId}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <p className="no-print mt-8 rounded-2xl border border-dashed border-[#424245] bg-black/50 p-4 text-[11px] leading-relaxed text-[#A1A1A6]">
            Generated strictly from verified portfolio information — no fabricated
            internships, GPAs, or metrics. To supply your own signed PDF, replace{" "}
            <code className="font-mono text-[#F5F5F7]">
              public/Pranav_Kharad_Resume.pdf
            </code>
            .
          </p>
        </article>
      </div>
    </main>
  );
}
