"use client";

import { useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { PROFILE } from "@/data/portfolio";
import { IS_STATIC_EXPORT } from "@/lib/paths";
import { Reveal } from "@/components/Reveal";

interface ContactResponse {
  ok: boolean;
  configured?: boolean;
  message?: string;
  error?: string;
  mailtoUrl?: string;
  fieldErrors?: Record<string, string>;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    if (IS_STATIC_EXPORT) {
      const fieldErrors: Record<string, string> = {};
      if (name.trim().length < 2) fieldErrors.name = "Please enter your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        fieldErrors.email = "Please enter a valid email address.";
      }
      if (subject.trim().length < 3) {
        fieldErrors.subject = "Please add a short subject.";
      }
      if (message.trim().length < 10) {
        fieldErrors.message = "Please write at least 10 characters.";
      }
      if (Object.keys(fieldErrors).length > 0) {
        setResult({
          ok: false,
          error: "Please fix the highlighted fields.",
          fieldErrors,
        });
        setSubmitting(false);
        return;
      }
      const mailtoUrl =
        `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(subject.trim())}` +
        `&body=${encodeURIComponent(`From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`)}`;
      setResult({
        ok: false,
        configured: false,
        error:
          "This portfolio is hosted statically on GitHub Pages, so no server email relay is attached. No message was sent automatically — click below to send your pre-filled message directly via your email app.",
        mailtoUrl,
      });
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = (await res.json()) as ContactResponse;
      setResult(data);
      if (data.ok) {
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      const mailtoUrl =
        `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(subject.trim())}` +
        `&body=${encodeURIComponent(`From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`)}`;
      setResult({
        ok: false,
        error:
          "Network error while submitting the form. Please use the direct email link below.",
        mailtoUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const fieldErrors = result?.fieldErrors || {};

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-black"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A1A1A6]">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F5F7]"
            >
              Let&apos;s build something meaningful.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1A6]">
              Open to internships, full-time software and AI/ML opportunities,
              collaborations, and technical conversations.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#424245]/50 pt-6 text-sm">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#424245]/70 bg-[#1D1D1F]/50 px-4 py-3">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex min-w-0 items-center gap-3 text-[#F5F5F7] hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#A1A1A6]" aria-hidden="true" />
                  <span className="truncate">{PROFILE.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#424245] text-[#A1A1A6] transition-colors hover:text-[#F5F5F7]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#F5F5F7]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-[#424245]/70 bg-[#1D1D1F]/50 px-4 py-3 text-[#F5F5F7] transition-colors hover:border-[#A1A1A6]"
              >
                <GitHubIcon className="h-4 w-4 shrink-0 text-[#A1A1A6]" aria-hidden="true" />
                <span>github.com/pranavkharad</span>
              </a>

              {PROFILE.contact.linkedin ? (
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[#424245]/70 bg-[#1D1D1F]/50 px-4 py-3 text-[#F5F5F7] transition-colors hover:border-[#A1A1A6]"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-[#A1A1A6]" aria-hidden="true" />
                  <span>linkedin.com/in/pranav-kharad</span>
                </a>
              ) : (
                <div className="flex items-center gap-3 rounded-2xl border border-dashed border-[#424245]/70 bg-[#1D1D1F]/20 px-4 py-3 text-[#A1A1A6]">
                  <LinkedInIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs">
                    LinkedIn placeholder — configure in src/data/portfolio.ts
                  </span>
                </div>
              )}

              <div className="flex items-center gap-3 px-1 text-xs text-[#A1A1A6]">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="titanium-card space-y-5 rounded-[2rem] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#F5F5F7]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="mt-2 w-full rounded-xl border border-[#424245] bg-black/70 px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#A1A1A6]/50 focus:border-[#F5F5F7] focus:outline-none"
                    placeholder="Your name"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-[#F5F5F7]">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#F5F5F7]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="mt-2 w-full rounded-xl border border-[#424245] bg-black/70 px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#A1A1A6]/50 focus:border-[#F5F5F7] focus:outline-none"
                    placeholder="you@company.com"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-[#F5F5F7]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#F5F5F7]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className="mt-2 w-full rounded-xl border border-[#424245] bg-black/70 px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#A1A1A6]/50 focus:border-[#F5F5F7] focus:outline-none"
                  placeholder="Internship opportunity / Project collaboration"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-[#F5F5F7]">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#F5F5F7]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="mt-2 w-full resize-y rounded-xl border border-[#424245] bg-black/70 px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#A1A1A6]/50 focus:border-[#F5F5F7] focus:outline-none"
                  placeholder="Share role details, project scope, or how I can help..."
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-[#F5F5F7]">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {result && (
                <div
                  role="status"
                  className="rounded-2xl border border-[#424245] bg-black/80 p-4 text-xs leading-relaxed text-[#F5F5F7]"
                >
                  <div className="flex items-start gap-2.5">
                    {result.ok ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <div className="space-y-2">
                      <p>{result.ok ? result.message : result.error}</p>
                      {result.mailtoUrl && (
                        <a
                          href={result.mailtoUrl}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-medium text-black"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open pre-filled email in Mail app</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-88 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
                <p className="text-[11px] text-[#A1A1A6]">
                  Honest delivery: never shows fake success without a configured relay.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
