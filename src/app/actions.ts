"use server";

import { getSupabase } from "@/lib/supabase";
import {
  enquirySchema,
  newsletterSchema,
  reservationSchema,
  toFieldErrors,
  type FormState,
} from "@/lib/validation";

/**
 * SERVER ACTIONS
 * All form submissions are validated on the server. When Supabase is configured
 * (see .env.example + supabase/schema.sql) the data is stored; otherwise the
 * action returns a clear DEMO state and nothing is sent or confirmed.
 *
 * To use a different provider (e.g. an email API or a booking platform's API),
 * replace the `persist` calls below.
 */

const isBot = (fd: FormData) => String(fd.get("company") ?? "").length > 0; // honeypot

async function persist(table: string, row: Record<string, unknown>) {
  const supabase = getSupabase();
  if (!supabase) return "demo" as const;
  const { error } = await supabase.from(table).insert(row);
  if (error) {
    console.error(`[${table}] insert failed`, error.message);
    return "error" as const;
  }
  return "stored" as const;
}

export async function submitReservation(_prev: FormState, fd: FormData): Promise<FormState> {
  if (isBot(fd)) return { status: "error", message: "Something went wrong. Please try again." };
  const parsed = reservationSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: toFieldErrors(parsed.error) };
  }
  const d = parsed.data;
  const result = await persist("reservations", {
    name: d.name,
    email: d.email,
    phone: d.phone,
    reservation_date: d.date,
    reservation_time: d.time,
    guests: d.guests,
    occasion: d.occasion || null,
    dietary: d.dietary || null,
    message: d.message || null,
    status: "requested",
  });

  if (result === "demo")
    return {
      status: "demo",
      message:
        "Demo mode — your details passed validation, but no booking system is connected yet, so this request was NOT sent and no table has been reserved. Please call us to book.",
    };
  if (result === "error")
    return { status: "error", message: "We couldn't send your request just now. Please try again or call us directly." };
  return {
    status: "success",
    message: `Thank you, ${d.name.split(" ")[0]}. Your request has been received — it is not yet confirmed. Our team will email ${d.email} to confirm availability shortly.`,
  };
}

export async function submitEnquiry(_prev: FormState, fd: FormData): Promise<FormState> {
  if (isBot(fd)) return { status: "error", message: "Something went wrong. Please try again." };
  const parsed = enquirySchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: toFieldErrors(parsed.error) };
  }
  const d = parsed.data;
  const result = await persist("private_dining_enquiries", {
    name: d.name,
    email: d.email,
    phone: d.phone,
    event_type: d.eventType,
    event_date: d.eventDate,
    guests: d.guests,
    budget: d.budget || null,
    message: d.message || null,
  });
  if (result === "demo")
    return {
      status: "demo",
      message: "Demo mode — your enquiry passed validation, but no backend is connected yet, so it was NOT sent. Please email or call our events team.",
    };
  if (result === "error") return { status: "error", message: "We couldn't send your enquiry just now. Please try again shortly." };
  return { status: "success", message: "Thank you. Our events team has received your enquiry and will be in touch within one working day." };
}

export async function subscribeNewsletter(_prev: FormState, fd: FormData): Promise<FormState> {
  if (isBot(fd)) return { status: "error", message: "Something went wrong." };
  const parsed = newsletterSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { status: "error", message: "Please enter a valid email address.", fieldErrors: toFieldErrors(parsed.error) };
  const result = await persist("newsletter_subscribers", { email: parsed.data.email });
  if (result === "demo") return { status: "demo", message: "Demo mode — newsletter isn't connected yet, so you were not subscribed." };
  if (result === "error") return { status: "error", message: "You may already be subscribed, or something went wrong." };
  return { status: "success", message: "Welcome to The Sial Kitchen. Look out for our next letter." };
}
