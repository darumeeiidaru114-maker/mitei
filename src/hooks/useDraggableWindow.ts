"use client";

import { useCallback, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";

let topZ = 100;
function bringToFront() {
  topZ += 1;
  return topZ;
}

interface Position {
  x: number;
  y: number;
}

/** Lets a window be repositioned by dragging its title bar. Desktop (md+) only. */
export function useDraggableWindow() {
  const [pos, setPos] = useState<Position>({ x: 0, y: 0 });
  const [zIndex, setZIndex] = useState<number | undefined>(undefined);
  const [isDragging, setIsDragging] = useState(false);
  const dragOrigin = useRef<{ startX: number; startY: number; originX: number; originY: number } | null>(
    null,
  );

  const startDrag = useCallback(
    (clientX: number, clientY: number) => {
      setZIndex(bringToFront());
      dragOrigin.current = {
        startX: clientX,
        startY: clientY,
        originX: pos.x,
        originY: pos.y,
      };
      setIsDragging(true);

      const applyMove = (clientMoveX: number, clientMoveY: number) => {
        const origin = dragOrigin.current;
        if (!origin) return;
        setPos({
          x: origin.originX + (clientMoveX - origin.startX),
          y: origin.originY + (clientMoveY - origin.startY),
        });
      };
      const stopDrag = () => {
        dragOrigin.current = null;
        setIsDragging(false);
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", stopDrag);
        window.removeEventListener("touchmove", handleTouchMove);
        window.removeEventListener("touchend", stopDrag);
      };
      const handleMouseMove = (ev: MouseEvent) => applyMove(ev.clientX, ev.clientY);
      const handleTouchMove = (ev: TouchEvent) => {
        const touch = ev.touches[0];
        if (touch) applyMove(touch.clientX, touch.clientY);
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", stopDrag);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", stopDrag);
    },
    [pos.x, pos.y],
  );

  const onMouseDown = useCallback(
    (e: ReactMouseEvent<HTMLElement>) => {
      if (!window.matchMedia("(min-width: 768px)").matches) return;
      if ((e.target as HTMLElement).closest("button")) return;
      e.preventDefault();
      startDrag(e.clientX, e.clientY);
    },
    [startDrag],
  );

  /** Bumps this window to the front on any click inside it, without starting a drag. */
  const onFocusMouseDown = useCallback(() => {
    setZIndex(bringToFront());
  }, []);

  const style =
    pos.x || pos.y || zIndex
      ? {
          transform: pos.x || pos.y ? `translate3d(${pos.x}px, ${pos.y}px, 0)` : undefined,
          zIndex,
        }
      : undefined;

  return { style, onMouseDown, onFocusMouseDown, isDragging };
}
