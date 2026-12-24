"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, Send, Sparkles, X } from "lucide-react";
import { SUGGESTED_QUESTIONS, answerFromKnowledgeBase } from "@/lib/knowledge";
import { IS_STATIC_EXPORT } from "@/lib/paths";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

function renderFormattedText(text: string) {
  // Safe React rendering for **bold** segments without dangerouslySetInnerHTML
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className={i > 0 ? "mt-1.5" : ""}>
        {parts.map((part, j) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={j} className="font-medium text-[#F5F5F7]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={j}>{part}</span>;
        })}
      </p>
    );
  });
}

export function AskPranavChat({
  open,
  onOpenChange,
  pendingPrompt,
  onClearPendingPrompt,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  pendingPrompt: string | null;
  onClearPendingPrompt: () => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm **Ask Pranav**, an assistant grounded strictly in Pranav Kharad's verified portfolio data. Ask about his deployed AI projects, tech stack, education, certifications, or how to contact him.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"knowledge-base" | "live-llm">(
    "knowledge-base"
  );
  const scrollRef = useRef<HTMLDivElement>(null);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        content: trimmed,
      };
      const nextMessages = [...messages, userMsg];
      setMessages(nextMessages);
      setInput("");
      setLoading(true);

      if (IS_STATIC_EXPORT) {
        const reply = answerFromKnowledgeBase(trimmed);
        window.setTimeout(() => {
          setMode("knowledge-base");
          setMessages((prev) => [
            ...prev,
            { id: `a-${Date.now()}`, role: "assistant", content: reply },
          ]);
          setLoading(false);
        }, 220);
        return;
      }

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            history: nextMessages.slice(-6).map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });
        if (!res.ok) {
          throw new Error("API unavailable");
        }
        const data = (await res.json()) as {
          reply?: string;
          mode?: "knowledge-base" | "live-llm";
          error?: string;
        };
        if (data.mode) setMode(data.mode);
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content:
              data.reply ||
              data.error ||
              answerFromKnowledgeBase(trimmed),
          },
        ]);
      } catch {
        setMode("knowledge-base");
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: answerFromKnowledgeBase(trimmed),
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [loading, messages]
  );

  // Handle incoming pendingPrompt cleanly without synchronous setState in effect
  useEffect(() => {
    if (!open || !pendingPrompt) return;
    const prompt = pendingPrompt;
    const id = window.setTimeout(() => {
      onClearPendingPrompt();
      void sendMessage(prompt);
    }, 0);
    return () => window.clearTimeout(id);
  }, [open, pendingPrompt, sendMessage, onClearPendingPrompt]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  return (
    <div className="no-print fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            aria-label="Ask Pranav AI Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[min(560px,74vh)] w-[min(92vw,390px)] flex-col overflow-hidden rounded-3xl border border-[#424245] bg-[#0B0B0D]/95 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.92)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-[#424245]/70 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#424245] bg-[#1D1D1F] text-[#F5F5F7]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-medium text-[#F5F5F7]">
                    Ask Pranav
                  </h2>
                  <p className="text-[11px] text-[#A1A1A6]">
                    {mode === "live-llm"
                      ? "Live LLM · Verified Context"
                      : "Verified Knowledge Base Mode"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close Ask Pranav chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#424245]/70 text-[#A1A1A6] transition-colors hover:text-[#F5F5F7]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#F5F5F7] text-black"
                        : "border border-[#424245]/60 bg-[#1D1D1F] text-[#D1D1D6]"
                    }`}
                  >
                    {msg.role === "assistant"
                      ? renderFormattedText(msg.content)
                      : msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div
                    role="status"
                    aria-label="Assistant is typing"
                    className="inline-flex items-center gap-1.5 rounded-2xl border border-[#424245]/60 bg-[#1D1D1F] px-3.5 py-3"
                  >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#A1A1A6]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#A1A1A6] [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#A1A1A6] [animation-delay:300ms]" />
                  </div>
                </div>
              )}

              {messages.length === 1 && !loading && (
                <div className="pt-2">
                  <p className="mb-2 text-[11px] uppercase tracking-[0.14em] text-[#A1A1A6]/80">
                    Suggested questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="rounded-full border border-[#424245]/80 bg-black/50 px-3 py-1.5 text-left text-[12px] text-[#A1A1A6] transition-colors hover:border-[#A1A1A6]/60 hover:text-[#F5F5F7]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="border-t border-[#424245]/70 bg-black/70 p-3"
            >
              <div className="flex items-center gap-2 rounded-full border border-[#424245]/80 bg-[#1D1D1F]/80 py-1.5 pl-4 pr-1.5 focus-within:border-[#A1A1A6]">
                <label htmlFor="ask-pranav-input" className="sr-only">
                  Ask a question about Pranav Kharad
                </label>
                <input
                  id="ask-pranav-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, skills, contact..."
                  maxLength={600}
                  className="w-full bg-transparent text-[13px] text-[#F5F5F7] placeholder:text-[#A1A1A6]/70 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send question"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F5F7] text-black transition-opacity disabled:opacity-35"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-expanded={open}
        aria-label={open ? "Close Ask Pranav chat" : "Open Ask Pranav chat"}
        className="inline-flex items-center gap-2.5 rounded-full border border-[#424245] bg-[#1D1D1F]/95 px-4 py-3 text-sm font-medium text-[#F5F5F7] shadow-[0_14px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-colors hover:border-[#A1A1A6]/70"
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
        )}
        <span>Ask Pranav</span>
      </button>
    </div>
  );
}
