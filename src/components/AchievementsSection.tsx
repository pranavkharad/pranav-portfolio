import { Award, BadgeCheck, ExternalLink, PlusCircle } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b border-[#424245]/40 bg-[#070708]"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A1A1A6]">
            Certifications &amp; Achievements
          </p>
          <h2
            id="achievements-heading"
            className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F5F7]"
          >
            Credentials that hold up to verification.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROFILE.achievements.map((item, idx) => {
            const Icon = item.type === "Certification" ? BadgeCheck : Award;
            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="titanium-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#424245] bg-black text-[#F5F5F7]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1A6]">
                        {item.type}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold leading-snug text-[#F5F5F7]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#A1A1A6]">{item.issuer}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#A1A1A6]/80">
                      {item.date}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#A1A1A6]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#424245]/50 pt-4">
                    {item.verifyUrl ? (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-[#A1A1A6]">
                          ID: {item.credentialId}
                        </span>
                        <a
                          href={item.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F5F7] transition-opacity hover:opacity-80"
                        >
                          <span>Verify</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ) : (
                      <p className="text-[11px] text-[#A1A1A6]/80">{item.note}</p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={0.14}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-dashed border-[#424245] bg-[#0B0B0D]/50 p-6 sm:p-7">
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#424245] bg-black text-[#A1A1A6]">
                  <PlusCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-medium text-[#F5F5F7]">
                  Additional Certifications
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1A6]">
                  Unverified certificates and hackathon results are intentionally
                  omitted. Add verified credentials in{" "}
                  <code className="font-mono text-xs text-[#F5F5F7]">
                    src/data/portfolio.ts
                  </code>{" "}
                  as they are issued.
                </p>
              </div>
              <p className="mt-6 border-t border-[#424245]/40 pt-4 font-mono text-[11px] text-[#A1A1A6]/75">
                Verification-first policy
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
