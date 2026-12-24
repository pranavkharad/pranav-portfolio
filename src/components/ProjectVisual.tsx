"use client";

import Image from "next/image";
import type { ProjectItem } from "@/data/projects";

export function ProjectVisual({
  project,
  aspect = "aspect-[16/10]",
  priority = false,
}: {
  project: ProjectItem;
  aspect?: string;
  priority?: boolean;
}) {
  if (project.screenshot) {
    return (
      <div
        className={`group relative w-full overflow-hidden rounded-2xl border border-[#424245]/70 bg-[#0A0A0C] ${aspect}`}
      >
        <div className="flex h-8 items-center justify-between border-b border-[#424245]/50 bg-[#141416] px-3.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#424245]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#424245]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#424245]" />
          </div>
          <span className="truncate font-mono text-[10px] text-[#A1A1A6]">
            {project.liveDemoUrl?.replace("https://", "") || project.slug}
          </span>
          <span className="text-[10px] uppercase tracking-[0.14em] text-[#A1A1A6]">
            Live UI
          </span>
        </div>
        <div className="relative h-[calc(100%-2rem)] w-full overflow-hidden">
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#424245]/70 bg-[#0C0C0E] p-5 sm:p-7 ${aspect}`}
    >
      {/* Subtle architectural grid & ambient sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f5f5f7 1px, transparent 1px), linear-gradient(to bottom, #f5f5f7 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-[#F5F5F7]/[0.06] blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#A1A1A6]">
        <span>{project.accentLabel}</span>
        <span className="rounded-full border border-[#424245]/70 bg-black/60 px-2.5 py-0.5 text-[10px] tracking-[0.1em]">
          {project.status}
        </span>
      </div>

      <div className="relative my-auto py-4">
        {project.visualTheme === "ats" && (
          <div className="grid gap-3 sm:grid-cols-12">
            <div className="rounded-xl border border-[#424245]/70 bg-[#141416]/90 p-4 sm:col-span-5">
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#A1A1A6]">
                ATS Breakdown
              </p>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-mono text-2xl font-medium text-[#F5F5F7]">
                  100
                </span>
                <span className="text-xs text-[#A1A1A6]">pt model</span>
              </div>
              <div className="mt-3 space-y-2 text-[10px] text-[#A1A1A6]">
                {[
                  ["Keywords & Skills", "25 pts"],
                  ["Content Quality", "25 pts"],
                  ["Formatting", "20 pts"],
                  ["Skill Validation", "15 pts"],
                  ["ATS Compat.", "15 pts"],
                ].map(([label, val]) => (
                  <div key={label} className="flex items-center justify-between border-b border-[#424245]/40 pb-1">
                    <span>{label}</span>
                    <span className="font-mono text-[#F5F5F7]">{val}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-between gap-3 sm:col-span-7">
              <div className="rounded-xl border border-[#424245]/70 bg-[#141416]/90 p-4">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#A1A1A6]">
                  JD Hybrid Match
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg border border-[#424245]/60 bg-black/60 p-2.5">
                    <span className="block font-mono text-lg text-[#F5F5F7]">60%</span>
                    <span className="text-[10px] text-[#A1A1A6]">Keyword Overlap</span>
                  </div>
                  <div className="rounded-lg border border-[#424245]/60 bg-black/60 p-2.5">
                    <span className="block font-mono text-lg text-[#F5F5F7]">40%</span>
                    <span className="text-[10px] text-[#A1A1A6]">MiniLM Semantic</span>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-[#424245]/70 bg-[#141416]/90 p-3.5 font-mono text-[10px] text-[#A1A1A6]">
                <span className="text-[#F5F5F7]">POST</span> /api/v1/analyze-resume
                <span className="mt-1 block text-[#A1A1A6]/80">
                  spaCy · SentenceTransformers · WeasyPrint PDF
                </span>
              </div>
            </div>
          </div>
        )}

        {project.visualTheme === "gym" && (
          <div className="grid gap-3 sm:grid-cols-12">
            <div className="relative flex flex-col items-center justify-center rounded-xl border border-[#424245]/70 bg-[#141416]/90 p-4 sm:col-span-6">
              <svg viewBox="0 0 180 140" className="h-32 w-full max-w-[180px]" aria-hidden="true">
                <line x1="90" y1="26" x2="90" y2="70" stroke="#F5F5F7" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="90" y1="36" x2="62" y2="54" stroke="#A1A1A6" strokeWidth="2" strokeLinecap="round" />
                <line x1="62" y1="54" x2="46" y2="38" stroke="#A1A1A6" strokeWidth="2" strokeLinecap="round" />
                <line x1="90" y1="36" x2="118" y2="54" stroke="#A1A1A6" strokeWidth="2" strokeLinecap="round" />
                <line x1="118" y1="54" x2="134" y2="38" stroke="#A1A1A6" strokeWidth="2" strokeLinecap="round" />
                <line x1="90" y1="70" x2="72" y2="100" stroke="#F5F5F7" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="72" y1="100" x2="64" y2="128" stroke="#A1A1A6" strokeWidth="2" strokeLinecap="round" />
                <line x1="90" y1="70" x2="108" y2="100" stroke="#F5F5F7" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="108" y1="100" x2="116" y2="128" stroke="#A1A1A6" strokeWidth="2" strokeLinecap="round" />
                <circle cx="90" cy="18" r="8" fill="#1D1D1F" stroke="#F5F5F7" strokeWidth="1.8" />
                {[[90,36],[62,54],[118,54],[90,70],[72,100],[108,100]].map(([cx,cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r="3.5" fill="#F5F5F7" />
                ))}
              </svg>
              <span className="mt-1 font-mono text-[10px] text-[#A1A1A6]">
                MediaPipe Pose Landmarker
              </span>
            </div>
            <div className="flex flex-col justify-between gap-2.5 sm:col-span-6">
              {["Squats · Knee & Back Angle", "Push-ups · Elbow & Alignment", "Biceps Curls · Stability", "Shoulder Press · Extension", "Lunges · Torso & Balance"].map((ex) => (
                <div
                  key={ex}
                  className="rounded-lg border border-[#424245]/60 bg-[#141416]/90 px-3 py-2 text-[10px] text-[#F5F5F7]"
                >
                  {ex}
                </div>
              ))}
            </div>
          </div>
        )}

        {project.visualTheme === "nst" && (
          <div className="grid grid-cols-3 items-center gap-3">
            {[
              { tag: "Content", note: "Input Photo" },
              { tag: "AdaIN", note: "α ∈ [0.0, 1.0]" },
              { tag: "Stylized", note: "VGG-19 Decoder" },
            ].map((node, idx) => (
              <div
                key={node.tag}
                className={`flex aspect-square flex-col items-center justify-center rounded-xl border p-3 text-center ${
                  idx === 1
                    ? "border-[#F5F5F7]/50 bg-[#1D1D1F]"
                    : "border-[#424245]/70 bg-[#141416]/90"
                }`}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F7]">
                  {node.tag}
                </span>
                <span className="mt-1.5 text-[10px] text-[#A1A1A6]">
                  {node.note}
                </span>
              </div>
            ))}
          </div>
        )}

        {project.visualTheme === "weather" && (
          <div className="space-y-2.5 font-mono text-[11px]">
            <div className="rounded-xl border border-[#424245]/70 bg-[#141416]/90 px-3.5 py-2.5 text-[#A1A1A6]">
              &gt; &ldquo;Should I carry an umbrella tomorrow in Pune?&rdquo;
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["1. Parse City", "2. Open-Meteo", "3. 60% Rule"].map((step) => (
                <div
                  key={step}
                  className="rounded-lg border border-[#424245]/60 bg-black/70 px-2.5 py-2 text-center text-[10px] text-[#F5F5F7]"
                >
                  {step}
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-[#424245]/70 bg-[#141416]/90 px-3.5 py-2.5 text-[10px] text-[#A1A1A6]">
              Retry guard: <span className="text-[#F5F5F7]">3 attempts</span> · Temp:{" "}
              <span className="text-[#F5F5F7]">0.0</span> · Model:{" "}
              <span className="text-[#F5F5F7]">gpt-oss-20b</span>
            </div>
          </div>
        )}

        {project.visualTheme === "mediflow" && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {["Triage Agent", "Operations Hub", "Resource Routing", "Emergency Sync", "SQLite State", "Plotly Views"].map((label) => (
              <div
                key={label}
                className="rounded-xl border border-[#424245]/70 bg-[#141416]/90 px-3 py-4 text-center text-[11px] font-medium text-[#F5F5F7]"
              >
                {label}
              </div>
            ))}
          </div>
        )}

        {project.visualTheme === "bike" && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {["Kafka", "Spark", "ClickHouse", "Grafana"].map((stage, i) => (
              <div key={stage} className="flex flex-1 items-center gap-2">
                <div className="w-full rounded-xl border border-[#424245]/70 bg-[#141416]/90 px-3 py-4 text-center">
                  <span className="block font-mono text-[10px] text-[#A1A1A6]">
                    0{i + 1}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-[#F5F5F7]">
                    {stage}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {(project.visualTheme === "srms" || project.visualTheme === "bank") && (
          <div className="rounded-xl border border-[#424245]/70 bg-[#141416]/90 p-4 font-mono text-[11px] leading-relaxed text-[#A1A1A6]">
            <p className="text-[#F5F5F7]">
              {project.visualTheme === "srms"
                ? "class AcademicManagementSystem {"
                : "class BankManagementSystem {"}
            </p>
            <p className="pl-4">
              {project.visualTheme === "srms"
                ? "registerStudent(); manageCourses();"
                : "createAccount(); processTransaction();"}
            </p>
            <p className="pl-4">
              {project.visualTheme === "srms"
                ? "trackExamsAndResults(); collectFeedback();"
                : "verifyBalance(); maintainAuditState();"}
            </p>
            <p className="text-[#F5F5F7]">{"}"}</p>
          </div>
        )}
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-[#424245]/50 pt-3 text-[11px] text-[#A1A1A6]">
        <span className="font-medium text-[#F5F5F7]">{project.name}</span>
        <span className="font-mono">{project.year}</span>
      </div>
    </div>
  );
}
