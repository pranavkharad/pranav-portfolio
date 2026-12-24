"use client";

import { useState } from "react";
import {
  Activity,
  AppWindow,
  BarChart3,
  Bot,
  Box,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  FileCode2,
  FileText,
  Flame,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Layout,
  PieChart,
  Rocket,
  ScanFace,
  Server,
  ShieldCheck,
  Sigma,
  Sparkles,
  Table2,
  Terminal,
  TrendingUp,
  UploadCloud,
  Video,
  Volume2,
  Workflow,
  Zap,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillItem } from "@/data/skills";
import { Reveal } from "@/components/Reveal";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  code: Code2,
  code2: FileCode2,
  database: Database,
  braces: Braces,
  layout: Layout,
  flame: Flame,
  cpu: Cpu,
  activity: Activity,
  eye: Eye,
  sparkles: Sparkles,
  layers: Layers,
  scan: ScanFace,
  zap: Zap,
  workflow: Workflow,
  bot: Bot,
  terminal: Terminal,
  volume: Volume2,
  server: Server,
  app: AppWindow,
  globe: Globe,
  video: Video,
  file: FileText,
  shield: ShieldCheck,
  cloud: Cloud,
  harddrive: HardDrive,
  barChart: BarChart3,
  box: Box,
  rocket: Rocket,
  upload: UploadCloud,
  git: GitBranch,
  pieChart: PieChart,
  table: Table2,
  sigma: Sigma,
  trending: TrendingUp,
  gauge: Gauge,
};

export function TechStackSection() {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>({
    name: SKILL_CATEGORIES[0].skills[0].name,
    usage: SKILL_CATEGORIES[0].skills[0].usage,
    iconKey: SKILL_CATEGORIES[0].skills[0].iconKey,
  });

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#424245]/40 bg-[#070708]"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A1A1A6]">
                Technical Stack
              </p>
              <h2
                id="skills-heading"
                className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F5F7]"
              >
                Tools chosen for real engineering.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1A6]">
                Hover, focus, or select any technology to see how it has been
                used in Pranav&apos;s verified projects. No arbitrary proficiency
                percentages.
              </p>
            </div>
          </div>

          {/* Interactive Context Readout */}
          <div
            role="status"
            aria-live="polite"
            className="titanium-card mt-8 flex flex-col gap-2 rounded-2xl px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <div className="flex items-center gap-3 shrink-0">
              {(() => {
                const ActiveIcon = ICON_MAP[selectedSkill.iconKey] || Code2;
                return (
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#424245] bg-black text-[#F5F5F7]">
                    <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                );
              })()}
              <span className="text-sm font-medium text-[#F5F5F7]">
                {selectedSkill.name}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#A1A1A6] sm:text-right sm:text-[13px]">
              {selectedSkill.usage}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={Math.min(idx * 0.04, 0.2)}
              className={
                idx === SKILL_CATEGORIES.length - 1
                  ? "md:col-span-2 lg:col-span-3"
                  : ""
              }
            >
              <div className="titanium-card h-full rounded-3xl p-6">
                <h3 className="text-base font-medium tracking-[-0.015em] text-[#F5F5F7]">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1A6]">
                  {category.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const Icon = ICON_MAP[skill.iconKey] || Code2;
                    const isSelected = selectedSkill.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onMouseEnter={() => setSelectedSkill(skill)}
                        onFocus={() => setSelectedSkill(skill)}
                        onClick={() => setSelectedSkill(skill)}
                        className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs transition-all duration-200 ${
                          isSelected
                            ? "border-[#F5F5F7]/70 bg-[#F5F5F7] text-black"
                            : "border-[#424245]/80 bg-black/50 text-[#A1A1A6] hover:border-[#A1A1A6] hover:text-[#F5F5F7]"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
