"use client";

import { useActionState, useMemo, useState } from "react";
import { site } from "@/config/site";
import { submitReservation } from "@/app/actions";
import { initialFormState } from "@/lib/validation";
import {
  displayTime,
  fromISODate,
  isClosedOn,
  slotsForDate,
  toISODate,
  cn,
} from "@/lib/utils";
import { RevealText } from "@/components/motion/RevealText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Lotus, Rosette, ArchOutline } from "@/components/art/Illustrations";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const OCCASIONS = [
  "Evening Dining",
  "Birthday",
  "Anniversary",
  "Romantic Dinner",
  "Business Dinner",
  "Family Gathering",
];

function firstOpenDate(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  for (let i = 0; i < 14; i++) {
    const candidate = new Date(d);
    candidate.setDate(d.getDate() + i);
    if (!isClosedOn(candidate) && slotsForDate(candidate).length > 0) return candidate;
  }
  return d;
}

/**
 * SECTION 16 — TABLE RESERVATION SYSTEM
 * - Interactive custom calendar styled in the Mehfil brand palette
 * - Live opening-hours slot generator (respects closed days & last seating)
 * - Party size, occasion, dietary requirements and notes
 * - Server-side Zod validation via `submitReservation`
 * - Honest demo-mode banner when no live booking provider or Supabase backend
 *   is configured (never claims a fake confirmed reservation).
 */
