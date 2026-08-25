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

/** width/height are each file's native pixel dimensions, used to size the viewer to match. */
const IMAGES = [
  { alt: "gallery 01", src: "/images/gallery/gallery-01.jpeg", type: "image", width: 1267, height: 814 },
  { alt: "gallery 02", src: "/images/gallery/gallery-02.png", type: "image", width: 1700, height: 2329 },
  { alt: "gallery 03", src: "/images/gallery/gallery-03.jpeg", type: "image", width: 2800, height: 2100 },
  { alt: "gallery 04", src: "/images/gallery/gallery-04.png", type: "image", width: 2752, height: 2064 },
  { alt: "gallery 05", src: "/images/gallery/gallery-05.png", type: "image", width: 1435, height: 1080 },
  { alt: "gallery 06", src: "/images/gallery/gallery-06.jpeg", type: "image", width: 1447, height: 1207 },
  { alt: "gallery 07", src: "/images/gallery/gallery-07.jpeg", type: "image", width: 3000, height: 1686 },
  { alt: "gallery 08", src: "/images/gallery/gallery-08.mp4", type: "video", width: 1280, height: 720 },
  { alt: "gallery 09", src: "/images/gallery/gallery-09.png", type: "image", width: 1722, height: 1355 },
] as const;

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
        <div
          className="win98-inset relative w-full overflow-hidden bg-black"
          style={{ aspectRatio: `${image.width} / ${image.height}`, maxHeight: 480 }}
        >
          {image.type === "video" ? (
            <video
              key={image.src}
              src={image.src}
              controls
              loop
              className="h-full w-full object-cover"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover"
            />
          )}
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
