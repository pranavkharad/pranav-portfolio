import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#424245]/40 bg-black"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A1A1A6]">
              About
            </p>
            <h2
              id="about-heading"
              className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F5F7]"
            >
              Engineering clarity behind intelligent systems.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#A1A1A6]">
              {PROFILE.about.summary}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[#424245]/50 pt-6 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#A1A1A6]">
                  Institution
                </dt>
                <dd className="mt-1 font-medium text-[#F5F5F7]">
                  MIT ADT University
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#A1A1A6]">
                  Program
                </dt>
                <dd className="mt-1 font-medium text-[#F5F5F7]">
                  B.Tech CSE · {PROFILE.education.stage}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#A1A1A6]">
                  Location
                </dt>
                <dd className="mt-1 font-medium text-[#F5F5F7]">
                  {PROFILE.location}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#A1A1A6]">
                  Focus
                </dt>
                <dd className="mt-1 font-medium text-[#F5F5F7]">
                  AI/ML &amp; Full-Stack
                </dd>
              </div>
            </dl>
          </Reveal>

          <div className="space-y-8 lg:col-span-7">
            <Reveal delay={0.08} className="space-y-5 text-[15px] leading-[1.75] text-[#A1A1A6]">
              {PROFILE.about.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <p className="border-l-2 border-[#424245] pl-4 text-[#F5F5F7]">
                {PROFILE.about.aspirations}
              </p>
            </Reveal>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {PROFILE.about.focusAreas.map((area, idx) => (
                <Reveal key={area.title} delay={0.1 + idx * 0.06}>
                  <div className="titanium-card h-full rounded-2xl p-5">
                    <span className="font-mono text-[10px] text-[#A1A1A6]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2.5 text-sm font-medium text-[#F5F5F7]">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1A6]">
                      {area.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
