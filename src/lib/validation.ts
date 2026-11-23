import { z } from "zod";
import { site } from "@/config/site";
import { fromISODate, isClosedOn, slotsForDate } from "@/lib/utils";

export type FormState = {
  status: "idle" | "success" | "demo" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

export const initialFormState: FormState = { status: "idle" };

const phone = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone number")
  .max(24, "Please enter a valid phone number")
  .regex(/^[+()\d\s-]+$/, "Please use digits, spaces and + only");

const name = z.string().trim().min(2, "Please tell us your name").max(80, "Name is too long");
const email = z.string().trim().toLowerCase().email("Please enter a valid email address").max(120);
const optionalText = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters`).optional().default("");

export const reservationSchema = z
  .object({
    name,
    email,
    phone,
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date"),
    time: z.string().regex(/^\d{2}:\d{2}$/, "Please choose a time"),
    guests: z.coerce
      .number({ message: "Please choose your party size" })
      .int()
      .min(1, "At least one guest")
      .max(site.booking.maxPartySize, `For parties over ${site.booking.maxPartySize}, please use a private dining enquiry`),
    occasion: optionalText(60),
    dietary: optionalText(300),
    message: optionalText(800),
  })
  .superRefine((data, ctx) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) return;
    const date = fromISODate(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const max = new Date(today);
    max.setDate(max.getDate() + site.booking.bookingWindowDays);
    if (date < today) ctx.addIssue({ code: "custom", path: ["date"], message: "Please choose a future date" });
    else if (date > max) ctx.addIssue({ code: "custom", path: ["date"], message: `We take bookings up to ${site.booking.bookingWindowDays} days ahead` });
    else if (isClosedOn(date)) ctx.addIssue({ code: "custom", path: ["date"], message: "We are closed on this day" });
    else if (!slotsForDate(date).includes(data.time)) ctx.addIssue({ code: "custom", path: ["time"], message: "Please choose an available time" });
  });

export const enquirySchema = z.object({
  name,
  email,
  phone,
  eventType: z.string().trim().min(2, "Please choose an occasion").max(60),
  eventDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a preferred date")
    .refine((s) => fromISODate(s) >= new Date(new Date().setHours(0, 0, 0, 0)), "Please choose a future date"),
  guests: z.coerce.number({ message: "Please enter a guest count" }).int().min(2, "Minimum 2 guests").max(200, "Please call us for events over 200"),
  budget: optionalText(60),
  message: optionalText(1500),
});

export const newsletterSchema = z.object({ email });

/** Convert zod issues to a flat { field: message } map */
export const toFieldErrors = (error: z.ZodError) => {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
};
