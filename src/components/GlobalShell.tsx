"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { AskPranavChat } from "@/components/AskPranavChat";
import { CustomCursor } from "@/components/CustomCursor";
import { LoadingIntro } from "@/components/LoadingIntro";

interface ShellContextValue {
  openCommandPalette: () => void;
  openChat: (initialPrompt?: string) => void;
}

const ShellContext = createContext<ShellContextValue>({
  openCommandPalette: () => {},
  openChat: () => {},
});

export function useShell() {
  return useContext(ShellContext);
}

export function GlobalShell({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  const openCommandPalette = useCallback(() => setPaletteOpen(true), []);
  const openChat = useCallback((initialPrompt?: string) => {
    if (initialPrompt) setPendingPrompt(initialPrompt);
    setChatOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ShellContext.Provider value={{ openCommandPalette, openChat }}>
        <LoadingIntro />
        <CustomCursor />
        <Navbar />
        <div className="flex min-h-screen flex-col">
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
        <CommandPalette
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
          onOpenChat={() => openChat()}
        />
        <AskPranavChat
          open={chatOpen}
          onOpenChange={setChatOpen}
          pendingPrompt={pendingPrompt}
          onClearPendingPrompt={() => setPendingPrompt(null)}
        />
      </ShellContext.Provider>
    </MotionConfig>
  );
}
