"use client";

import { useState } from "react";
import { CrtOverlay } from "@/components/desktop/CrtOverlay";
import { CursorParticles } from "@/components/desktop/CursorParticles";
import {
  ConsoleWindow,
  GuestbookWindow,
  ImageViewerWindow,
  MainHubWindow,
  ProfileCardWindow,
  StandingsWindow,
  type ConsoleAppItem,
} from "@/components/sections";

const WINDOW_META = {
  standings: { icon: "💬", label: "chat" },
  diary: { icon: "📸", label: "gallery" },
  guestbook: { icon: "📖", label: "Guestbook.exe" },
  profile1: { icon: "✦", label: "wingsofderaison.profile" },
  profile2: { icon: "✦", label: "kitethegenius.profile" },
} as const;

type WindowId = keyof typeof WINDOW_META;

export default function Home() {
  const [open, setOpen] = useState<Record<WindowId, boolean>>({
    standings: true,
    diary: true,
    guestbook: true,
    profile1: true,
    profile2: true,
  });

  const toggle = (id: WindowId) => setOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  const close = (id: WindowId) => setOpen((prev) => ({ ...prev, [id]: false }));

  const consoleItems: ConsoleAppItem[] = (Object.keys(WINDOW_META) as WindowId[]).map((id) => ({
    id,
    icon: WINDOW_META[id].icon,
    label: WINDOW_META[id].label,
    open: open[id],
    onToggle: () => toggle(id),
  }));

  return (
    <>
      <CrtOverlay />
      <CursorParticles />
      <div className="relative w-full p-4 md:h-screen md:overflow-hidden md:p-5">
        <div className="flex flex-col gap-4 md:contents">
          {/* Always-on dock: hub + console, left-aligned, stacked, not closable */}
          <div className="flex flex-col items-start gap-4 md:absolute md:top-[2%] md:left-[2%] md:z-[30]">
            <MainHubWindow className="w-full md:w-[440px]" />
            <ConsoleWindow
              items={consoleItems}
              bannerImageUrl="/images/banner.png"
              className="w-full md:w-[440px]"
            />
          </div>

          {open.standings && (
            <StandingsWindow
              onClose={() => close("standings")}
              className="md:absolute md:top-[6%] md:left-[38%] md:z-[11]"
            />
          )}

          {open.diary && (
            <ImageViewerWindow
              onClose={() => close("diary")}
              className="md:absolute md:top-[13%] md:left-[42%] md:z-[12]"
            />
          )}

          {open.guestbook && (
            <GuestbookWindow
              onClose={() => close("guestbook")}
              className="md:absolute md:top-[20%] md:left-[46%] md:z-[13]"
            />
          )}

          {open.profile1 && (
            <ProfileCardWindow
              onClose={() => close("profile1")}
              idNumber="017"
              name="wingsofderaison"
              faction="土岐川 マスミ"
              titleGradientClassName="bg-linear-to-r from-[#ff6600] to-[#ff6600]"
              headerFrom="#ff6600"
              headerTo="#ff6600"
              avatarFrom="#ff6600"
              avatarTo="#ff6600"
              avatarGlyph="w"
              avatarImageSrc="/images/profile-pinktears.jpeg"
              info={[
                { label: "名前", value: "土岐川 マスミ" },
                { label: "年生-組", value: "3 - A" },
                { label: "部活", value: "コンピュータ部" },
              ]}
              joinDate="2023.10.02"
              progressText="LVUP"
              progressLit={3}
              className="md:absolute md:top-[27%] md:left-[50%] md:z-[14]"
            />
          )}

          {open.profile2 && (
            <ProfileCardWindow
              onClose={() => close("profile2")}
              idNumber="005"
              name="kitethegenius"
              faction="伊藤 季訂"
              titleGradientClassName="bg-linear-to-r from-[#aca2ff] to-[#aca2ff]"
              headerFrom="#aca2ff"
              headerTo="#aca2ff"
              avatarFrom="#33418f"
              avatarTo="#7fa5e0"
              avatarGlyph="k"
              avatarImageSrc="/images/profile-darklord.jpeg"
              info={[
                { label: "名前", value: "伊藤 季訂" },
                { label: "年生-組", value: "1 - A" },
                { label: "部活", value: "コンピュータ部" },
              ]}
              joinDate="2023.08.05"
              progressText="LVMAX"
              progressLit={5}
              className="md:absolute md:top-[34%] md:left-[55%] md:z-[16]"
            />
          )}
        </div>
      </div>
    </>
  );
}
