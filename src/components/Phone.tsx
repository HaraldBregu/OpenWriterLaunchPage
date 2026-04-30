import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { Icon } from "./Icons";
import { Sounds } from "@/lib/sounds";
import type { Message } from "@/lib/seed";

function StatusBar() {
  return (
    <div className="phone-status">
      <span>9:41</span>
      <div className="icons">
        <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="0.5" />
          <rect x="4" y="5" width="3" height="6" rx="0.5" />
          <rect x="8" y="3" width="3" height="8" rx="0.5" />
          <rect x="12" y="0" width="3" height="11" rx="0.5" />
        </svg>
        <svg width="14" height="11" viewBox="0 0 14 11" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M1 4a8 8 0 0 1 12 0M3 6a5 5 0 0 1 8 0M5.5 8a2 2 0 0 1 3 0" />
        </svg>
        <svg width="22" height="11" viewBox="0 0 22 11" fill="none" stroke="currentColor">
          <rect x="0.5" y="0.5" width="18" height="10" rx="2.5" />
          <rect x="2" y="2" width="13" height="7" rx="1" fill="currentColor" />
          <rect x="19.5" y="3.5" width="1.5" height="4" rx="0.5" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

interface PhoneProps {
  messages: Message[];
  onSend: (text: string) => void;
  typing: boolean;
}

export function Phone({ messages, onSend, typing }: PhoneProps) {
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const submit = () => {
    const t = draft.trim();
    if (!t) return;
    Sounds.send();
    onSend(t);
    setDraft("");
    if (inputRef.current) inputRef.current.style.height = "auto";
  };

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const onInput = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setDraft(e.target.value);
    Sounds.chatType();
    e.target.style.height = "auto";
    e.target.style.height = Math.min(80, e.target.scrollHeight) + "px";
  };

  return (
    <div className="phone">
      <div className="phone-screen">
        <div className="phone-notch" />
        <StatusBar />
        <div className="tg-header">
          <div className="tg-back">‹</div>
          <div className="tg-avatar">
            O<span />
          </div>
          <div className="tg-titles">
            <div className="tg-name">OpenWriter AI</div>
            <div className="tg-status">online</div>
          </div>
          <div className="tg-header-icons">
            <Icon.Phone />
            <Icon.Dots />
          </div>
        </div>
        <div className="tg-messages" ref={scrollRef}>
          <div className="tg-day">Today</div>
          {messages.map((m, i) => {
            if (m.kind === "action") {
              return (
                <div key={i} className="tg-msg action">
                  <span className="glyph">✎</span> {m.text}
                </div>
              );
            }
            return (
              <div key={i} className={`tg-msg ${m.from === "me" ? "out" : "in"}`}>
                {m.text}
                <span className="time">
                  {m.time}
                  {m.from === "me" && <span className="check">✓✓</span>}
                </span>
              </div>
            );
          })}
          {typing && (
            <div className="tg-typing">
              <span />
              <span />
              <span />
            </div>
          )}
        </div>
        <div className="tg-input">
          <div className="tg-input-icon">
            <Icon.Smile />
          </div>
          <textarea
            ref={inputRef}
            className="tg-input-field"
            placeholder="Message"
            value={draft}
            onChange={onInput}
            onKeyDown={onKey}
            rows={1}
          />
          <div className="tg-input-icon">
            <Icon.Paperclip />
          </div>
          {draft.trim() ? (
            <div className="tg-send" onClick={submit}>
              <Icon.Send />
            </div>
          ) : (
            <div className="tg-input-icon">
              <Icon.Mic />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
