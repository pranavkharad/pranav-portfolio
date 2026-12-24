"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { PROJECTS } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";

export function FeaturedLaunches() {
  const launches = PROJECTS.filter((p) => p.featuredLaunch);

  return (
    <section
      id="featured"
      aria-labelledby="featured-launches-heading"
      className="border-b border-[#424245]/40 bg-black"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A1A1A6]">
            Flagship Launches
          </p>
          <h2
            id="featured-launches-heading"
            className="mt-3 max-w-3xl text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F5F7]"
          >
            Built like real products. Deployed for immediate use.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1A6]">
            Selected live applications verified directly from GitHub, Railway,
            and Streamlit Community Cloud.
          </p>
        </Reveal>

        <div className="mt-20 space-y-24 sm:space-y-32">
          {launches.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <Reveal key={project.slug}>
                <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={`lg:col-span-5 ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1A6]">
                      0{idx + 1} · {project.category}
                    </p>
                    <h3 className="mt-3 text-[clamp(1.75rem,3vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F5F5F7]">
                      {project.name}
                    </h3>
                    <p className="mt-2.5 text-lg leading-snug text-[#A1A1A6]">
                      {project.tagline}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-[#A1A1A6]/90">
                      {project.shortDescription}
                    </p>

                    {project.metricsLabel && (
                      <ul
                        className="mt-6 flex flex-wrap gap-2"
                        aria-label={`${project.name} highlights`}
                      >
                        {project.metricsLabel.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-[#424245]/80 bg-[#1D1D1F]/70 px-3 py-1 text-xs text-[#F5F5F7]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        data-cursor-label="Case"
                        className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-xs font-medium text-black transition-opacity hover:opacity-88"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#424245] px-4 py-2.5 text-xs text-[#F5F5F7] transition-colors hover:border-[#A1A1A6]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} source code on GitHub`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#424245] text-[#A1A1A6] transition-colors hover:border-[#A1A1A6] hover:text-[#F5F5F7]"
                        >
                          <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      data-cursor-label="Open"
                      className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      <ProjectVisual project={project} priority={idx === 0} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
