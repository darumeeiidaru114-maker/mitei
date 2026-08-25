import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input type="text" className={cn("win98-input", className)} {...props} />;
}
