import { NextResponse } from "next/server";

/**
 * Chat proxy → live Northwind n8n RAG workflow. Keeps the n8n URL server-side.
 * Override with N8N_CHAT_WEBHOOK_URL in the environment (Vercel).
 */
const N8N_WEBHOOK =
  process.env.N8N_CHAT_WEBHOOK_URL ??
  "https://n8n.srv1193790.hstgr.cloud/webhook/chat-northwind";

const MAX_MESSAGE_LEN = 1000;

export async function POST(req: Request) {
  let payload: { message?: unknown; sessionId?: unknown };
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const sessionId =
    typeof payload.sessionId === "string" && payload.sessionId.trim()
      ? payload.sessionId.trim().slice(0, 64)
      : "web";

  if (!message) return NextResponse.json({ error: "Message is required" }, { status: 400 });
  if (message.length > MAX_MESSAGE_LEN) return NextResponse.json({ error: "Message too long" }, { status: 413 });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);
  try {
    const res = await fetch(N8N_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, sessionId }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`Upstream ${res.status}`);
    const data = await res.json();
    return NextResponse.json({
      reply:
        typeof data?.reply === "string"
          ? data.reply
          : "Sorry, I couldn't process that. Please call (555) 010-4729.",
      escalate: Boolean(data?.escalate),
    });
  } catch {
    return NextResponse.json(
      {
        reply: "Sorry, I'm having trouble right now. Please call us at (555) 010-4729 and our team will help right away.",
        escalate: true,
      },
      { status: 200 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
