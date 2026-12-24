"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function subscribePointerPrefs(callback: () => void) {
  const fine = window.matchMedia("(pointer: fine)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  fine.addEventListener("change", callback);
  reduced.addEventListener("change", callback);
  return () => {
    fine.removeEventListener("change", callback);
    reduced.removeEventListener("change", callback);
  };
}

function getPointerSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribePointerPrefs,
    getPointerSnapshot,
    () => false
  );
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const labelled = target?.closest?.("[data-cursor-label]") as HTMLElement | null;
      if (labelled) {
        setLabel(labelled.getAttribute("data-cursor-label"));
        setInteractive(true);
        return;
      }
      setLabel(null);
      const isClickable = Boolean(
        target?.closest?.("a, button, [role='button'], input, textarea, select")
      );
      setInteractive(isClickable);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      data-custom-cursor
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      <motion.div
        style={{ x: rawX, y: rawY, opacity: visible ? 1 : 0 }}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5F5F7] transition-transform duration-150"
        animate={{ scale: interactive ? 0.4 : 1 }}
      >
        <div className="h-1.5 w-1.5" />
      </motion.div>

      <motion.div
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
        animate={{
          width: label ? 76 : interactive ? 44 : 28,
          height: label ? 32 : interactive ? 44 : 28,
          borderColor: interactive
            ? "rgba(245, 245, 247, 0.72)"
            : "rgba(161, 161, 166, 0.42)",
          backgroundColor: label
            ? "rgba(29, 29, 31, 0.88)"
            : interactive
            ? "rgba(245, 245, 247, 0.06)"
            : "rgba(0, 0, 0, 0)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {label && (
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5F5F7]">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
