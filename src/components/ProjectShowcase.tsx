"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";

export function ProjectShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const visibleProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#424245]/40 bg-[#070708]"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A1A1A6]">
                Project Catalog
              </p>
              <h2
                id="projects-heading"
                className="mt-3 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F5F7]"
              >
                Featured Projects
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1A6]">
                Every entry separates verified deployments and public GitHub
                repositories from local prototypes or pending documentation.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                      active
                        ? "text-black"
                        : "border border-[#424245]/70 text-[#A1A1A6] hover:text-[#F5F5F7]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-0 rounded-full bg-[#F5F5F7]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => {
              const isExpanded = expandedSlug === project.slug;
              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="titanium-card flex flex-col overflow-hidden rounded-3xl p-5 transition-colors hover:border-[#A1A1A6]/40 sm:p-6"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    data-cursor-label="View"
                    className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    <ProjectVisual project={project} aspect="aspect-[16/10]" />
                  </Link>

                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1A6]">
                        {project.category}
                      </span>
                      <span className="text-[11px] text-[#A1A1A6]">
                        {project.role}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1A6]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#424245]/70 bg-black/50 px-2.5 py-1 text-[11px] text-[#A1A1A6]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 6 && (
                        <span className="rounded-full border border-[#424245]/50 px-2.5 py-1 text-[11px] text-[#A1A1A6]/80">
                          +{project.techStack.length - 6} more
                        </span>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#424245]/50 pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-black transition-opacity hover:opacity-88"
                        >
                          <span>View Details</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#424245] px-3.5 py-2 text-xs text-[#F5F5F7] transition-colors hover:border-[#A1A1A6]"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <span className="rounded-full border border-dashed border-[#424245]/80 px-3 py-2 text-[11px] text-[#A1A1A6]/75">
                            Repo Pending
                          </span>
                        )}
                        {project.liveDemoUrl ? (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#424245] px-3.5 py-2 text-xs text-[#F5F5F7] transition-colors hover:border-[#A1A1A6]"
                          >
                            <span>Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedSlug(isExpanded ? null : project.slug)
                        }
                        className="inline-flex items-center gap-1 text-xs text-[#A1A1A6] transition-colors hover:text-[#F5F5F7]"
                      >
                        <span>{isExpanded ? "Hide Brief" : "Quick Brief"}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 space-y-3 rounded-2xl border border-[#424245]/60 bg-black/60 p-4 text-xs leading-relaxed text-[#A1A1A6]">
                            <div>
                              <span className="block font-medium text-[#F5F5F7]">
                                Problem
                              </span>
                              <p className="mt-1">{project.problem}</p>
                            </div>
                            <div>
                              <span className="block font-medium text-[#F5F5F7]">
                                Solution
                              </span>
                              <p className="mt-1">{project.solution}</p>
                            </div>
                            <div>
                              <span className="block font-medium text-[#F5F5F7]">
                                Architecture
                              </span>
                              <p className="mt-1 font-mono text-[11px] text-[#A1A1A6]">
                                {project.architecture
                                  .map((a) => a.label)
                                  .join(" → ")}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
