"use client";

import { useState } from "react";
import { Button, GroupBox, TextInput, Window } from "@/components/win98";
import { HeartHubIcon } from "@/components/icons/PixelIcons";
import { useLocalStorageState } from "@/hooks/useLocalStorageState";
import { cn } from "@/lib/cn";

const STORAGE_KEY = "ad-heaven-bgm";
const DEFAULT_URL = "http://youtube.com/watch?v=...";

function extractYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtube\.com\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  );
  return match ? match[1] : null;
}

interface MainHubWindowProps {
  className?: string;
}

export function MainHubWindow({ className }: MainHubWindowProps) {
  const [videoId, setVideoId] = useLocalStorageState<string | null>(STORAGE_KEY, null);
  const [url, setUrl] = useState(DEFAULT_URL);
  const [error, setError] = useState("");

  const handleRegister = () => {
    const id = extractYouTubeId(url.trim());
    if (!id) {
      setError("올바른 유튜브 링크를 입력해주세요");
      return;
    }
    setError("");
    setVideoId(id);
  };

  return (
    <Window
      variant="gold"
      icon={<HeartHubIcon />}
      title="mitei"
      controls={["minimize"]}
      className={cn("w-full md:w-[440px]", className)}
    >
      <GroupBox legend="오늘의 BGM 등록">
        <div className="mb-1.5 flex items-center gap-1">
          <span className="w-10">URL:</span>
          <TextInput
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleRegister()}
            className="flex-grow"
          />
        </div>
        {error && <div className="mb-1.5 text-[9px] text-red-600">{error}</div>}
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[9px] text-neutral-600">
            {videoId ? "현재 등록곡 재생 중 ▼" : "BGM: Ayumi Hamasaki - M (기본)"}
          </span>
          <Button variant="gold" onClick={handleRegister}>
            등록
          </Button>
        </div>
        {videoId && (
          <div className="win98-inset aspect-video w-full overflow-hidden">
            <iframe
              key={videoId}
              src={`https://www.youtube.com/embed/${videoId}`}
              className="h-full w-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title="등록된 BGM"
            />
          </div>
        )}
      </GroupBox>
    </Window>
  );
}
