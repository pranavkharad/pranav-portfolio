"use client";

import { Printer } from "lucide-react";

export function PrintButton({ label = "Print Page" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-full border border-[#424245] bg-[#1D1D1F]/70 px-4 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#A1A1A6]"
    >
      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
