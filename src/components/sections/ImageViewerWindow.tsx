"use client";

import { useState } from "react";
import { MediaButton, MenuBar, Window } from "@/components/win98";
import { cn } from "@/lib/cn";

const MENU_ITEMS = [
  { label: "파일", mnemonic: "F" },
  { label: "인쇄", mnemonic: "P" },
  { label: "메일", mnemonic: "E" },
  { label: "굽기", mnemonic: "B" },
];

/** Placeholder gallery — drop real photos in here and the nav buttons will cycle through them. */
const IMAGES = [
  {
    alt: "파스텔 하늘 배경",
    src: "https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=400&q=80",
  },
  {
    alt: "은하수가 보이는 밤 호수",
    src: "https://images.pexels.com/photos/1252869/pexels-photo-1252869.jpeg?auto=compress&cs=tinysrgb&w=400&q=80",
  },
  {
    alt: "안개 낀 산봉우리",
    src: "https://images.pexels.com/photos/1287092/pexels-photo-1287092.jpeg?auto=compress&cs=tinysrgb&w=400&q=80",
  },
];

interface ImageViewerWindowProps {
  className?: string;
  onClose?: () => void;
}

export function ImageViewerWindow({ className, onClose }: ImageViewerWindowProps) {
  const [index, setIndex] = useState(0);
  const image = IMAGES[index];

  const goFirst = () => setIndex(0);
  const goLast = () => setIndex(IMAGES.length - 1);
  const goPrev = () => setIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length);
  const goNext = () => setIndex((i) => (i + 1) % IMAGES.length);

  return (
    <Window
      variant="angel"
      icon="📷"
      title={`gallery - 이미지 뷰어 (${index + 1}/${IMAGES.length})`}
      titleGradientClassName="bg-linear-to-r from-[#a2c2e1] to-[#7a9ebf]"
      onClose={onClose}
      bodyClassName="bg-[#e4e4e4]"
      className={cn("w-full md:w-[340px]", className)}
    >
      <MenuBar items={MENU_ITEMS} className="border-b-0 text-[10px]" />

      <div className="flex flex-col gap-0.5">
        <div className="win98-inset relative h-[190px] w-full overflow-hidden bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            className="h-full w-full object-cover"
          />
          <div className="absolute top-2.5 left-2.5 h-[50px] w-[50px] border border-dotted border-[#0f0]" />
        </div>

        <div className="flex items-center justify-center gap-1 border border-sys-shadow bg-sys-face p-1">
          <MediaButton round aria-label="확대">
            +
          </MediaButton>
          <MediaButton round aria-label="축소">
            -
          </MediaButton>
          <div className="mx-1 h-3.5 w-px bg-sys-shadow" />

          <MediaButton aria-label="처음으로" onClick={goFirst}>
            |◀
          </MediaButton>
          <MediaButton aria-label="이전" onClick={goPrev}>
            ◀
          </MediaButton>

          <MediaButton
            aria-label="재생"
            className="h-7 w-7 rounded-[3px] bg-linear-to-b from-[#d4d0c8] to-white"
          >
            <span className="h-0 w-0 border-y-4 border-l-[6px] border-y-transparent border-l-black" />
          </MediaButton>

          <MediaButton aria-label="다음" onClick={goNext}>
            ▶
          </MediaButton>
          <MediaButton aria-label="마지막으로" onClick={goLast}>
            ▶|
          </MediaButton>

          <div className="mx-1 h-3.5 w-px bg-sys-shadow" />
          <MediaButton aria-label="회전">↺</MediaButton>
          <MediaButton aria-label="닫기">X</MediaButton>
        </div>
      </div>
    </Window>
  );
}
