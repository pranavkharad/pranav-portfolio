"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import type { GitHubProfileData, GitHubRepoSummary } from "@/lib/github";
import { IS_STATIC_EXPORT } from "@/lib/paths";
import { Reveal } from "@/components/Reveal";

const EXCLUDED_REPOS = new Set(["pranavkharad", "delta-demo", "project2", "pranav-portfolio"]);

export function GitHubSection({
  initialData,
}: {
  initialData: GitHubProfileData;
}) {
  const [data, setData] = useState<GitHubProfileData>(initialData);

  useEffect(() => {
    let active = true;
    if (IS_STATIC_EXPORT) {
      Promise.all([
        fetch("https://api.github.com/users/pranavkharad").then((r) =>
          r.ok ? r.json() : null
        ),
        fetch(
          "https://api.github.com/users/pranavkharad/repos?per_page=100&sort=updated"
        ).then((r) => (r.ok ? r.json() : null)),
      ])
        .then(([user, rawRepos]) => {
          if (!active || !user || !Array.isArray(rawRepos)) return;
          const repos: GitHubRepoSummary[] = rawRepos
            .filter(
              (r: { fork?: boolean; name: string }) =>
                !r.fork && !EXCLUDED_REPOS.has(r.name)
            )
            .map(
              (r: {
                id: number;
                name: string;
                description: string | null;
                html_url: string;
                homepage: string | null;
                language: string | null;
                topics?: string[];
                stargazers_count?: number;
                forks_count?: number;
                pushed_at?: string;
              }) => ({
                id: r.id,
                name: r.name,
                description: r.description,
                htmlUrl: r.html_url,
                homepage:
                  r.homepage && r.homepage.trim().length > 0
                    ? r.homepage
                    : null,
                language: r.language,
                topics: Array.isArray(r.topics) ? r.topics : [],
                stars: r.stargazers_count ?? 0,
                forks: r.forks_count ?? 0,
                updatedAt: (r.pushed_at || "").slice(0, 10),
              })
            )
            .sort(
              (a, b) =>
                b.stars - a.stars || b.updatedAt.localeCompare(a.updatedAt)
            );
          if (repos.length === 0) return;
          setData({
            source: "live",
            fetchedAt: new Date().toISOString().slice(0, 10),
            username: user.login || "pranavkharad",
            profileUrl: user.html_url || "https://github.com/pranavkharad",
            name: user.name || "Pranav Kharad",
            bio: user.bio ?? null,
            publicRepos: user.public_repos ?? repos.length,
            followers: user.followers ?? 0,
            following: user.following ?? 0,
            repos,
          });
        })
        .catch(() => {
          // Keep build-time / fallback data gracefully
        });
      return () => {
        active = false;
      };
    }

    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: GitHubProfileData | null) => {
        if (active && payload && payload.repos?.length) {
          setData(payload);
        }
      })
      .catch(() => {
        // Keep server-provided data gracefully
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="border-b border-[#424245]/40 bg-black"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A1A1A6]">
                Open Source
              </p>
              <h2
                id="github-heading"
                className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F5F7]"
              >
                Live from GitHub
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1A6]">
                Public repositories fetched server-side from{" "}
                <span className="font-mono text-[#F5F5F7]">
                  @{data.username}
                </span>{" "}
                with cached fallback if the GitHub API rate-limits.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#424245]/80 bg-[#1D1D1F]/70 px-3.5 py-1.5 font-mono text-[11px] text-[#A1A1A6]">
                {data.publicRepos} Public Repos ·{" "}
                {data.source === "live" ? "Live API" : "Cached Snapshot"}
              </span>
              <a
                href={data.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-black transition-opacity hover:opacity-88"
              >
                <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.repos.map((repo, idx) => (
            <Reveal key={repo.id} delay={Math.min(idx * 0.04, 0.2)}>
              <a
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="titanium-card group flex h-full flex-col justify-between rounded-2xl p-5 transition-colors hover:border-[#A1A1A6]/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="break-words text-sm font-medium text-[#F5F5F7] group-hover:underline">
                      {repo.name}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#A1A1A6] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F5F5F7]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1A6]">
                    {repo.description || "Repository documentation available on GitHub."}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#424245]/50 pt-3 font-mono text-[11px] text-[#A1A1A6]">
                  <span>{repo.language || "Multi-language"}</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      {repo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" aria-hidden="true" />
                      {repo.forks}
                    </span>
                    <span>{repo.updatedAt}</span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
