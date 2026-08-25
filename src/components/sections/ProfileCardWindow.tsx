import { Window } from "@/components/win98";
import { cn } from "@/lib/cn";

interface InfoRow {
  label: string;
  value: string;
}

interface ProfileCardWindowProps {
  className?: string;
  onClose?: () => void;
  idNumber: string;
  name: string;
  faction: string;
  /** Literal Tailwind arbitrary-value classes, e.g. "bg-linear-to-r from-[#ff9ac4] to-[#ffd1dc]" */
  titleGradientClassName: string;
  headerFrom: string;
  headerTo: string;
  avatarFrom: string;
  avatarTo: string;
  avatarGlyph: string;
  avatarImageSrc?: string;
  info: InfoRow[];
  joinDate: string;
  progressText: string;
  progressLit: number;
}

/** A Y2K "fancard"-style profile window, in the spirit of the layout the user referenced. */
export function ProfileCardWindow({
  className,
  onClose,
  idNumber,
  name,
  faction,
  titleGradientClassName,
  headerFrom,
  headerTo,
  avatarFrom,
  avatarTo,
  avatarGlyph,
  avatarImageSrc,
  info,
  joinDate,
  progressText,
  progressLit,
}: ProfileCardWindowProps) {
  return (
    <Window
      variant="angel"
      icon="✦"
      title={`${name}.profile`}
      titleGradientClassName={titleGradientClassName}
      controls={["minimize", "close"]}
      onClose={onClose}
      bodyClassName="bg-white"
      className={cn("w-full md:w-[300px]", className)}
    >
      <div
        className="flex items-center justify-between rounded px-2 py-1 text-[9px] font-bold text-white"
        style={{ background: `linear-gradient(90deg, ${headerFrom}, ${headerTo})` }}
      >
        <span>◀ ID:{idNumber} ▶</span>
        <span className="truncate">
          {name} · {faction}
        </span>
      </div>

      <div className="flex gap-2 rounded bg-[#fff7fa] p-2">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full text-xl font-bold text-white"
          style={avatarImageSrc ? undefined : { background: `linear-gradient(135deg, ${avatarFrom}, ${avatarTo})` }}
        >
          {avatarImageSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatarImageSrc} alt={`${name} 아바타`} className="h-full w-full object-cover" />
          ) : (
            avatarGlyph
          )}
        </div>
        <div className="flex min-w-0 flex-col justify-center">
          <span className="truncate font-win-mono text-lg font-bold italic" style={{ color: headerFrom }}>
            {name}
          </span>
          <span className="text-[9px] text-neutral-500">{faction}</span>
        </div>
      </div>

      <div className="rounded border border-sys-shadow bg-[#fff7fa] p-1.5">
        <div className="mb-0.5 text-[9px] font-bold">정보</div>
        {info.map((row) => (
          <div key={row.label} className="flex justify-between gap-1 text-[9px]">
            <span className="shrink-0 text-neutral-500">{row.label}</span>
            <span className="truncate">{row.value}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[9px]">
        <span className="text-neutral-500">가입일: {joinDate}</span>
        <div className="flex gap-0.5">
          {progressText.split("").map((ch, i) => (
            <span
              key={`${ch}-${i}`}
              className={cn(
                "flex h-4 w-4 items-center justify-center rounded-sm border border-sys-shadow font-win-mono text-[8px] font-bold",
                i < progressLit ? "bg-black text-white" : "bg-white text-neutral-400",
              )}
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
    </Window>
  );
}
