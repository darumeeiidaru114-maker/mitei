import { Button, Window } from "@/components/win98";
import { cn } from "@/lib/cn";

export interface ConsoleAppItem {
  id: string;
  icon: string;
  label: string;
  open: boolean;
  onToggle: () => void;
}

interface ConsoleWindowProps {
  className?: string;
  items: ConsoleAppItem[];
  bannerImageUrl?: string;
}

/** Repurposed file-explorer window: launches/toggles every other desktop window. */
export function ConsoleWindow({ className, items, bannerImageUrl }: ConsoleWindowProps) {
  return (
    <Window
      variant="neutral"
      inactive
      title={"C:\\My Documents\\Menu"}
      controls={["minimize"]}
      bodyClassName="gap-0 bg-white p-0"
      className={cn("w-full md:w-[440px]", className)}
    >
      <div className="flex gap-1 border-b border-sys-shadow bg-sys-face p-1">
        <Button className="px-1 py-0.5">뒤로</Button>
        <Button className="px-1 py-0.5">검색</Button>
        <Button className="px-1 py-0.5">폴더</Button>
      </div>

      <div className="win98-inset m-1 flex h-16 shrink-0 items-center justify-center overflow-hidden bg-white">
        {bannerImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={bannerImageUrl} alt="배너" className="h-full w-full object-cover" />
        ) : (
          <span className="font-win-mono text-[9px] text-neutral-400">300 x 60 배너 자리</span>
        )}
      </div>

      <div className="flex flex-col gap-0.5 p-1">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={item.onToggle}
            className={cn(
              "flex w-full items-center gap-1.5 p-0.5 text-left",
              item.open ? "bg-[#000080] text-white" : "text-black",
            )}
          >
            <span className="inline-block h-3.5 w-3.5 shrink-0">{item.icon}</span>
            <span className="min-w-0 flex-1 truncate font-win">{item.label}</span>
            <span className="shrink-0 text-[9px] opacity-70">{item.open ? "ON" : "OFF"}</span>
          </button>
        ))}
      </div>
    </Window>
  );
}