export function ReservationSection() {
  const initialDate = useMemo(() => firstOpenDate(), []);
  const [selectedISO, setSelectedISO] = useState<string>(() => toISODate(initialDate));
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>(() => ({
    year: initialDate.getFullYear(),
    month: initialDate.getMonth(),
  }));

  const selectedDate = useMemo(() => fromISODate(selectedISO), [selectedISO]);
  const availableSlots = useMemo(() => slotsForDate(selectedDate), [selectedDate]);
  const [selectedTime, setSelectedTime] = useState<string>(() => availableSlots[2] ?? availableSlots[0] ?? "19:00");
  const [guests, setGuests] = useState<number>(2);

  const [state, action, pending] = useActionState(submitReservation, initialFormState);

  // Build calendar cells for current viewMonth (Monday-first)
  const calendarDays = useMemo(() => {
    const first = new Date(viewMonth.year, viewMonth.month, 1);
    const offset = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(viewMonth.year, viewMonth.month + 1, 0).getDate();

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const maxDate = new Date(today);
    maxDate.setDate(today.getDate() + site.booking.bookingWindowDays);

    const cells: (null | { iso: string; day: number; disabled: boolean; closed: boolean })[] = [];
    for (let i = 0; i < offset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(viewMonth.year, viewMonth.month, d);
      const iso = toISODate(dt);
      const closed = isClosedOn(dt);
      const outOfRange = dt < today || dt > maxDate;
      cells.push({ iso, day: d, disabled: closed || outOfRange, closed });
    }
    return cells;
  }, [viewMonth]);

  const changeDate = (iso: string) => {
    setSelectedISO(iso);
    const slots = slotsForDate(fromISODate(iso));
    if (slots.length && !slots.includes(selectedTime)) {
      setSelectedTime(slots[Math.min(2, slots.length - 1)]);
    }
  };

  const prevMonth = () =>
    setViewMonth((m) => (m.month === 0 ? { year: m.year - 1, month: 11 } : { year: m.year, month: m.month - 1 }));
  const nextMonth = () =>
    setViewMonth((m) => (m.month === 11 ? { year: m.year + 1, month: 0 } : { year: m.year, month: m.month + 1 }));

  return (
    <section
      id="reservations"
      aria-labelledby="reservation-heading"
      className="relative overflow-hidden bg-cocoa py-24 text-cream sm:py-32 lg:py-40"
    >
      <div className="grain-local" />
      <Rosette className="pointer-events-none absolute -right-32 -top-32 h-[440px] w-[440px] text-cream/6" />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-cream/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow mb-3 text-ember">Chapter 07 · Table Reservations</p>
            <RevealText as="h2" id="reservation-heading" className="display-lg text-cream">
              A Seat at Our Table.
            </RevealText>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-cream/75">
            Select your evening, party size and preferred seating below. For parties larger than{" "}
            {site.booking.maxPartySize}, please use our{" "}
            <a href="/private-dining#enquiry" className="text-ember underline">
              private dining desk
            </a>
            .
          </p>
        </div>

        {/* Transparent demo notice */}
        <div className="mt-8 flex items-start gap-3 border border-ember/45 bg-cocoa-deep/80 px-5 py-3.5 text-xs text-cream/85">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
          <p>
            <strong className="font-semibold uppercase tracking-wider text-ember">Interactive Reservation Interface:</strong>{" "}
            All fields and opening-hour slots are validated on the server. Until a live booking provider or Supabase database is connected in{" "}
            <code className="text-cream">.env.local</code>, submissions clearly identify as a demo and never display a fake confirmed reservation.
          </p>
        </div>

        <form action={action} noValidate className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <input type="hidden" name="date" value={selectedISO} />
          <input type="hidden" name="time" value={selectedTime} />
          <input type="hidden" name="guests" value={guests} />

          {/* Left: Custom Brand-Styled Calendar & Time Slot Picker */}
          <div className="relative border border-cream/20 bg-cocoa-deep/75 p-6 sm:p-8 lg:col-span-5">
            <ArchOutline
              className="pointer-events-none absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] text-cream/10"
              strokeWidth={0.8}
              preserveAspectRatio="none"
            />

            <div className="relative z-10">
              {/* Party size selector */}
              <div>
                <span className="eyebrow block text-[0.6rem] text-ember">01 · Number of Guests</span>
                <div className="mt-3 grid grid-cols-6 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setGuests(n)}
                      aria-pressed={guests === n}
                      className={cn(
                        "py-2 text-xs font-semibold transition-colors",
                        guests === n
                          ? "bg-cherry text-cream"
                          : "border border-cream/20 text-cream/80 hover:border-ember hover:text-cream",
                      )}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calendar header */}
              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-[0.6rem] text-ember">02 · Choose Date</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prevMonth}
                      aria-label="Previous month"
                      className="flex h-8 w-8 items-center justify-center border border-cream/25 text-cream hover:border-ember"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="min-w-[130px] text-center font-serif text-lg text-cream">
                      {MONTHS[viewMonth.month]} {viewMonth.year}
                    </span>
                    <button
                      type="button"
                      onClick={nextMonth}
                      aria-label="Next month"
                      className="flex h-8 w-8 items-center justify-center border border-cream/25 text-cream hover:border-ember"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Weekday labels */}
                <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[0.6rem] uppercase tracking-widest text-cream/55">
                  {WEEKDAYS.map((w) => (
                    <span key={w} className="py-1">
                      {w}
                    </span>
                  ))}
                </div>

                {/* Calendar days grid */}
                <div className="mt-1 grid grid-cols-7 gap-1">
                  {calendarDays.map((cell, i) => {
                    if (!cell) return <span key={`empty-${i}`} />;
                    const selected = cell.iso === selectedISO;
                    return (
                      <button
                        key={cell.iso}
                        type="button"
                        disabled={cell.disabled}
                        onClick={() => changeDate(cell.iso)}
                        aria-label={`${cell.iso}${cell.closed ? " (Closed)" : ""}`}
                        aria-pressed={selected}
                        className={cn(
                          "aspect-square text-xs transition-colors",
                          selected
                            ? "bg-cherry font-semibold text-cream ring-1 ring-ember"
                            : cell.disabled
                              ? "cursor-not-allowed text-cream/25 line-through"
                              : "border border-cream/10 text-cream hover:border-ember hover:bg-cherry/30",
                        )}
                      >
                        {cell.day}
                      </button>
                    );
                  })}
                </div>
                {state.fieldErrors?.date ? (
                  <p className="mt-2 text-xs text-ember">{state.fieldErrors.date}</p>
                ) : null}
              </div>

              {/* Time slots */}
              <div className="mt-8">
                <span className="eyebrow block text-[0.6rem] text-ember">
                  03 · Preferred Seating ({selectedISO})
                </span>
                {availableSlots.length ? (
                  <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {availableSlots.map((slot) => {
                      const active = slot === selectedTime;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          aria-pressed={active}
                          className={cn(
                            "py-2 text-xs transition-colors",
                            active
                              ? "bg-ember font-semibold text-cream"
                              : "border border-cream/20 text-cream/85 hover:border-ember",
                          )}
                        >
                          {displayTime(slot)}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-ember">
                    We are closed on Mondays. Please choose another day.
                  </p>
                )}
                {state.fieldErrors?.time ? (
                  <p className="mt-2 text-xs text-ember">{state.fieldErrors.time}</p>
                ) : null}
              </div>
            </div>
          </div>

          {/* Right: Guest Details Form */}
          <div className="flex flex-col justify-between border border-cream/20 bg-cocoa-deep/45 p-6 sm:p-10 lg:col-span-7">
            <div className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-cream/15 pb-4">
                <span className="eyebrow text-ember">04 · Guest Details</span>
                <span className="font-serif text-lg italic text-cream">
                  {guests} {guests === 1 ? "Guest" : "Guests"} · {selectedISO} at {displayTime(selectedTime)}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="res-name" className="eyebrow block text-[0.6rem] text-cream/75">
                    Guest Name *
                  </label>
                  <input
                    id="res-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Priya Kapoor"
                    aria-invalid={Boolean(state.fieldErrors?.name)}
                    className="field text-cream"
                  />
                  {state.fieldErrors?.name ? (
                    <p className="mt-1 text-xs text-ember">{state.fieldErrors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="res-email" className="eyebrow block text-[0.6rem] text-cream/75">
                    Email Address *
                  </label>
                  <input
                    id="res-email"
                    name="email"
                    type="email"
                    required
                    placeholder="priya@domain.com"
                    aria-invalid={Boolean(state.fieldErrors?.email)}
                    className="field text-cream"
                  />
                  {state.fieldErrors?.email ? (
                    <p className="mt-1 text-xs text-ember">{state.fieldErrors.email}</p>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="res-phone" className="eyebrow block text-[0.6rem] text-cream/75">
                    Phone Number *
                  </label>
                  <input
                    id="res-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+44 7700 900000"
                    aria-invalid={Boolean(state.fieldErrors?.phone)}
                    className="field text-cream"
                  />
                  {state.fieldErrors?.phone ? (
                    <p className="mt-1 text-xs text-ember">{state.fieldErrors.phone}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="res-occasion" className="eyebrow block text-[0.6rem] text-cream/75">
                    Special Occasion
                  </label>
                  <select id="res-occasion" name="occasion" defaultValue="Evening Dining" className="field text-cream">
                    {OCCASIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="res-dietary" className="eyebrow block text-[0.6rem] text-cream/75">
                  Dietary Requirements or Allergies
                </label>
                <input
                  id="res-dietary"
                  name="dietary"
                  type="text"
                  placeholder="e.g. Vegetarian, nut allergy, gluten-free, Jain…"
                  className="field text-cream"
                />
              </div>

              <div>
                <label htmlFor="res-message" className="eyebrow block text-[0.6rem] text-cream/75">
                  Additional Notes for the Maître D’
                </label>
                <textarea
                  id="res-message"
                  name="message"
                  rows={2}
                  placeholder="Booth preference, highchair, surprise dessert candle…"
                  className="field text-cream"
                />
              </div>
            </div>

            {state.message ? (
              <div
                role="status"
                className={cn(
                  "mt-6 border p-4 text-xs leading-relaxed",
                  state.status === "error"
                    ? "border-ember bg-cherry-deep/80 text-cream"
                    : "border-ember/70 bg-cocoa-deep text-cream",
                )}
              >
                {state.message}
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-6">
              <div className="flex items-center gap-3">
                <Lotus className="h-7 w-12 text-ember" />
                <span className="text-xs text-cream/70">
                  Prefer to book by telephone? Call{" "}
                  <a href={`tel:${site.contact.phone}`} className="text-cream underline">
                    {site.contact.phoneDisplay}
                  </a>
                </span>
              </div>

              <MagneticButton type="submit" disabled={pending} variant="primary">
                {pending ? "Validating Request…" : "Request Table Reservation"}
              </MagneticButton>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
