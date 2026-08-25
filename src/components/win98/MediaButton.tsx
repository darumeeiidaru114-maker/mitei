import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface MediaButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  round?: boolean;
}

export function MediaButton({ children, round = false, className, ...props }: MediaButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "win98-media-btn",
        round ? "h-[18px] w-[18px] rounded-full text-[8px]" : "h-[22px] w-[22px] text-xs",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
