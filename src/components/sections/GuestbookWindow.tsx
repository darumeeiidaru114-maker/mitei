"use client";

import { useState, type KeyboardEvent } from "react";
import { Button, GroupBox, TextArea, TextInput, Window } from "@/components/win98";
import { useLocalStorageState } from "@/hooks/useLocalStorageState";
import { cn } from "@/lib/cn";

const STORAGE_KEY = "ad-heaven-guestbook";

function formatDate(date: Date) {
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${mm}/${dd}`;
}

interface GuestbookWindowProps {
  className?: string;
  onClose?: () => void;
}

export function GuestbookWindow({ className, onClose }: GuestbookWindowProps) {
  const [entries, setEntries] = useLocalStorageState<string[]>(STORAGE_KEY, []);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) return;
    setEntries((prev) => [`[${formatDate(new Date())}] ${trimmedName}: ${trimmedMessage}`, ...prev]);
    setName("");
    setMessage("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <Window
      variant="neutral"
      inactive
      title="Guestbook.exe"
      controls={["minimize", "close"]}
      onClose={onClose}
      className={cn("w-full md:w-[360px]", className)}
    >
      <TextArea
        readOnly
        rows={4}
        value={entries.length ? entries.join("\n") : "아직 방명록이 없어요. 첫 메시지를 남겨보세요~"}
        className="mb-1 w-full text-[10px]"
      />

      <GroupBox legend="방명록 남기기">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between gap-2">
            <span>이름:</span>
            <TextInput
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-[70%]"
            />
          </div>
          <div className="flex justify-between gap-2">
            <span>메시지:</span>
            <TextInput
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-[70%]"
            />
          </div>
          <Button variant="neutral" className="mt-1 self-end" onClick={handleSubmit}>
            등록
          </Button>
        </div>
      </GroupBox>
    </Window>
  );
}
