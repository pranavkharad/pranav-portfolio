import Link from "next/link";
import { ArrowRight, Download, FileText, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";
import { withBasePath } from "@/lib/paths";
import { Reveal } from "@/components/Reveal";

export function RecruiterOverviewSection() {
  const flagship = PROJECTS.filter((p) => p.featuredLaunch || p.slug === "ai-nst-project");

  return (
    <section
      id="recruiter-overview"
      aria-labelledby="recruiter-heading"
      className="border-b border-[#424245]/40 bg-[#070708]"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <div className="titanium-card rounded-[2rem] p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col justify-between gap-6 border-b border-[#424245]/50 pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A1A1A6]">
                  Recruiter Overview · 30-Second Brief
                </p>
                <h2
                  id="recruiter-heading"
                  className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F5F5F7]"
                >
                  Hiring? Everything verified, in one scan.
                </h2>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/recruiter"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-xs font-medium text-black transition-opacity hover:opacity-88"
                >
                  <span>Full Recruiter View</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-full border border-[#424245] px-4 py-2.5 text-xs text-[#F5F5F7] transition-colors hover:border-[#A1A1A6]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Resume</span>
                </Link>
                <a
                  href={withBasePath("/Pranav_Kharad_Resume.pdf")}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[#424245] px-4 py-2.5 text-xs text-[#F5F5F7] transition-colors hover:border-[#A1A1A6]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PDF</span>
                </a>
              </div>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A1A1A6]">
                  Profile &amp; Roles
                </h3>
                <p className="mt-3 text-sm font-medium text-[#F5F5F7]">
                  {PROFILE.fullName}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1A6]">
                  {PROFILE.education.stage} {PROFILE.education.degree},{" "}
                  {PROFILE.education.institution}.
                </p>
                <p className="mt-3 text-xs text-[#A1A1A6]">
                  Target: {PROFILE.openToRoles.join(" · ")}
                </p>
              </div>

              <div>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A1A1A6]">
                  Core Technologies
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5" role="list">
                  {[
                    "Python",
                    "FastAPI",
                    "Streamlit",
                    "PyTorch",
                    "spaCy",
                    "MediaPipe",
                    "LangChain",
                    "Supabase",
                    "Docker",
                    "SQL",
                    "Java",
                  ].map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[#424245]/70 bg-black/50 px-2.5 py-1 text-[11px] text-[#F5F5F7]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A1A1A6]">
                  Live Deployed Projects
                </h3>
                <ul className="mt-3 space-y-2 text-xs" role="list">
                  {flagship.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/projects/${p.slug}`}
                        className="text-[#F5F5F7] underline-offset-4 hover:underline"
                      >
                        {p.name}
                      </Link>
                      <span className="block text-[11px] text-[#A1A1A6]">
                        {p.category}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A1A1A6]">
                  Credentials &amp; Contact
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-[#A1A1A6]" role="list">
                  <li className="text-[#F5F5F7]">WePitch 1.0 — First Runner-Up</li>
                  <li>Tableau Cert · UC Davis / Coursera</li>
                  <li className="pt-2">
                    <a
                      href={`mailto:${PROFILE.contact.email}`}
                      className="inline-flex items-center gap-1.5 text-[#F5F5F7] hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{PROFILE.contact.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#F5F5F7]"
                    >
                      github.com/pranavkharad
                    </a>
                  </li>
                  {PROFILE.contact.linkedin && (
                    <li>
                      <a
                        href={PROFILE.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#F5F5F7]"
                      >
                        linkedin.com/in/pranav-kharad
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
