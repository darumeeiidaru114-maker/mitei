"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useDraggableWindow } from "@/hooks/useDraggableWindow";
import { TitleBar, type TitleBarControl } from "./TitleBar";
import type { WindowVariant } from "./types";

const VARIANT_BG: Record<WindowVariant, string> = {
  angel: "bg-angel-base",
  devil: "bg-devil-base",
  neutral: "bg-sys-face",
  gold: "bg-gold-base",
};

interface WindowProps {
  variant: WindowVariant;
  title: ReactNode;
  icon?: ReactNode;
  inactive?: boolean;
  controls?: TitleBarControl[];
  titleGradientClassName?: string;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
  onClose?: () => void;
}

export function Window({
  variant,
  title,
  icon,
  inactive = false,
  controls,
  titleGradientClassName,
  className,
  bodyClassName,
  children,
  onClose,
}: WindowProps) {
  const drag = useDraggableWindow();
  const [minimized, setMinimized] = useState(false);

  return (
    <div
      style={drag.style}
      onMouseDown={drag.onFocusMouseDown}
      className={cn(
        "win98-outset flex flex-col shadow-[2px_2px_5px_rgba(0,0,0,0.3)]",
        VARIANT_BG[variant],
        className,
      )}
    >
      <TitleBar
        variant={variant}
        inactive={inactive}
        icon={icon}
        controls={controls}
        gradientClassName={titleGradientClassName}
        onClose={onClose}
        onMinimize={() => setMinimized((v) => !v)}
        onDragMouseDown={drag.onMouseDown}
        dragging={drag.isDragging}
      >
        {title}
      </TitleBar>
      {!minimized && (
        <div className={cn("flex flex-1 flex-col gap-1.5 p-1.5", bodyClassName)}>{children}</div>
      )}
    </div>
  );
}
