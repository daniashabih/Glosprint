import { cn } from "@/lib/utils";

export type ConnectionStatus = "connected" | "not-connected" | "pending";

const STATUS_STYLES: Record<
  ConnectionStatus,
  { label: string; className: string; dotClassName: string }
> = {
  connected: {
    label: "Connected",
    className: "border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F3E5AB]",
    dotClassName: "bg-[#D4AF37]",
  },
  "not-connected": {
    label: "Not connected",
    className: "border-[#3F3F46] bg-[#141416] text-[#A1A1AA]",
    dotClassName: "bg-[#71717A]",
  },
  pending: {
    label: "Pending",
    className: "border-[#D4AF37]/25 bg-transparent text-[#D4AF37]",
    dotClassName: "bg-[#D4AF37]/60",
  },
};

export function StatusPill({
  status,
  label,
  className,
}: {
  status: ConnectionStatus;
  label?: string;
  className?: string;
}) {
  const style = STATUS_STYLES[status];

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em]",
        style.className,
        className
      )}
    >
      <span className={cn("h-1 w-1 rounded-full", style.dotClassName)} aria-hidden />
      {label ?? style.label}
    </span>
  );
}

export interface PanelProps {
  id?: string;
  title: string;
  description?: string;
  status?: ConnectionStatus;
  statusLabel?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

/**
 * The base card used by every chart, table and settings block: hairline border,
 * obsidian surface, uppercase gold-free header and a status slot on the right.
 */
export default function Panel({
  id,
  title,
  description,
  status,
  statusLabel,
  actions,
  children,
  className,
  bodyClassName,
}: PanelProps) {
  return (
    <section
      id={id}
      className={cn(
        "flex min-w-0 flex-col rounded-xs border border-[#27272A] bg-[#0A0A0C]",
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1F1F23] px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <h2 className="text-[13px] font-medium tracking-tight text-white">{title}</h2>
          {description && (
            <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">{description}</p>
          )}
        </div>
        {(status || actions) && (
          <div className="flex shrink-0 items-center gap-2">
            {status && <StatusPill status={status} label={statusLabel} />}
            {actions}
          </div>
        )}
      </div>
      <div className={cn("flex-1 p-4 sm:p-5", bodyClassName)}>{children}</div>
    </section>
  );
}
