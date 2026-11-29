"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { LOGIN_PATH } from "@/lib/admin/config";
import { cn } from "@/lib/utils";

interface LogoutButtonProps {
  className?: string;
  showLabel?: boolean;
}

/**
 * Signs out by clearing the HttpOnly session cookie through the same-origin
 * route handler, then returns to the login screen.
 */
export default function LogoutButton({ className, showLabel = true }: LogoutButtonProps) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleSignOut() {
    if (pending) return;
    setPending(true);

    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
      });
    } catch {
      // Even if the request fails, leave the dashboard: proxy re-checks access.
    }

    router.replace(LOGIN_PATH);
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={pending}
      aria-label={showLabel ? undefined : "Sign out"}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 rounded-xs border border-[#27272A] bg-transparent px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A1A1AA] transition-colors hover:border-[#D4AF37]/45 hover:text-[#F3E5AB] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]",
        className
      )}
    >
      <LogOut className="h-3.5 w-3.5" aria-hidden />
      {showLabel && <span>{pending ? "Signing out…" : "Sign out"}</span>}
    </button>
  );
}
