"use client";

import { RefreshCw, ShieldCheck } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  message?: string;
  digest?: string;
  reset: () => void;
}

export default function ErrorState({
  title = "The dashboard could not be loaded",
  message,
  digest,
  reset,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-xs border border-red-500/30 bg-red-500/[0.06] p-6 text-center sm:p-8"
    >
      <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xs border border-red-500/30 bg-red-500/10 text-red-300">
        <ShieldCheck className="h-4 w-4" aria-hidden />
      </span>
      <h2 className="mt-3 text-sm font-medium text-white">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-[11px] leading-relaxed text-[#A1A1AA]">
        {message?.trim() ||
          "A server error interrupted this view. Nothing was cached and no partial figures were shown."}
      </p>
      {digest && (
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#52525B]">
          Reference {digest}
        </p>
      )}
      <button
        type="button"
        onClick={reset}
        className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xs border border-[#D4AF37]/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/10 hover:text-[#F3E5AB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
      >
        <RefreshCw className="h-3 w-3" aria-hidden />
        Try again
      </button>
    </div>
  );
}
