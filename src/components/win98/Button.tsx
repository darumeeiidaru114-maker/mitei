import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import type { WindowVariant } from "./types";

const VARIANT_BG: Partial<Record<WindowVariant, string>> = {
  angel: "bg-angel-base",
  devil: "bg-devil-base",
  gold: "bg-gold-base",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: WindowVariant;
}

export function Button({ variant = "neutral", className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={cn("win98-btn", VARIANT_BG[variant], className)}
      {...props}
    />
  );
}
