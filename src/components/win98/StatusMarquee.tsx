interface StatusMarqueeProps {
  children: string;
}

export function StatusMarquee({ children }: StatusMarqueeProps) {
  return (
    <div className="mt-auto flex h-5 items-center overflow-hidden border-t border-l border-t-sys-shadow border-l-sys-shadow border-r border-b border-r-sys-light border-b-sys-light bg-sys-face px-1 text-[10px]">
      <div className="inline-block animate-scroll-left whitespace-nowrap">{children}</div>
    </div>
  );
}
