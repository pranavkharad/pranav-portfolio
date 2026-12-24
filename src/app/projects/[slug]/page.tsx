import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCode2,
} from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import {
  PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.name} — Case Study`,
    description: project.shortDescription,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <main className="bg-black">
      <article className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs text-[#A1A1A6] transition-colors hover:text-[#F5F5F7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>

        {/* Hero */}
        <header className="mt-8 border-b border-[#424245]/50 pb-12">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1A6]">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
            <span>·</span>
            <span className="rounded-full border border-[#424245] px-2.5 py-0.5 text-[#F5F5F7]">
              {project.status}
            </span>
          </div>

          <h1
            id="main-content"
            tabIndex={-1}
            className="mt-4 text-[clamp(2.25rem,5.2vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.038em] text-[#F5F5F7] focus:outline-none"
          >
            {project.name}
          </h1>

          <p className="mt-4 max-w-3xl text-xl leading-snug text-[#A1A1A6]">
            {project.tagline}
          </p>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#A1A1A6]/90">
            {project.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-88"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="rounded-full border border-dashed border-[#424245] px-4 py-2.5 text-xs text-[#A1A1A6]">
                Live demo pending deployment
              </span>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#424245] bg-[#1D1D1F]/70 px-5 py-2.5 text-sm text-[#F5F5F7] transition-colors hover:border-[#A1A1A6]"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                <span>Source Code</span>
              </a>
            ) : (
              <span className="rounded-full border border-dashed border-[#424245] px-4 py-2.5 text-xs text-[#A1A1A6]">
                Public repository link pending
              </span>
            )}

            {project.apiDocsUrl && (
              <a
                href={project.apiDocsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#424245] px-4 py-2.5 text-sm text-[#A1A1A6] transition-colors hover:border-[#A1A1A6] hover:text-[#F5F5F7]"
              >
                <FileCode2 className="h-4 w-4" aria-hidden="true" />
                <span>Swagger API Docs</span>
              </a>
            )}
          </div>
        </header>

        {/* Product Showcase Visual */}
        <section className="mt-12" aria-label="Project preview">
          <ProjectVisual project={project} aspect="aspect-[16/9]" priority />
          <p className="mt-3 text-center text-xs text-[#A1A1A6]">
            {project.screenshot?.caption || project.verificationNote}
          </p>
        </section>

        {/* Role & Stack Strip */}
        <section className="mt-14 grid gap-6 border-y border-[#424245]/50 py-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-[11px] uppercase tracking-[0.16em] text-[#A1A1A6]">
              Role
            </h2>
            <p className="mt-2 text-sm font-medium text-[#F5F5F7]">
              {project.role}
            </p>
          </div>
          <div className="md:col-span-8">
            <h2 className="text-[11px] uppercase tracking-[0.16em] text-[#A1A1A6]">
              Technology Stack
            </h2>
            <ul className="mt-2.5 flex flex-wrap gap-1.5" role="list">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[#424245]/80 bg-[#1D1D1F]/70 px-3 py-1 text-xs text-[#F5F5F7]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Problem & Solution */}
        <section className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="titanium-card rounded-3xl p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1A6]">
              01 · Problem Statement
            </p>
            <h2 className="mt-2.5 text-xl font-semibold text-[#F5F5F7]">
              What needed solving
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1A6]">
              {project.problem}
            </p>
          </div>
          <div className="titanium-card rounded-3xl p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1A6]">
              02 · My Solution
            </p>
            <h2 className="mt-2.5 text-xl font-semibold text-[#F5F5F7]">
              How it was engineered
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1A6]">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Key Features */}
        <section className="mt-16" aria-labelledby="key-features-heading">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1A6]">
            03 · Capabilities
          </p>
          <h2
            id="key-features-heading"
            className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7]"
          >
            Key Features
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2" role="list">
            {project.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 rounded-2xl border border-[#424245]/60 bg-[#0E0E10] p-4 text-sm leading-relaxed text-[#A1A1A6]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F5F5F7]"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Architecture Overview */}
        <section className="mt-16" aria-labelledby="architecture-heading">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1A6]">
            04 · System Design
          </p>
          <h2
            id="architecture-heading"
            className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7]"
          >
            Architecture Overview
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.architecture.map((step) => (
              <div
                key={step.stage}
                className="titanium-card rounded-2xl p-5"
              >
                <span className="font-mono text-[11px] text-[#A1A1A6]">
                  {step.stage}
                </span>
                <h3 className="mt-2 text-sm font-medium text-[#F5F5F7]">
                  {step.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1A6]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#A1A1A6]/80">
            {project.architectureNote}
          </p>
        </section>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="mt-20 grid gap-4 border-t border-[#424245]/50 pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prev.slug}`}
            className="titanium-card group rounded-2xl p-5 transition-colors hover:border-[#A1A1A6]/50"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#A1A1A6]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Previous Project
            </span>
            <span className="mt-2 block text-base font-medium text-[#F5F5F7] group-hover:underline">
              {prev.name}
            </span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="titanium-card group rounded-2xl p-5 text-right transition-colors hover:border-[#A1A1A6]/50"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#A1A1A6]">
              Next Project
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2 block text-base font-medium text-[#F5F5F7] group-hover:underline">
              {next.name}
            </span>
          </Link>
        </nav>
      </article>
    </main>
  );
}
