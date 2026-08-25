"use client";

import { useState, type KeyboardEvent } from "react";
import { Button, GroupBox, TextArea, TextInput, Window } from "@/components/win98";
import { useFirebaseList } from "@/hooks/useFirebaseList";
import { cn } from "@/lib/cn";

const DB_PATH = "guestbook";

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
  const { items: entries, add } = useFirebaseList<string>(DB_PATH);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) return;
    add(`[${formatDate(new Date())}] ${trimmedName}: ${trimmedMessage}`);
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
        value={entries.length ? [...entries].reverse().join("\n") : "아직 방명록이 없어요. 첫 메시지를 남겨보세요~"}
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
