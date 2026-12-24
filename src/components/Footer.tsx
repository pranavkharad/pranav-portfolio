import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { PKLogo } from "@/components/PKLogo";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[#424245]/50 bg-black">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex">
              <PKLogo size={36} showWordmark />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1A6]">
              Building intelligent solutions through AI, Data and Code. Final-Year
              B.Tech Computer Science &amp; Engineering student based in{" "}
              {PROFILE.location}.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pranav Kharad on GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#424245] bg-[#1D1D1F]/60 text-[#A1A1A6] transition-colors hover:border-[#A1A1A6] hover:text-[#F5F5F7]"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                aria-label="Email Pranav Kharad"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#424245] bg-[#1D1D1F]/60 text-[#A1A1A6] transition-colors hover:border-[#A1A1A6] hover:text-[#F5F5F7]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              {PROFILE.contact.linkedin && (
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#424245] bg-[#1D1D1F]/60 px-3.5 py-2 text-xs text-[#A1A1A6] transition-colors hover:border-[#A1A1A6] hover:text-[#F5F5F7]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F7]">
                Explore
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1A6]" role="list">
                <li>
                  <Link href="/#home" className="transition-colors hover:text-[#F5F5F7]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="transition-colors hover:text-[#F5F5F7]">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/#projects" className="transition-colors hover:text-[#F5F5F7]">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/#skills" className="transition-colors hover:text-[#F5F5F7]">
                    Skills
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F7]">
                Profile
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1A6]" role="list">
                <li>
                  <Link href="/recruiter" className="transition-colors hover:text-[#F5F5F7]">
                    Recruiter Overview
                  </Link>
                </li>
                <li>
                  <Link href="/resume" className="transition-colors hover:text-[#F5F5F7]">
                    Resume Experience
                  </Link>
                </li>
                <li>
                  <Link href="/#experience" className="transition-colors hover:text-[#F5F5F7]">
                    Education &amp; Timeline
                  </Link>
                </li>
                <li>
                  <Link href="/#achievements" className="transition-colors hover:text-[#F5F5F7]">
                    Certifications
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F7]">
                Connect
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1A6]" role="list">
                <li>
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="break-all transition-colors hover:text-[#F5F5F7]"
                  >
                    {PROFILE.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#F5F5F7]"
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
                      className="transition-colors hover:text-[#F5F5F7]"
                    >
                      linkedin.com/in/pranav-kharad
                    </a>
                  </li>
                )}
                <li>
                  <Link href="/#contact" className="transition-colors hover:text-[#F5F5F7]">
                    Send a message
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#424245]/40 pt-8 text-xs text-[#A1A1A6] sm:flex-row sm:items-center">
          <p>© {year} Pranav Kharad. Engineered with precision in Pune, India.</p>
          <p className="font-mono tracking-wider text-[#A1A1A6]/80">
            PK · Crafted for clarity &amp; speed
          </p>
        </div>
      </div>
    </footer>
  );
}
