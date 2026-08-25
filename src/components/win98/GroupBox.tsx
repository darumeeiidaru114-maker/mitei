import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface GroupBoxProps {
  legend: ReactNode;
  children: ReactNode;
  className?: string;
}

export function GroupBox({ legend, children, className }: GroupBoxProps) {
  return (
    <div className={cn("win98-group", className)}>
      <span className="win98-group-legend">{legend}</span>
      {children}
    </div>
  );
}
