import { site } from "@/config/site";

export const formatPrice = (value: number) =>
  `${site.currencySymbol}${Number.isInteger(value) ? value : value.toFixed(2)}`;

const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const toTime = (mins: number) => `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;

/** 12h display, e.g. "17:30" → "5:30 pm" */
export const displayTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
};

/** Hours for a JS date (0 = Sunday) */
export const hoursForDate = (date: Date) => {
  const idx = (date.getDay() + 6) % 7; // config starts Monday
  return site.hours[idx];
};

/** Bookable time slots for a given date, based on opening hours. */
export const slotsForDate = (date: Date): string[] => {
  const h = hoursForDate(date);
  if (!h.open || !h.close) return [];
  const start = toMinutes(h.open);
  const end = toMinutes(h.close) - site.booking.lastSeatingBeforeClose;
  const slots: string[] = [];
  for (let t = start; t <= end; t += site.booking.slotInterval) slots.push(toTime(t));
  return slots;
};

export const isClosedOn = (date: Date) => {
  const h = hoursForDate(date);
  return !h.open || !h.close;
};

/** yyyy-mm-dd in local time */
export const toISODate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const fromISODate = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

/** Groups consecutive days with identical hours: "Tue – Thu · 5:30 pm – 10:30 pm" */
export const groupedHours = () => {
  const groups: { days: string; time: string }[] = [];
  let i = 0;
  const list = site.hours;
  while (i < list.length) {
    let j = i;
    while (j + 1 < list.length && list[j + 1].open === list[i].open && list[j + 1].close === list[i].close) j++;
    const days = i === j ? list[i].short : `${list[i].short} – ${list[j].short}`;
    const time = list[i].open && list[i].close ? `${displayTime(list[i].open!)} – ${displayTime(list[i].close!)}` : "Closed";
    groups.push({ days, time });
    i = j + 1;
  }
  return groups;
};

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
