import { GroupBox, Window } from "@/components/win98";
import { DiskIcon } from "@/components/icons/PixelIcons";
import { cn } from "@/lib/cn";
import { CoupleSyncChat } from "./CoupleSyncChat";

const STANDEES = [
  { src: "/images/standing-1.png", alt: "캐릭터 스탠딩 1" },
  { src: "/images/standing-2.png", alt: "캐릭터 스탠딩 2" },
];

interface StandingsWindowProps {
  className?: string;
  onClose?: () => void;
}

export function StandingsWindow({ className, onClose }: StandingsWindowProps) {
  return (
    <Window
      variant="devil"
      icon={<DiskIcon />}
      title="chat"
      onClose={onClose}
      bodyClassName="bg-devil-bg"
      className={cn("w-full md:w-[480px]", className)}
    >
      <GroupBox legend="少年よ、恐れるなかれ" className="bg-sys-face">
        <div className="flex gap-2">
          {STANDEES.map((standee) => (
            <div
              key={standee.src}
              className="relative aspect-[1/2] flex-1 overflow-hidden border-2 border-sys-light bg-black shadow-[inset_1px_1px_0_#000]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={standee.src} alt={standee.alt} className="h-full w-full object-contain" />
            </div>
          ))}
        </div>
      </GroupBox>

      <GroupBox legend="chat" className="bg-sys-face">
        <CoupleSyncChat />
      </GroupBox>
    </Window>
  );
}
