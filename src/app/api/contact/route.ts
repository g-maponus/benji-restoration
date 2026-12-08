import { NextResponse } from "next/server";
import { business } from "@/lib/business";

// Sends contact-form leads by email through Resend (https://resend.com).
// Env vars (set in Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY  required
//   CONTACT_TO      optional, defaults to ian@benjirestoration.com
//   CONTACT_FROM    optional, defaults to "Benji Restoration Website <website@benjirestoration.com>"
//                   (the domain must be verified in Resend; use "onboarding@resend.dev" to test before that)

const MAX = { name: 100, email: 200, phone: 40, type: 60, message: 5000 };

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success for bots.
  if (clean(body.company, 100)) return NextResponse.json({ ok: true });

  const firstName = clean(body.firstName, MAX.name);
  const lastName = clean(body.lastName, MAX.name);
  const email = clean(body.email, MAX.email);
  const phone = clean(body.phone, MAX.phone);
  const projectType = clean(body.projectType, MAX.type);
  const message = clean(body.message, MAX.message);

  if (!firstName || !message || (!email && !phone)) {
    return NextResponse.json({ error: "Please add your name, a way to reach you, and a few words about the project." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is not set; lead not sent", { firstName, email, phone });
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const name = `${firstName} ${lastName}`.trim();
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email || "—"],
    ["Phone", phone || "—"],
    ["Project type", projectType || "—"],
  ];
  const html = `<h2>New project inquiry from the website</h2>
<table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>
<p><b>Project</b></p><p style="white-space:pre-wrap">${esc(message)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Benji Restoration Website <website@benjirestoration.com>",
      to: [process.env.CONTACT_TO || business.email],
      reply_to: email || undefined,
      subject: `New inquiry: ${name}${projectType ? ` (${projectType})` : ""}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
