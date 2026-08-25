import { cn } from "@/lib/cn";
import type { WindowVariant } from "./types";

export interface DataTableColumn {
  key: string;
  label: string;
  className?: string;
}

export interface DataTableRow {
  id: string;
  cells: Record<string, string>;
  highlighted?: boolean;
}

interface DataTableProps {
  variant: WindowVariant;
  columns: DataTableColumn[];
  rows: DataTableRow[];
}

const HIGHLIGHT_BG: Record<WindowVariant, string> = {
  angel: "bg-[#ff1493]",
  devil: "bg-[#0000cd]",
  neutral: "bg-[#000080]",
  gold: "bg-[#fcd200]",
};

export function DataTable({ variant, columns, rows }: DataTableProps) {
  return (
    <table className="w-full border-collapse bg-white">
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={col.key}
              className={cn(
                "border-t border-l border-t-sys-light border-l-sys-light border-r border-b border-r-sys-shadow border-b-sys-shadow bg-sys-face px-1 py-0.5 text-left font-win text-[11px]",
                col.className,
              )}
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={row.id}
            className={cn(row.highlighted && cn("text-white", HIGHLIGHT_BG[variant]))}
          >
            {columns.map((col) => (
              <td
                key={col.key}
                className="border border-sys-face px-1 py-0.5 font-win-mono text-[11px]"
              >
                {row.cells[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
