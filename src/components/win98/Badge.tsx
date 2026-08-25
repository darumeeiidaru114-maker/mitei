import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <div
      className={cn(
        "flex h-[31px] w-[88px] items-center justify-center border border-sys-shadow bg-cover text-center font-win-mono text-[9px] leading-tight",
        className,
      )}
    >
      {children}
    </div>
  );
}
