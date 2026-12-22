"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Check } from "lucide-react";
import { useTalkStore } from "@/store/useTalkStore";
import { BOOKING_DAYS_AHEAD, SLOT_HOURS, slotIso } from "@/lib/talk";

const pad = (n: number) => String(n).padStart(2, "0");
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const hourLabel = (h: number) => `${h % 12 || 12}:00 ${h < 12 ? "AM" : "PM"}`;
const field =
  "w-full rounded-xl border border-[#DCDFEC] bg-white px-3.5 py-2.5 text-sm text-[#0E1330] placeholder:text-[#55597A]/70 focus:outline-none focus:border-[#3B3BFF] focus:ring-2 focus:ring-[#3B3BFF]/15";

function istToday(now: number) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now); // YYYY-MM-DD
}
function addDays(day: string, n: number) {
  const [y, m, d] = day.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
}

function TalkDialog({ onClose }: { onClose: () => void }) {
  const [now] = useState(() => Date.now());
  const today = istToday(now);
  const last = addDays(today, BOOKING_DAYS_AHEAD);
  const [ty, tm] = today.split("-").map(Number);
  const [view, setView] = useState({ y: ty, m: tm - 1 });
  const [date, setDate] = useState("");
  const [hour, setHour] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", whatsapp: "", note: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const first = useRef<HTMLButtonElement>(null);

  const slotsFor = (day: string) => SLOT_HOURS.filter((h) => new Date(slotIso(day, h)).getTime() > now + 3600_000);
  const dayOk = (day: string) => day >= today && day <= last && slotsFor(day).length > 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    first.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const lead = new Date(Date.UTC(view.y, view.m, 1)).getUTCDay();
  const count = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => `${view.y}-${pad(view.m + 1)}-${pad(i + 1)}`)];
  const canPrev = view.y > ty || view.m > tm - 1;
  const canNext = `${view.y}-${pad(view.m + 1)}-28` < last;
  const shift = (d: number) => setView(({ y, m }) => { const t = new Date(Date.UTC(y, m + d, 1)); return { y: t.getUTCFullYear(), m: t.getUTCMonth() }; });

  const when = date && hour !== null ? new Date(slotIso(date, hour)) : null;
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const summary = when
    ? `${when.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "short" })} · ${hourLabel(hour!)} IST` +
      (tz !== "Asia/Kolkata" ? ` (your time: ${when.toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" })})` : "")
    : "";
  const ready = Boolean(when && form.name.trim() && /^\S+@\S+\.\S+$/.test(form.email.trim()));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready || status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/talk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, date, hour, timezone: tz }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("idle");
    }
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const label = "block font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-2";

  return (
    <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center bg-[#0E1330]/55 backdrop-blur-sm sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="talk-title" className="relative w-full sm:max-w-lg max-h-[94dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#F5F6FA] border border-[#DCDFEC] shadow-[0_30px_80px_rgba(14,19,48,0.35)]">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#F5F6FA]/95 backdrop-blur px-5 sm:px-6 pt-5 pb-3 border-b border-[#DCDFEC]">
          <div>
            <h2 id="talk-title" className="font-display text-2xl font-bold tracking-tight text-[#0E1330]">Let&apos;s talk</h2>
            <p className="text-sm text-[#55597A]">Pick a day and time. I&apos;ll confirm by email.</p>
          </div>
          <button ref={first} type="button" onClick={onClose} aria-label="Close" className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DCDFEC] bg-white text-[#0E1330] hover:border-[#3B3BFF] hover:text-[#3B3BFF] transition-colors">
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {status === "done" ? (
          <div className="px-6 py-12 text-center">
            <div className="mx-auto mb-4 inline-flex w-12 h-12 items-center justify-center rounded-full bg-[#D6F25B] text-[#0E1330]"><Check className="w-6 h-6" aria-hidden="true" /></div>
            <h3 className="font-display text-xl font-bold text-[#0E1330]">Request sent</h3>
            <p className="mt-2 text-sm text-[#3A3F60]">{summary}</p>
            <p className="mt-2 text-sm text-[#55597A]">I&apos;ll reply to {form.email.trim()}{form.whatsapp.trim() ? " and on WhatsApp" : ""} to confirm.</p>
            <button type="button" onClick={onClose} className="mt-6 rounded-full bg-[#0E1330] text-white hover:bg-[#3B3BFF] transition-colors px-6 py-2.5 text-sm font-medium">Close</button>
          </div>
        ) : (
          <form onSubmit={submit} className="px-5 sm:px-6 py-5 space-y-6">
            <section>
              <span className={label}>1 · Pick a day</span>
              <div className="rounded-2xl bg-white border border-[#DCDFEC] p-3">
                <div className="flex items-center justify-between pb-2">
                  <button type="button" onClick={() => shift(-1)} disabled={!canPrev} aria-label="Previous month" className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-[#F5F6FA] disabled:opacity-30"><ChevronLeft className="w-4 h-4" /></button>
                  <span className="text-sm font-semibold text-[#0E1330]">{MONTHS[view.m]} {view.y}</span>
                  <button type="button" onClick={() => shift(1)} disabled={!canNext} aria-label="Next month" className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-[#F5F6FA] disabled:opacity-30"><ChevronRight className="w-4 h-4" /></button>
                </div>
                <div className="grid grid-cols-7 text-center font-mono text-[10px] uppercase text-[#55597A] pb-1">
                  {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <span key={i}>{d}</span>)}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {cells.map((day, i) => day === null ? <span key={`b${i}`} /> : (
                    <button key={day} type="button" disabled={!dayOk(day)} onClick={() => { setDate(day); setHour(null); }} aria-pressed={date === day}
                      className={`aspect-square rounded-xl text-sm transition-colors ${date === day ? "bg-[#3B3BFF] text-white font-semibold" : day === today ? "border border-[#3B3BFF]/40 text-[#0E1330] hover:bg-[#3B3BFF]/10" : "text-[#0E1330] hover:bg-[#3B3BFF]/10"} disabled:text-[#55597A]/35 disabled:hover:bg-transparent disabled:cursor-not-allowed`}>
                      {Number(day.slice(8))}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <span className={label}>2 · Pick a time <span className="normal-case tracking-normal">(India time, IST)</span></span>
              {date ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {slotsFor(date).map((h) => (
                    <button key={h} type="button" onClick={() => setHour(h)} aria-pressed={hour === h}
                      className={`rounded-xl border px-2 py-2.5 text-sm transition-colors ${hour === h ? "bg-[#3B3BFF] border-[#3B3BFF] text-white font-semibold" : "bg-white border-[#DCDFEC] text-[#0E1330] hover:border-[#3B3BFF]"}`}>
                      {hourLabel(h)}
                    </button>
                  ))}
                </div>
              ) : <p className="text-sm text-[#55597A]">Choose a day first.</p>}
              {summary && <p className="mt-3 rounded-xl bg-[#D6F25B]/60 px-3.5 py-2 text-sm font-medium text-[#0E1330]">{summary}</p>}
            </section>

            <section className="space-y-3">
              <span className={label}>3 · Your details</span>
              <input className={field} placeholder="Your name" autoComplete="name" required maxLength={80} value={form.name} onChange={set("name")} />
              <input className={field} type="email" placeholder="Email" autoComplete="email" required maxLength={120} value={form.email} onChange={set("email")} />
              <div>
                <input className={field} type="tel" placeholder="WhatsApp number, e.g. +91 98765 43210" autoComplete="tel" maxLength={25} value={form.whatsapp} onChange={set("whatsapp")} />
                <p className="mt-1.5 text-xs text-[#55597A]">Optional, but recommended: it&apos;s the fastest way for me to confirm the time.</p>
              </div>
              <textarea className={`${field} resize-none`} rows={3} placeholder="What would you like to talk about? (optional)" maxLength={600} value={form.note} onChange={set("note")} />
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website} onChange={set("website")} />
            </section>

            {error && <p role="alert" className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={!ready || status === "sending"} className="w-full rounded-full bg-[#3B3BFF] text-white hover:bg-[#0E1330] transition-colors px-6 py-3.5 text-sm font-semibold disabled:bg-[#3B3BFF]/35 disabled:cursor-not-allowed">
              {status === "sending" ? "Sending…" : "Let\u2019s talk"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function TalkModal() {
  const open = useTalkStore((s) => s.open);
  const setOpen = useTalkStore((s) => s.setOpen);
  return open ? <TalkDialog onClose={() => setOpen(false)} /> : null;
}
