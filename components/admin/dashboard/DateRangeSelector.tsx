"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import {
  DATE_RANGES,
  parseDateRange,
  type DateRangeValue,
} from "@/lib/admin/dashboard";

/**
 * Writes the selected range to `?range=` so server components can read it.
 * Rendered inside a Suspense boundary because it reads search params.
 */
export default function DateRangeSelector() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const value = parseDateRange(searchParams.get("range"));

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const nextRange = parseDateRange(event.target.value as DateRangeValue);
    const params = new URLSearchParams(searchParams.toString());
    params.set("range", nextRange);
    const query = params.toString();

    startTransition(() => {
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    });
  }

  return (
    <div className={pending ? "relative opacity-70" : "relative"}>
      <CalendarDays
        className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52525B]"
        aria-hidden
      />
      <select
        aria-label="Date range"
        value={value}
        onChange={handleChange}
        className="h-9 cursor-pointer appearance-none rounded-xs border border-[#27272A] bg-[#0A0A0C] pl-8 pr-7 text-[11px] text-[#E4E4E7] transition-colors hover:border-[#3F3F46] focus:border-[#D4AF37]/60 focus:outline-none"
      >
        {DATE_RANGES.map((range) => (
          <option key={range.value} value={range.value}>
            {range.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52525B]"
        aria-hidden
      />
    </div>
  );
}
