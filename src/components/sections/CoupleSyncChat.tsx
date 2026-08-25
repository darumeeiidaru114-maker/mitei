"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/win98";
import { useLocalStorageState } from "@/hooks/useLocalStorageState";
import { cn } from "@/lib/cn";

const PASSWORD = "mitei1999";
// Bumped key suffix (-v2) so any previously stored nickname/messages are abandoned
// and every visitor starts from a clean chat under the new password.
const NICKNAME_KEY = "ad-heaven-sync-nickname-v2";
const MESSAGES_KEY = "ad-heaven-sync-messages-v2";

const ALLOWED_NICKNAMES = ["wingsofderaison", "kitethegenius"];

interface ChatMessage {
  nickname: string;
  text: string;
  time: string;
}

function formatTime(date: Date) {
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

const logClass =
  "h-[70px] overflow-y-auto border-2 border-sys-light bg-black p-1 font-win-mono text-[10px] text-[#0f0] shadow-[inset_1px_1px_0_#000]";
const terminalInputClass =
  "flex-grow border border-[#0f0] bg-black px-1 py-0.5 font-win-mono text-[10px] text-[#0f0] outline-none placeholder:text-[#0a0]";

function onEnter(handler: () => void) {
  return (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handler();
  };
}

/** Password-gated chat living inside the "커플 순위 (싱크로율)" terminal box. */
export function CoupleSyncChat() {
  const [unlocked, setUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [nickname, setNickname] = useLocalStorageState<string>(NICKNAME_KEY, "");

  const [messages, setMessages] = useLocalStorageState<ChatMessage[]>(MESSAGES_KEY, []);
  const [messageInput, setMessageInput] = useState("");

  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, unlocked, nickname]);

  const handleUnlock = () => {
    if (passwordInput === PASSWORD) {
      setUnlocked(true);
      setPasswordError("");
    } else {
      setPasswordError("비밀번호가 틀렸습니다");
    }
  };

  const handleSend = () => {
    const trimmed = messageInput.trim();
    if (!trimmed || !nickname) return;
    setMessages((prev) => [...prev, { nickname, text: trimmed, time: formatTime(new Date()) }]);
    setMessageInput("");
  };

  if (!unlocked) {
    return (
      <div className="flex flex-col gap-1">
        <div className={logClass}>
          <div>[SYSTEM] 커플 채팅이 잠겨 있습니다.</div>
          <div>[SYSTEM] 비밀번호를 입력하세요.</div>
          {passwordError && <div>[ERROR] {passwordError}</div>}
        </div>
        <div className="flex gap-1">
          <input
            type="password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            onKeyDown={onEnter(handleUnlock)}
            placeholder="password"
            className={terminalInputClass}
          />
          <Button variant="devil" onClick={handleUnlock}>
            입장
          </Button>
        </div>
      </div>
    );
  }

  if (!nickname) {
    return (
      <div className="flex flex-col gap-1">
        <div className={logClass}>
          <div>[SYSTEM] 입장 완료.</div>
          <div>[SYSTEM] 둘 중 누구로 접속하시나요?</div>
        </div>
        <div className="flex gap-1">
          {ALLOWED_NICKNAMES.map((name) => (
            <Button key={name} variant="devil" className="flex-1" onClick={() => setNickname(name)}>
              {name}
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <div ref={logRef} className={cn(logClass, "scroll-smooth")}>
        {messages.length === 0 ? (
          <div>
            [SYSTEM] {nickname}님, 환영합니다. 첫 메시지를 남겨보세요~
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i}>
              [{m.time}] {m.nickname}: {m.text}
            </div>
          ))
        )}
      </div>
      <div className="flex gap-1">
        <input
          value={messageInput}
          onChange={(e) => setMessageInput(e.target.value)}
          onKeyDown={onEnter(handleSend)}
          placeholder={`${nickname}로 메시지 보내기`}
          className={terminalInputClass}
        />
        <Button variant="devil" onClick={handleSend}>
          전송
        </Button>
      </div>
    </div>
  );
}
