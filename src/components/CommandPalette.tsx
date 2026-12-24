"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Mail,
  MessageSquare,
  Search,
  User,
  X,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { PROFILE } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";
import { withBasePath } from "@/lib/paths";

interface CommandItem {
  id: string;
  group: "Navigation" | "Actions" | "Projects";
  label: string;
  description: string;
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
  onSelect: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onOpenChat,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  onOpenChat: () => void;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const closeAnd = (fn: () => void) => () => {
      onOpenChange(false);
      fn();
    };

    const base: CommandItem[] = [
      {
        id: "nav-projects",
        group: "Navigation",
        label: "Navigate to Projects",
        description: "Jump to the featured product showcase and project catalog",
        keywords: "work apps demos case studies",
        icon: FolderGit2,
        onSelect: closeAnd(() => router.push("/#projects")),
      },
      {
        id: "nav-about",
        group: "Navigation",
        label: "Navigate to About",
        description: "Read Pranav's background, engineering focus, and goals",
        keywords: "bio profile education background",
        icon: User,
        onSelect: closeAnd(() => router.push("/#about")),
      },
      {
        id: "nav-skills",
        group: "Navigation",
        label: "Open Skills",
        description: "Explore the interactive monochrome technology stack",
        keywords: "tech stack languages frameworks databases tools",
        icon: Code2,
        onSelect: closeAnd(() => router.push("/#skills")),
      },
      {
        id: "nav-recruiter",
        group: "Navigation",
        label: "Recruiter Overview",
        description: "30-second executive profile for hiring managers",
        keywords: "hiring profile summary overview",
        icon: Briefcase,
        onSelect: closeAnd(() => router.push("/recruiter")),
      },
      {
        id: "nav-achievements",
        group: "Navigation",
        label: "View Certifications & Achievements",
        description: "WePitch 1.0 First Runner-Up & UC Davis Tableau cert",
        keywords: "awards certifications coursera wepitch",
        icon: Award,
        onSelect: closeAnd(() => router.push("/#achievements")),
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Contact Pranav",
        description: `Send a message or email ${PROFILE.contact.email}`,
        keywords: "email reach hire message",
        icon: Mail,
        onSelect: closeAnd(() => router.push("/#contact")),
      },
      {
        id: "action-resume-view",
        group: "Actions",
        label: "View Resume Online",
        description: "Open print-friendly web resume (/resume)",
        keywords: "cv pdf print",
        icon: FileText,
        onSelect: closeAnd(() => router.push("/resume")),
      },
      {
        id: "action-resume-download",
        group: "Actions",
        label: "Download Resume",
        description: "Download Pranav_Kharad_Resume.pdf",
        keywords: "cv pdf download",
        icon: Download,
        onSelect: closeAnd(() => {
          const link = document.createElement("a");
          link.href = withBasePath("/Pranav_Kharad_Resume.pdf");
          link.download = "Pranav_Kharad_Resume.pdf";
          document.body.appendChild(link);
          link.click();
          link.remove();
        }),
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub",
        description: "github.com/pranavkharad",
        keywords: "code repos source",
        icon: GitHubIcon,
        onSelect: closeAnd(() =>
          window.open(PROFILE.contact.github, "_blank", "noopener,noreferrer")
        ),
      },
      {
        id: "action-linkedin",
        group: "Actions",
        label: "Open LinkedIn",
        description: PROFILE.contact.linkedin
          ? PROFILE.contact.linkedin
          : "LinkedIn URL not configured yet — opens setup note",
        keywords: "linkedin profile social",
        icon: LinkedInIcon,
        onSelect: () => {
          if (PROFILE.contact.linkedin) {
            onOpenChange(false);
            window.open(
              PROFILE.contact.linkedin,
              "_blank",
              "noopener,noreferrer"
            );
          } else {
            setNotice(
              "LinkedIn URL is a placeholder. Add PROFILE.contact.linkedin in src/data/portfolio.ts."
            );
          }
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: "Copy Email Address",
        description: PROFILE.contact.email,
        keywords: "clipboard mail contact",
        icon: Copy,
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.contact.email);
            setNotice(`Copied ${PROFILE.contact.email} to clipboard.`);
          } catch {
            setNotice(`Email: ${PROFILE.contact.email}`);
          }
        },
      },
      {
        id: "action-chat",
        group: "Actions",
        label: "Ask Pranav (AI Assistant)",
        description: "Ask verified questions about projects, skills, and credentials",
        keywords: "ai chatbot assistant questions",
        icon: MessageSquare,
        onSelect: closeAnd(() => onOpenChat()),
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Projects",
      label: p.name,
      description: `${p.category} · ${p.status}`,
      keywords: p.techStack.join(" "),
      icon: ArrowRight,
      onSelect: closeAnd(() => router.push(`/projects/${p.slug}`)),
    }));

    return [...base, ...projectItems];
  }, [onOpenChange, onOpenChat, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Sync native <dialog> open/close state cleanly with showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Handle native close events (Esc, back gesture) + closedby="any" fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setQuery("");
      setNotice(null);
      setActiveIndex(0);
      onOpenChange(false);
    };
    dialog.addEventListener("close", handleClose);

    // Progressive fallback for browsers lacking HTMLDialogElement.prototype.closedBy
    let cleanupPointer = () => {};
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupPointer = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupPointer();
    };
  }, [onOpenChange]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect();
    }
  };

  const groups: Array<CommandItem["group"]> = [
    "Navigation",
    "Actions",
    "Projects",
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="command-palette-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="no-print m-auto mt-[12vh] w-[min(92vw,640px)] overflow-hidden rounded-2xl border border-[#424245] bg-[#111113] p-0 text-[#F5F5F7] shadow-[0_32px_90px_-12px_rgba(0,0,0,0.9)]"
    >
      <div className="flex items-center gap-3 border-b border-[#424245]/70 px-4 py-3.5">
        <Search className="h-4 w-4 shrink-0 text-[#A1A1A6]" aria-hidden="true" />
        <h1 id="command-palette-title" className="sr-only">
          Command Palette
        </h1>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder="Search commands, sections, or projects..."
          aria-label="Search commands"
          className="w-full bg-transparent text-sm text-[#F5F5F7] placeholder:text-[#A1A1A6]/70 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          aria-label="Close command palette"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#424245]/70 text-[#A1A1A6] transition-colors hover:text-[#F5F5F7]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {notice && (
        <div
          role="status"
          className="border-b border-[#424245]/60 bg-[#1D1D1F] px-4 py-2.5 text-xs text-[#F5F5F7]"
        >
          {notice}
        </div>
      )}

      <div className="max-h-[56vh] overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-[#A1A1A6]">
            No matching commands for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          groups.map((group) => {
            const items = filtered.filter((item) => item.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#A1A1A6]/80">
                  {group}
                </div>
                <ul className="space-y-0.5" role="list">
                  {items.map((item) => {
                    const globalIdx = filtered.indexOf(item);
                    const isSelected = globalIdx === activeIndex;
                    const Icon = item.icon;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(globalIdx)}
                          onClick={item.onSelect}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            isSelected
                              ? "bg-[#1D1D1F] text-[#F5F5F7]"
                              : "text-[#A1A1A6] hover:bg-[#1D1D1F]/70 hover:text-[#F5F5F7]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                                isSelected
                                  ? "border-[#A1A1A6]/50 bg-black text-[#F5F5F7]"
                                  : "border-[#424245]/60 bg-black/50 text-[#A1A1A6]"
                              }`}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-medium text-[#F5F5F7]">
                                {item.label}
                              </span>
                              <span className="block truncate text-xs text-[#A1A1A6]">
                                {item.description}
                              </span>
                            </span>
                          </span>
                          <ExternalLink
                            className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                              isSelected ? "opacity-80" : "opacity-0"
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#424245]/60 bg-black/60 px-4 py-2 text-[11px] text-[#A1A1A6]">
        <div className="flex items-center gap-3">
          <span>↑↓ Navigate</span>
          <span>↵ Select</span>
          <span>Esc Close</span>
        </div>
        <span className="font-mono">PK · Palette</span>
      </div>
    </dialog>
  );
}
