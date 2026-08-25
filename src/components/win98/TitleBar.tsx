import type { MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { WindowVariant } from "./types";

const VARIANT_GRADIENT: Record<WindowVariant, string> = {
  angel: "bg-linear-to-r from-angel-grad-start to-angel-grad-end",
  devil: "bg-linear-to-r from-devil-grad-start to-devil-grad-end",
  neutral: "bg-linear-to-r from-neutral-grad-start to-neutral-grad-end",
  gold: "bg-linear-to-r from-gold-grad-start to-gold-grad-end",
};

export type TitleBarControl = "minimize" | "maximize" | "close";

const CONTROL_LABEL: Record<TitleBarControl, { glyph: string; aria: string }> = {
  minimize: { glyph: "_", aria: "최소화" },
  maximize: { glyph: "□", aria: "최대화" },
  close: { glyph: "X", aria: "닫기" },
};

interface TitleBarProps {
  variant: WindowVariant;
  inactive?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  controls?: TitleBarControl[];
  gradientClassName?: string;
  onClose?: () => void;
  onMinimize?: () => void;
  onDragMouseDown?: (e: ReactMouseEvent<HTMLDivElement>) => void;
  dragging?: boolean;
}

export function TitleBar({
  variant,
  inactive = false,
  icon,
  children,
  controls = ["minimize", "maximize", "close"],
  gradientClassName,
  onClose,
  onMinimize,
  onDragMouseDown,
  dragging = false,
}: TitleBarProps) {
  const controlHandler: Partial<Record<TitleBarControl, () => void>> = {
    close: onClose,
    minimize: onMinimize,
  };
  return (
    <div
      onMouseDown={onDragMouseDown}
      className={cn(
        "mx-0.5 mt-0.5 flex h-[18px] items-center justify-between gap-2 px-0.5 py-px font-bold tracking-wide select-none md:cursor-grab",
        dragging && "cursor-grabbing",
        variant === "gold" && !inactive ? "text-[#4a3600]" : "text-white",
        inactive
          ? "bg-linear-to-r from-inactive-grad-start to-inactive-grad-end text-inactive-text"
          : (gradientClassName ?? VARIANT_GRADIENT[variant]),
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden whitespace-nowrap">
        {icon ? <span className="inline-block h-3.5 w-3.5 shrink-0">{icon}</span> : null}
        <span className="truncate">{children}</span>
      </div>
      <div className="flex shrink-0 gap-0.5">
        {controls.map((control) => (
          <button
            key={control}
            type="button"
            className="win98-titlebtn"
            aria-label={CONTROL_LABEL[control].aria}
            onClick={controlHandler[control]}
          >
            {CONTROL_LABEL[control].glyph}
          </button>
        ))}
      </div>
    </div>
  );
}
