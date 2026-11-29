import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DataTableColumn<Row> {
  key: string;
  header: string;
  align?: "left" | "right";
  width?: string;
  render?: (row: Row) => React.ReactNode;
}

export interface DataTableEmptyAction {
  label: string;
  href: string;
}

interface DataTableProps<Row> {
  columns: readonly DataTableColumn<Row>[];
  rows: readonly Row[];
  getRowKey: (row: Row, index: number) => string;
  emptyMessage: string;
  emptyAction?: DataTableEmptyAction;
  caption?: string;
}

/**
 * Compact dark data table. Column headers stay visible while empty so the
 * dashboard shows its structure, and the empty body never renders sample rows.
 */
export default function DataTable<Row>({
  columns,
  rows,
  getRowKey,
  emptyMessage,
  emptyAction,
  caption,
}: DataTableProps<Row>) {
  const isEmpty = rows.length === 0;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-left">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-[#1F1F23]">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                style={column.width ? { width: column.width } : undefined}
                className={cn(
                  "whitespace-nowrap px-3 pb-2.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#52525B] first:pl-0 last:pr-0",
                  column.align === "right" ? "text-right" : "text-left"
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isEmpty ? (
            <tr>
              <td colSpan={columns.length} className="px-3 py-9 text-center">
                <p className="text-[11px] leading-relaxed text-[#71717A]">{emptyMessage}</p>
                {emptyAction && (
                  <Link
                    href={emptyAction.href}
                    className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:text-[#F3E5AB]"
                  >
                    {emptyAction.label}
                    <ArrowRight className="h-3 w-3" aria-hidden />
                  </Link>
                )}
              </td>
            </tr>
          ) : (
            rows.map((row, index) => (
              <tr
                key={getRowKey(row, index)}
                className="border-b border-[#1A1A1E] transition-colors last:border-b-0 hover:bg-[#141416]"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      "px-3 py-3 text-xs text-[#A1A1AA] first:pl-0 last:pr-0",
                      column.align === "right" ? "text-right tabular-nums" : "text-left"
                    )}
                  >
                    {column.render
                      ? column.render(row)
                      : String(
                          (row as unknown as Record<string, unknown>)[column.key] ?? "—"
                        )}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
