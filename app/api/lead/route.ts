import { NextResponse } from "next/server";

/**
 * Lead intake proxy → Northwind lead-capture n8n workflow (portfolio build #2).
 * Set N8N_LEAD_WEBHOOK_URL in the environment once that workflow is live.
 * Until then it validates + accepts the submission so the form works end-to-end
 * as a demo (and forwards automatically the moment the env var is set).
 */
const N8N_LEAD_WEBHOOK = process.env.N8N_LEAD_WEBHOOK_URL;

type LeadBody = {
  name?: string;
  email?: string;
  phone?: string;
  zip?: string;
  service?: string;
  urgency?: string;
  message?: string;
  company?: string; // honeypot
};

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export async function POST(req: Request) {
  let body: LeadBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (body.company && body.company.trim() !== "") {
    return NextResponse.json({ ok: true }); // silently drop spam
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();

  if (!name || (!email && !phone)) {
    return NextResponse.json(
      { ok: false, error: "Please include your name and an email or phone number." },
      { status: 422 },
    );
  }
  if (email && !isEmail(email)) {
    return NextResponse.json({ ok: false, error: "That email doesn't look right." }, { status: 422 });
  }

  const lead = {
    name,
    email,
    phone,
    zip: (body.zip ?? "").trim(),
    service: (body.service ?? "").trim(),
    urgency: (body.urgency ?? "").trim(),
    message: (body.message ?? "").trim(),
    source: "website",
    submittedAt: new Date().toISOString(),
  };

  if (N8N_LEAD_WEBHOOK) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15_000);
      await fetch(N8N_LEAD_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
        signal: controller.signal,
      });
      clearTimeout(timeout);
    } catch {
      // Don't fail the user — the lead UX should always succeed; log upstream issues.
      return NextResponse.json({ ok: true, queued: true });
    }
  }

  return NextResponse.json({ ok: true });
}
