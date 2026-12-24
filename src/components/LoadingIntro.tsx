"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PKLogo } from "@/components/PKLogo";

export function LoadingIntro() {
  const prefersReduced = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    let hideTimer: number | undefined;
    const startTimer = window.setTimeout(() => {
      try {
        if (sessionStorage.getItem("pk-intro-seen")) return;
        setShow(true);
        hideTimer = window.setTimeout(() => {
          sessionStorage.setItem("pk-intro-seen", "1");
          setShow(false);
        }, 780);
      } catch {
        // sessionStorage unavailable
      }
    }, 0);
    return () => {
      window.clearTimeout(startTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pk-loading-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          className="no-print fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <PKLogo size={54} />
            <div className="h-[1px] w-28 overflow-hidden bg-[#1D1D1F]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#F5F5F7]"
              />
            </div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#A1A1A6]">
              Pranav Kharad
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
