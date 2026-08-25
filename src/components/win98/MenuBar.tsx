import { cn } from "@/lib/cn";

interface MenuItem {
  label: string;
  mnemonic: string;
}

interface MenuBarProps {
  items: MenuItem[];
  className?: string;
}

/** Renders Windows-style menu labels, e.g. 파일(F) with the mnemonic underlined. */
export function MenuBar({ items, className }: MenuBarProps) {
  return (
    <div className={cn("flex gap-2.5 border-b border-sys-shadow px-1.5 py-0.5", className)}>
      {items.map((item) => (
        <span key={item.label}>
          {item.label}(<span className="underline">{item.mnemonic}</span>)
        </span>
      ))}
    </div>
  );
}
