import { NextResponse } from "next/server";
import { BOOKING_DAYS_AHEAD, SLOT_HOURS, slotIso } from "@/lib/talk";

export const runtime = "nodejs";

// shortcut: in-memory limiter resets per serverless instance, swap for a shared store if abused.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (b.website) return NextResponse.json({ ok: true }); // honeypot: bots fill this, pretend success

  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const name = str(b.name, 80);
  const email = str(b.email, 120);
  const whatsapp = str(b.whatsapp, 25);
  const note = str(b.note, 600);
  const date = str(b.date, 10);
  const hour = Number(b.hour);
  const tz = str(b.timezone, 60);

  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  if (whatsapp && !/^\+?[0-9 ()-]{7,20}$/.test(whatsapp)) return NextResponse.json({ error: "Please enter a valid WhatsApp number." }, { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !SLOT_HOURS.includes(hour)) return NextResponse.json({ error: "Please pick a date and time." }, { status: 400 });
  const when = new Date(slotIso(date, hour));
  const msAhead = when.getTime() - Date.now();
  if (Number.isNaN(when.getTime()) || msAhead < 0 || msAhead > BOOKING_DAYS_AHEAD * 86400_000 + 86400_000)
    return NextResponse.json({ error: "That slot is not available. Pick another." }, { status: 400 });

  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });

  const ist = when.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "Booking is not set up yet. Please email me directly." }, { status: 503 });
  // Resend's free test sender only delivers to the email the Resend account was created with.
  const to = process.env.TALK_TO_EMAIL || "sarathy2319@gmail.com"; // the contact email already public on the site
  const wa = whatsapp.replace(/[^\d]/g, "");
  const esc = (v: string) => v.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);
  const text = [`New "Let's talk" request`, "", `When: ${ist} IST`, tz && `Visitor timezone: ${tz}`, `Name: ${name}`, `Email: ${email}`, `WhatsApp: ${whatsapp || "not given"}`, note && `Note: ${note}`].filter(Boolean).join("\n");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#0E1330">
<h2 style="margin:0 0 12px">New "Let's talk" request</h2>
<p><b>When:</b> ${esc(ist)} IST${tz ? `<br><small>Visitor timezone: ${esc(tz)}</small>` : ""}</p>
<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> <a href="mailto:${esc(email)}">${esc(email)}</a><br><b>WhatsApp:</b> ${whatsapp ? `<a href="https://wa.me/${wa}">${esc(whatsapp)}</a>` : "not given"}</p>
${note ? `<p><b>Note:</b><br>${esc(note).replace(/\n/g, "<br>")}</p>` : ""}</div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.TALK_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Let's talk: ${name} · ${ist}`,
      text,
      html,
    }),
  });
  if (!res.ok) {
    console.error("talk: email provider error", res.status, await res.text());
    return NextResponse.json({ error: "Could not send right now. Please try again or email me." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
