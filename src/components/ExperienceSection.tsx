import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#424245]/40 bg-black"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A1A1A6]">
            Experience &amp; Education
          </p>
          <h2
            id="experience-heading"
            className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F5F7]"
          >
            Verified timeline. Zero exaggeration.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1A6]">
            Academic foundation and independent software engineering work —
            keeping employment slots transparent until verified internships are
            added.
          </p>
        </Reveal>

        <ol className="mt-14 space-y-6 border-l border-[#424245]/70 pl-6 sm:pl-10">
          {PROFILE.experienceTimeline.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <li
                className={`relative rounded-3xl border p-6 sm:p-8 ${
                  item.placeholder
                    ? "border-dashed border-[#424245] bg-[#0B0B0D]/60"
                    : "titanium-card"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-8 h-3 w-3 rounded-full border sm:-left-[47px] ${
                    item.placeholder
                      ? "border-[#A1A1A6] bg-black"
                      : "border-[#F5F5F7] bg-[#F5F5F7]"
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1A6]">
                  <span className="font-mono uppercase tracking-[0.16em]">
                    {item.category}
                  </span>
                  <span className="font-mono">{item.period}</span>
                </div>

                <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[#A1A1A6]">
                  {item.organization} · {item.location}
                </p>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#A1A1A6]/90">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#A1A1A6]">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A1A1A6]"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
