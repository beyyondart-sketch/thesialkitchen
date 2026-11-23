/**
 * GUEST REVIEWS
 * Only add GENUINE reviews you have permission to publish. Leave the array
 * empty and the section gracefully shows the house promise instead — no
 * invented testimonials, ratings or review counts are ever displayed.
 *
 * Example:
 * { quote: "…", author: "Priya S.", source: "Google", rating: 5, date: "2026-10" }
 */
export type Review = { quote: string; author: string; source?: string; rating?: 1 | 2 | 3 | 4 | 5; date?: string };

export const reviews: Review[] = [];

/** Shown when no genuine reviews have been added yet. Not attributed to anyone. */
export const housePromise = [
  {
    title: "Spices, ground every morning",
    text: "Whole spices are roasted and ground in our kitchen at dawn, so every masala tastes the way it should — alive.",
  },
  {
    title: "Recipes with a lineage",
    text: "Our dishes trace their roots to the kitchens of Delhi, Lucknow, Hyderabad and Kashmir, cooked with respect for where they came from.",
  },
  {
    title: "Atithi Devo Bhava",
    text: "“The guest is god.” An ancient Indian principle, and the only rule of hospitality we follow.",
  },
  {
    title: "A table for sharing",
    text: "Indian food was never meant to be eaten alone. Our menu is designed to be passed, shared and talked about.",
  },
];
