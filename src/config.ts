// ─────────────────────────────────────────────────────────────
// TEMPLATE CONTRACT — Kalyana Mandapam (South Indian)
// Swap these values per customer. Nothing else needs to change.
// ─────────────────────────────────────────────────────────────

export interface WeddingEvent {
  id: string;
  title: string;
  telugu: string;
  dateLabel: string;
  timeLabel: string;
  startISO: string; // with +05:30 offset
  endISO: string;
  note?: string;
  icon: "flower" | "hands" | "fire" | "sparkles";
}

export interface WeddingDetails {
  groom: string;
  bride: string;
  groomFirst: string;
  brideFirst: string;
  hashtag: string;
  blessing: string;
  occasionTelugu: string;
  occasionLabel: string;
  weekdayLabel: string;
  dateLabel: string;
  muhurthamTimeLabel: string;
  muhurthamISO: string;
  venueName: string;
  venueLine1: string;
  venueLine2: string;
  venueAddress: string;
  mapsQuery: string;
  osmEmbed: string;
  groomFamily: string;
  brideFamily: string;
  inviteLine1: string;
  inviteLine2: string;
}

export const wedding: WeddingDetails = {
  groom: "Veera Venkata Siva Sai Girish",
  bride: "Jagadeeswari",
  groomFirst: "Girish",
  brideFirst: "Jagadeeswari",
  hashtag: "#GirishWedsJagadeeswari",
  blessing: "॥ శ్రీ మహాగణాధిపతయే నమః ॥",
  occasionTelugu: "శుభ ముహూర్తం",
  occasionLabel: "Wedding Muhurtham",

  weekdayLabel: "Wednesday",
  dateLabel: "December 30th, 2026",
  muhurthamTimeLabel: "Early Hours · 3:00 AM",
  muhurthamISO: "2026-12-30T03:00:00+05:30",

  // Add venue details below when finalized
  venueName: "",
  venueLine1: "",
  venueLine2: "",
  venueAddress: "",
  mapsQuery: "",
  osmEmbed: "",

  // Add family names below when finalized
  groomFamily: "",
  brideFamily: "",
  inviteLine1: "With the divine blessings of Lord Ganesha and our elders,",
  inviteLine2:
    "we joyfully invite you and your family to the wedding muhurtham and celebrations of our beloved children. Your presence is the greatest gift — please come, bless the couple, and celebrate with us.",
};

export const events: WeddingEvent[] = [
  {
    id: "pelli-koduku",
    title: "Pelli Koduku",
    telugu: "పెళ్లి కొడుకు",
    dateLabel: "Thursday, 24th December 2026",
    timeLabel: "Morning Ceremony",
    startISO: "2026-12-24T09:00:00+05:30",
    endISO: "2026-12-24T12:00:00+05:30",
    note: "Blessing the groom with turmeric, sandalwood, and sacred rituals.",
    icon: "hands",
  },
  {
    id: "haldi",
    title: "Haldi",
    telugu: "హల్దీ వేడుక",
    dateLabel: "Sunday, 27th December 2026",
    timeLabel: "10:00 AM",
    startISO: "2026-12-27T10:00:00+05:30",
    endISO: "2026-12-27T13:00:00+05:30",
    note: "A vibrant morning of turmeric, blessings, and joyful celebrations.",
    icon: "flower",
  },
  {
    id: "reception",
    title: "Reception",
    telugu: "రిసెప్షన్",
    dateLabel: "Tuesday, 29th December 2026",
    timeLabel: "Evening",
    startISO: "2026-12-29T19:00:00+05:30",
    endISO: "2026-12-29T22:30:00+05:30",
    note: "An evening of warm wishes, dinner, and celebration with family and friends.",
    icon: "sparkles",
  },
  {
    id: "muhurtham",
    title: "Muhurtham",
    telugu: "శుభ ముహూర్తం",
    dateLabel: "Wednesday, 30th December 2026",
    timeLabel: "3:00 AM (Early Hours)",
    startISO: "2026-12-30T03:00:00+05:30",
    endISO: "2026-12-30T05:30:00+05:30",
    note: "The sacred wedding ceremony in the early hours of Wednesday morning.",
    icon: "fire",
  },
];

export const mainEvent: WeddingEvent =
  events.find((ev) => ev.id === "muhurtham") ?? events[events.length - 1];
