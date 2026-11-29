import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-xs bg-[#141416]", className)} />;
}

/**
 * Route-level loading state. Mirrors the overview layout so the shell does not
 * jump when the page finishes streaming.
 */
export default function LoadingSkeleton({
  cards = 8,
  charts = 4,
}: {
  cards?: number;
  charts?: number;
}) {
  return (
    <div className="space-y-6" role="status" aria-label="Loading dashboard">
      <div className="space-y-3 border-b border-[#1F1F23] pb-6">
        <Skeleton className="h-2 w-28" />
        <Skeleton className="h-7 w-56" />
        <Skeleton className="h-3 w-full max-w-xl" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: cards }).map((_, index) => (
          <div key={index} className="rounded-xs border border-[#27272A] bg-[#0F0F12] p-5">
            <Skeleton className="h-2 w-24" />
            <Skeleton className="mt-4 h-7 w-20" />
            <Skeleton className="mt-5 h-2 w-full" />
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {Array.from({ length: charts }).map((_, index) => (
          <div key={index} className="rounded-xs border border-[#27272A] bg-[#0A0A0C] p-5">
            <Skeleton className="h-3 w-36" />
            <Skeleton className="mt-2 h-2 w-52" />
            <Skeleton className="mt-5 h-[220px] w-full" />
          </div>
        ))}
      </div>

      <span className="sr-only">Loading dashboard data…</span>
    </div>
  );
}
