"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Compass } from "lucide-react";
import { cn } from "@/lib/cn";

type Msg = { who: "bot" | "user"; text: string };

const GREETING =
  "Hi! I'm the Northwind assistant 👋 Ask me about our services, pricing, hours, service area, or booking — I'm here 24/7.";

function newSessionId() {
  return "web-" + Math.random().toString(36).slice(2, 10);
}

// XSS-safe minimal Markdown: escape first, then **bold**, *italic*, `code`, links.
function renderMarkdown(raw: string): string {
  const esc = raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc
    .replace(/(https?:\/\/[^\s<]+[^\s<.,);!?])/g, '<a href="$1" target="_blank" rel="noopener noreferrer" class="underline">$1</a>')
    .replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, "$1<em>$2</em>")
    .replace(/`([^`]+?)`/g, '<code class="rounded bg-elevated px-1 py-0.5 text-[0.85em]">$1</code>');
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const sessionId = useRef<string>("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      sessionId.current = window.localStorage.getItem("nw_chat_sid") ?? newSessionId();
      window.localStorage.setItem("nw_chat_sid", sessionId.current);
    }
  }, []);

  useEffect(() => {
    if (open && messages.length === 0) setMessages([{ who: "bot", text: GREETING }]);
    if (open) setTimeout(() => inputRef.current?.focus(), 60);
  }, [open, messages.length]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, sending]);

  async function send() {
    const text = input.trim();
    if (!text || sending) return;
    setInput("");
    setMessages((m) => [...m, { who: "user", text }]);
    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, sessionId: sessionId.current }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { who: "bot", text: data?.reply ?? "Sorry, something went wrong. Please call (555) 010-4729." },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { who: "bot", text: "Sorry, I couldn't reach the server. Please call (555) 010-4729." },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end print:hidden">
      <div
        className={cn(
          "mb-3 w-[min(92vw,380px)] origin-bottom-right overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl transition-all duration-200",
          open ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
        )}
        role="dialog"
        aria-label="Northwind chat assistant"
        aria-hidden={!open}
      >
        <div className="flex items-center gap-3 bg-gradient-to-r from-brand-600 to-brand-500 px-4 py-3 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
            <Compass className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <strong className="block text-sm font-semibold">Northwind Assistant</strong>
            <span className="text-xs text-white/80">Replies instantly · 24/7</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="ml-auto rounded-md p-1 text-white/80 transition hover:bg-white/15 hover:text-white"
            aria-label="Close chat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div ref={scrollRef} className="h-[360px] space-y-3 overflow-y-auto bg-bg/60 px-3 py-4">
          {messages.map((m, i) =>
            m.who === "bot" ? (
              <div key={i} className="flex justify-start">
                <div
                  className="max-w-[84%] whitespace-pre-wrap rounded-2xl border border-line bg-surface-2 px-3.5 py-2 text-sm leading-relaxed text-ink [&_a]:text-brand-300 [&_strong]:font-semibold"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(m.text) }}
                />
              </div>
            ) : (
              <div key={i} className="flex justify-end">
                <div className="max-w-[84%] whitespace-pre-wrap rounded-2xl bg-brand-500 px-3.5 py-2 text-sm leading-relaxed text-white">
                  {m.text}
                </div>
              </div>
            ),
          )}
          {sending && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-line bg-surface-2 px-3.5 py-2 text-sm italic text-ink-faint">
                typing…
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 border-t border-line bg-surface p-2.5">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about services, pricing…"
            className="min-w-0 flex-1 rounded-xl border border-line bg-bg px-3 py-2 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-brand-500"
            aria-label="Type your message"
          />
          <button
            onClick={send}
            disabled={sending || !input.trim()}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500 text-white transition hover:bg-brand-400 disabled:opacity-40"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>

      <button
        onClick={() => setOpen((o) => !o)}
        className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-ember-500 text-white shadow-xl shadow-brand-600/40 transition hover:scale-105"
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
