"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Download, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { PROFILE } from "@/data/portfolio";
import { Magnetic } from "@/components/Magnetic";
import { PKLogo } from "@/components/PKLogo";
import { withBasePath } from "@/lib/paths";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const anim = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: EASE },
        };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-ambient relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden border-b border-[#424245]/40 px-5 pb-16 pt-12 sm:px-8 sm:pt-16"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <motion.div
          style={prefersReduced ? undefined : { y: copyY }}
          className="lg:col-span-8"
        >
          <motion.div
            {...anim(0.05)}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            {PROFILE.availability.verified && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#424245]/90 bg-[#1D1D1F]/80 px-3.5 py-1.5 text-xs text-[#F5F5F7]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#F5F5F7] opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F5F5F7]" />
                </span>
                <span>{PROFILE.availability.label}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#424245]/60 px-3 py-1.5 text-xs text-[#A1A1A6]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
          </motion.div>

          <motion.p
            {...anim(0.1)}
            className="text-sm font-medium uppercase tracking-[0.2em] text-[#A1A1A6]"
          >
            {PROFILE.shortRole} · Python · Data Science · Software Engineering
          </motion.p>

          <motion.h1
            id="main-content"
            tabIndex={-1}
            {...anim(0.16)}
            className="mt-4 text-[clamp(2.65rem,6.4vw,5.4rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-[#F5F5F7] focus:outline-none"
          >
            {PROFILE.hero.heading}
          </motion.h1>

          <motion.p
            {...anim(0.24)}
            className="mt-5 max-w-2xl text-[clamp(1.25rem,2.4vw,1.9rem)] font-normal leading-[1.28] tracking-[-0.02em] text-[#A1A1A6]"
          >
            {PROFILE.hero.supportingHeadline}
          </motion.p>

          <motion.p
            {...anim(0.3)}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1A6]/90"
          >
            {PROFILE.hero.description}
          </motion.p>

          <motion.div
            {...anim(0.36)}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <Magnetic>
              <a
                href="#projects"
                data-cursor-label="View"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-88"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={withBasePath("/Pranav_Kharad_Resume.pdf")}
                download
                className="inline-flex items-center gap-2 rounded-full border border-[#424245] bg-[#1D1D1F]/70 px-6 py-3 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#A1A1A6] hover:bg-[#1D1D1F]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </Magnetic>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#424245]/80 bg-[#1D1D1F]/50 text-[#A1A1A6] transition-colors hover:border-[#A1A1A6] hover:text-[#F5F5F7]"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              {PROFILE.contact.linkedin ? (
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#424245]/80 bg-[#1D1D1F]/50 text-[#A1A1A6] transition-colors hover:border-[#A1A1A6] hover:text-[#F5F5F7]"
                >
                  <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/#contact"
                  title="LinkedIn URL placeholder — configure in src/data/portfolio.ts"
                  aria-label="LinkedIn profile link pending configuration"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-[#424245] bg-[#1D1D1F]/30 text-[#A1A1A6]/70 transition-colors hover:border-[#A1A1A6] hover:text-[#F5F5F7]"
                >
                  <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Sculptural monochrome portrait frame (never uses stock photo or GitHub identicon) */}
        <motion.div
          style={prefersReduced ? undefined : { y: frameY }}
          className="flex justify-center lg:col-span-4 lg:justify-end"
        >
          <motion.div {...anim(0.28)} className="w-full max-w-[330px]">
          <div className="titanium-card relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F5F5F7]/[0.05] via-transparent to-black/70"
            />
            <div className="relative flex h-full flex-col items-center justify-between border border-dashed border-[#424245]/70 rounded-[1.4rem] p-6 text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1A6]">
                Portrait Frame
              </span>

              <div className="flex flex-col items-center gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-[#424245] bg-black/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <PKLogo size={54} />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F5F5F7]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A1A1A6]">
                    {PROFILE.education.stage} · B.Tech CSE
                  </p>
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-[#A1A1A6]/80">
                Drop your professional headshot into{" "}
                <code className="font-mono text-[#F5F5F7]/90">
                  public/images/portrait.jpg
                </code>{" "}
                to replace this minimal PK placeholder.
              </p>
            </div>
          </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        {...anim(0.5)}
        className="mx-auto mt-14 flex w-full max-w-7xl items-center justify-between text-xs text-[#A1A1A6]"
      >
        <a
          href="#featured"
          className="inline-flex items-center gap-2 transition-colors hover:text-[#F5F5F7]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#424245]">
            <ArrowDown className="h-3.5 w-3.5 motion-safe:animate-bounce" aria-hidden="true" />
          </span>
          <span className="uppercase tracking-[0.18em] text-[11px]">
            Scroll to explore
          </span>
        </a>
        <div className="hidden items-center gap-6 font-mono text-[11px] text-[#A1A1A6]/80 sm:flex">
          <span>MIT ADT University</span>
          <span>Press ⌘K for commands</span>
        </div>
      </motion.div>
    </section>
  );
}
