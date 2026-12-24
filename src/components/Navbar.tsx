"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, Search, X } from "lucide-react";
import { PKLogo } from "@/components/PKLogo";
import { withBasePath } from "@/lib/paths";
import { useShell } from "@/components/GlobalShell";

const SECTION_LINKS = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Achievements", href: "/#achievements", id: "achievements" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { openCommandPalette } = useShell();

  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const ids = SECTION_LINKS.map((l) => l.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <header
      className={`no-print sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#424245]/60 bg-black/82 backdrop-blur-xl"
          : "border-b border-transparent bg-black/45 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          aria-label="Pranav Kharad — Home"
          className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <PKLogo size={30} showWordmark />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {SECTION_LINKS.map((item) => {
            const isActive = isHome && activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                  isActive
                    ? "text-[#F5F5F7]"
                    : "text-[#A1A1A6] hover:text-[#F5F5F7]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#424245]/70 bg-[#1D1D1F]"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/recruiter"
            className={`relative ml-1 rounded-full px-3 py-1.5 text-[13px] transition-colors ${
              pathname === "/recruiter"
                ? "border border-[#424245] bg-[#1D1D1F] text-[#F5F5F7]"
                : "text-[#A1A1A6] hover:text-[#F5F5F7]"
            }`}
          >
            Recruiter
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="hidden items-center gap-2 rounded-full border border-[#424245]/80 bg-[#1D1D1F]/70 px-3 py-1.5 text-xs text-[#A1A1A6] transition-colors hover:border-[#A1A1A6]/60 hover:text-[#F5F5F7] sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="rounded border border-[#424245] bg-black px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1A6]">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/resume"
            className="hidden items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[13px] font-medium text-black transition-opacity hover:opacity-88 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#424245]/80 bg-[#1D1D1F]/70 text-[#F5F5F7] sm:hidden"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#424245]/80 bg-[#1D1D1F]/70 text-[#F5F5F7] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#424245]/60 bg-black/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {SECTION_LINKS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm text-[#A1A1A6] transition-colors hover:bg-[#1D1D1F] hover:text-[#F5F5F7]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/recruiter"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm text-[#F5F5F7] transition-colors hover:bg-[#1D1D1F]"
              >
                Recruiter Overview
              </Link>
              <div className="mt-2 flex gap-2 border-t border-[#424245]/60 pt-3">
                <Link
                  href="/resume"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F5F5F7] px-4 py-2.5 text-sm font-medium text-black"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Resume</span>
                </Link>
                <a
                  href={withBasePath("/Pranav_Kharad_Resume.pdf")}
                  download
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-[#424245] px-4 py-2.5 text-sm text-[#F5F5F7]"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScaleX }}
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] origin-left bg-gradient-to-r from-[#424245] via-[#A1A1A6] to-[#F5F5F7]"
        />
      )}
    </header>
  );
}
