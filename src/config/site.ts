/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MEHFIL — CENTRAL SITE CONFIGURATION
 *  Change the restaurant name, contact details, opening hours, links and
 *  booking provider here. Every page, the footer, SEO metadata and structured
 *  data read from this single file.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type DayHours = { day: string; short: string; open: string | null; close: string | null };

export const site = {
  /** Brand */
  name: "Star Of India",
  descriptor: "An Indian Dining Experience",
  /** Word used in the decorative script logo flourish */
  scriptWord: "Star Of India",
  tagline: "India, Served Beautifully.",
  closingLine: "Come Hungry. Leave with a Story.",
  description:
    "Star Of India is a contemporary Indian dining room celebrating timeless traditions, extraordinary flavours and the art of Indian hospitality. Reserve your table for an evening to remember.",
  /** Public URL — override with NEXT_PUBLIC_SITE_URL in production */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.starofindia-restaurant.com",
  locale: "en_GB",
  currency: "GBP",
  currencySymbol: "£",

  /** Contact — replace these placeholders with the real details */
  contact: {
    streetAddress: "12 Placeholder Lane",
    locality: "London",
    region: "Greater London",
    postalCode: "W1 0AA",
    country: "GB",
    phone: "+44 20 0000 0000",
    phoneDisplay: "+44 (0)20 0000 0000",
    email: "hello@starofindia-restaurant.com",
    eventsEmail: "events@starofindia-restaurant.com",
    /** Used for the embedded map and the "Get Directions" button */
    mapQuery: "Soho, London",
    geo: { latitude: 51.5136, longitude: -0.1365 },
  },

  /** Opening hours (24h). Use null for closed days. */
  hours: [
    { day: "Monday", short: "Mon", open: null, close: null },
    { day: "Tuesday", short: "Tue", open: "17:30", close: "22:30" },
    { day: "Wednesday", short: "Wed", open: "17:30", close: "22:30" },
    { day: "Thursday", short: "Thu", open: "17:30", close: "22:30" },
    { day: "Friday", short: "Fri", open: "12:00", close: "23:00" },
    { day: "Saturday", short: "Sat", open: "12:00", close: "23:00" },
    { day: "Sunday", short: "Sun", open: "12:00", close: "21:30" },
  ] satisfies DayHours[],

  /** Reservations */
  booking: {
    /**
     * Paste a booking provider URL (OpenTable, SevenRooms, ResDiary, Tock…)
     * to send every "Reserve" button there instead of the built-in form.
     */
    externalUrl: "",
    maxPartySize: 12,
    /** Minutes between bookable time slots */
    slotInterval: 30,
    /** Last seating is this many minutes before closing */
    lastSeatingBeforeClose: 90,
    /** How many days ahead guests may book */
    bookingWindowDays: 90,
  },

  /** Online ordering — leave empty to route the button to the contact page */
  orderOnlineUrl: "",

  /** Downloadable menu — drop a PDF in /public/menu and set the path, e.g. "/menu/mehfil-menu.pdf" */
  menuPdf: "",

  social: {
    instagram: "https://www.instagram.com/",
    instagramHandle: "@starofindia.dining",
    facebook: "https://www.facebook.com/",
    tiktok: "",
  },

  /**
   * Reviews — only fill these in with GENUINE, verifiable figures.
   * When null, no rating is shown anywhere on the site or in structured data.
   */
  reviews: {
    aggregate: null as null | { ratingValue: number; reviewCount: number; source: string },
    /** Link where guests can leave a review (e.g. your Google Business profile) */
    leaveReviewUrl: "",
  },

  priceRange: "££",
  servesCuisine: ["Indian", "North Indian", "Mughlai", "Hyderabadi"],
} as const;

export const navigation = [
  { label: "Home", href: "/", image: "hero-feast" },
  { label: "Our Story", href: "/story", image: "chef-tadka" },
  { label: "The Menu", href: "/menu", image: "dish-butter-chicken" },
  { label: "Our Experience", href: "/experience", image: "interior-arches" },
  { label: "Gallery", href: "/gallery", image: "spices-brass" },
  { label: "Private Dining", href: "/private-dining", image: "interior-table" },
  { label: "Contact", href: "/contact", image: "interior-lighting" },
] as const;

/** Resolved CTA destinations (respecting optional external providers) */
export const reserveHref = site.booking.externalUrl || "/reservations";
export const orderHref = site.orderOnlineUrl || "/contact#order";
export const isExternal = (href: string) => /^https?:\/\//.test(href);

export const fullAddress = [site.contact.streetAddress, site.contact.locality, site.contact.postalCode].join(", ");
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  site.contact.mapQuery,
)}`;
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(site.contact.mapQuery)}&z=15&output=embed`;
