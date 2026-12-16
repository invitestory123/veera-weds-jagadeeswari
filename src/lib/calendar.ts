import type { WeddingEvent } from "@/config";
import { wedding } from "@/config";

/** ISO (with offset) → UTC stamp: 20261206T050500Z */
function toUTCStamp(iso: string): string {
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, "0");
  return (
    d.getUTCFullYear().toString() +
    p(d.getUTCMonth() + 1) +
    p(d.getUTCDate()) +
    "T" +
    p(d.getUTCHours()) +
    p(d.getUTCMinutes()) +
    p(d.getUTCSeconds()) +
    "Z"
  );
}

function eventLocation(ev: WeddingEvent): string {
  return ev.venue || [wedding.venueName, wedding.venueAddress].filter(Boolean).join(", ");
}

export function googleCalendarUrl(ev: WeddingEvent): string {
  const location = eventLocation(ev);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${ev.title} — ${wedding.groomFirst} weds ${wedding.brideFirst}`,
    dates: `${toUTCStamp(ev.startISO)}/${toUTCStamp(ev.endISO)}`,
    details: `${wedding.groom} & ${wedding.bride} — ${ev.title}. ${ev.note ?? ""}`.trim(),
    ...(location ? { location } : {}),
    ctz: "Asia/Kolkata",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Download an .ics file (Apple / Outlook). */
export function downloadIcs(ev: WeddingEvent): void {
  const location = eventLocation(ev).replace(/,/g, "\\,");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MuhurthamMandapam//Wedding//EN",
    "BEGIN:VEVENT",
    `UID:${ev.id}-${Date.now()}@muhurtham-mandapam`,
    `DTSTAMP:${toUTCStamp(new Date().toISOString())}`,
    `DTSTART:${toUTCStamp(ev.startISO)}`,
    `DTEND:${toUTCStamp(ev.endISO)}`,
    `SUMMARY:${ev.title} — ${wedding.groomFirst} weds ${wedding.brideFirst}`,
    `DESCRIPTION:${wedding.groom} & ${wedding.bride} — ${ev.title}`,
    ...(location ? [`LOCATION:${location}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${wedding.groomFirst}-weds-${wedding.brideFirst}-${ev.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function googleMapsUrl(): string {
  if (wedding.mapsUrl) return wedding.mapsUrl;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(wedding.mapsQuery)}`;
}
