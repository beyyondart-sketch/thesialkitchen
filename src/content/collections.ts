import type { ImageKey } from "./images";

/** GALLERY — order and layout of the editorial masonry. `span` controls the shape. */
export type GalleryItem = { image: ImageKey; caption: string; category: "Food" | "Interiors" | "Kitchen" | "Ingredients" | "Gatherings"; span: "tall" | "wide" | "square" };

export const gallery: GalleryItem[] = [
  { image: "hero-feast", caption: "The Sial Kitchen table", category: "Food", span: "wide" },
  { image: "interior-lighting", caption: "Lantern light", category: "Interiors", span: "tall" },
  { image: "chef-tadka", caption: "The tadka moment", category: "Kitchen", span: "tall" },
  { image: "dish-butter-chicken", caption: "Delhi butter chicken", category: "Food", span: "square" },
  { image: "interior-arches", caption: "Beneath the arches", category: "Interiors", span: "wide" },
  { image: "spices-brass", caption: "The morning spice box", category: "Ingredients", span: "tall" },
  { image: "dish-tandoori-chicken", caption: "From the tandoor", category: "Food", span: "square" },
  { image: "friends-dining", caption: "A table full of stories", category: "Gatherings", span: "wide" },
  { image: "dish-rogan-josh", caption: "Kashmiri rogan josh", category: "Food", span: "tall" },
  { image: "chef-tandoor", caption: "480°C of clay and fire", category: "Kitchen", span: "wide" },
  { image: "dish-garlic-naan", caption: "Garlic butter naan", category: "Food", span: "square" },
  { image: "interior-table", caption: "Set for celebration", category: "Interiors", span: "wide" },
  { image: "dish-paneer-tikka", caption: "Paneer tikka", category: "Food", span: "tall" },
];

/** IMMERSIVE EXPERIENCE — the scroll-driven photographic story */
export const experienceChapters: { image: ImageKey; eyebrow: string; title: string; text: string }[] = [
  { image: "interior-arches", eyebrow: "Chapter I · Arrival", title: "Step beneath the arches", text: "Carved archways, brass lanterns and the soft murmur of a room already in conversation." },
  { image: "interior-table", eyebrow: "Chapter II · The Table", title: "Set as if for a wedding", text: "Brass thalis, crystal and marigold. Every table is dressed for an occasion — because every evening is one." },
  { image: "chef-tandoor", eyebrow: "Chapter III · The Fire", title: "Where the tandoor glows", text: "Our open kitchen burns at 480°C. Watch breads blister and kebabs char just steps from your seat." },
  { image: "hero-feast", eyebrow: "Chapter IV · The Feast", title: "Dishes arrive like a procession", text: "Copper handis, clay pots and baskets of naan, all placed in the centre — Indian dining, as it was meant to be." },
  { image: "friends-dining", eyebrow: "Chapter V · The Gathering", title: "And then, the stories begin", text: "At The Sial Kitchen, a great dinner is a gathering of people, warmth and conversation that lasts long after the last plate is cleared." },
];

/** PRIVATE DINING occasions */
export const occasions = [
  { title: "Birthday Celebrations", text: "Candles, a custom dessert and a table that sings with you." },
  { title: "Corporate Dinners", text: "Polished service, tailored menus and a room to impress clients." },
  { title: "Family Gatherings", text: "Three generations, one long table and endless plates to pass." },
  { title: "Romantic Dinners", text: "A quiet corner, rose petals and a tasting menu for two." },
  { title: "Private Parties", text: "Take over the private room for up to 40 guests, with music to match." },
  { title: "Special Events", text: "Engagements, Diwali, Eid and anniversaries — celebrated beautifully." },
];
