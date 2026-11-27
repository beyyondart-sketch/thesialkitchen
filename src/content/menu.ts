/**
 * MENU CONTENT
 * Edit dishes, prices, dietary flags, allergens and spice levels here.
 * Prices are plain numbers in the currency set in src/config/site.ts.
 *
 * dietary:  "V" vegetarian · "VG" vegan · "GF" gluten-free · "VGO" vegan on request
 * spice:    0 (none) to 3 (fiery)
 * allergens follow the 14 UK/EU major allergens.
 */
import type { ImageKey } from "./images";

export type Dietary = "V" | "VG" | "GF" | "VGO";
export type Allergen =
  | "Celery"
  | "Gluten"
  | "Crustaceans"
  | "Eggs"
  | "Fish"
  | "Lupin"
  | "Milk"
  | "Molluscs"
  | "Mustard"
  | "Nuts"
  | "Peanuts"
  | "Sesame"
  | "Soya"
  | "Sulphites";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  dietary?: Dietary[];
  allergens?: Allergen[];
  spice?: 0 | 1 | 2 | 3;
  signature?: boolean;
  /** Short regional or story note shown in italics */
  note?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  /** Hindi / Urdu name shown as a decorative subtitle */
  native: string;
  intro: string;
  items: MenuItem[];
};

export const dietaryLabels: Record<Dietary, string> = {
  V: "Vegetarian",
  VG: "Vegan",
  GF: "Gluten-free",
  VGO: "Vegan on request",
};

export const menu: MenuCategory[] = [
  {
    id: "starters",
    title: "Starters",
    native: "Shuruaat",
    intro: "Small plates from the street corners and royal kitchens of India, made for sharing.",
    items: [
      {
        id: "samosa-chaat",
        name: "Samosa Chaat",
        description: "Crushed Punjabi samosa, chickpeas, tamarind, mint yoghurt, pomegranate and crisp sev.",
        price: 9.5,
        dietary: ["V"],
        allergens: ["Gluten", "Milk"],
        spice: 1,
        note: "Old Delhi street classic",
      },
      {
        id: "pani-puri",
        name: "Pani Puri",
        description: "Hollow semolina shells, spiced potato, chilled mint and cumin water poured at the table.",
        price: 8,
        dietary: ["VG"],
        allergens: ["Gluten"],
        spice: 1,
      },
      {
        id: "amritsari-fish",
        name: "Amritsari Fish",
        description: "Gram-flour battered cod, ajwain, carom salt, kasundi mustard mayonnaise.",
        price: 12.5,
        dietary: ["GF"],
        allergens: ["Fish", "Eggs", "Mustard"],
        spice: 1,
      },
      {
        id: "lamb-galouti",
        name: "Lamb Galouti Kebab",
        description: "Melt-in-the-mouth minced lamb with 32 spices, saffron ulta tawa paratha, onion salad.",
        price: 14,
        allergens: ["Gluten", "Milk"],
        spice: 1,
        note: "A Lucknowi recipe created for a toothless Nawab",
      },
      {
        id: "onion-bhaji",
        name: "Crispy Onion Bhaji",
        description: "Shaved onion and spinach fritters, curry leaf, tamarind and date chutney.",
        price: 7.5,
        dietary: ["VG", "GF"],
        spice: 1,
      },
      {
        id: "tandoori-prawns",
        name: "Malabar Prawns",
        description: "King prawns, coconut, curry leaf, black pepper and a squeeze of lime.",
        price: 15,
        dietary: ["GF"],
        allergens: ["Crustaceans", "Mustard"],
        spice: 2,
      },
    ],
  },
  {
    id: "tandoor",
    title: "Tandoor & Grills",
    native: "Tandoor",
    intro: "Marinated overnight and kissed by the 480°C heat of our clay oven.",
    items: [
      {
        id: "tandoori-chicken",
        name: "Tandoori Chicken",
        description: "Half chicken on the bone, Kashmiri chilli, hung yoghurt, mustard oil, charred lemon.",
        price: 18,
        dietary: ["GF"],
        allergens: ["Milk", "Mustard"],
        spice: 2,
        signature: true,
      },
      {
        id: "paneer-tikka",
        name: "Paneer Tikka",
        description: "House-pressed paneer, smoked peppers, red onion, ajwain and mint chutney.",
        price: 15,
        dietary: ["V", "GF"],
        allergens: ["Milk", "Mustard"],
        spice: 1,
        signature: true,
      },
      {
        id: "lamb-chops",
        name: "Peshawari Lamb Chops",
        description: "Ginger, garlic, raw papaya and garam masala, finished over open coals.",
        price: 26,
        dietary: ["GF"],
        allergens: ["Milk"],
        spice: 2,
      },
      {
        id: "malai-tikka",
        name: "Murgh Malai Tikka",
        description: "Chicken thigh, cream cheese, cardamom and white pepper — mellow and smoky.",
        price: 17,
        dietary: ["GF"],
        allergens: ["Milk", "Nuts"],
        spice: 0,
      },
      {
        id: "seekh-kebab",
        name: "Lamb Seekh Kebab",
        description: "Hand-minced lamb, green chilli, coriander root, pickled onions.",
        price: 16,
        dietary: ["GF"],
        spice: 2,
      },
      {
        id: "tandoori-broccoli",
        name: "Tandoori Broccoli",
        description: "Tenderstem broccoli, cashew and cheddar marinade, chaat masala.",
        price: 13,
        dietary: ["V", "GF"],
        allergens: ["Milk", "Nuts"],
        spice: 1,
      },
    ],
  },
  {
    id: "curries",
    title: "Traditional Curries",
    native: "Salan",
    intro: "Slow-cooked gravies built from whole spices roasted and ground in our kitchen every morning.",
    items: [
      {
        id: "butter-chicken",
        name: "Delhi Butter Chicken",
        description: "Tandoor-charred chicken in a velvet tomato, fenugreek and cultured butter makhani.",
        price: 19,
        dietary: ["GF"],
        allergens: ["Milk", "Nuts"],
        spice: 1,
        signature: true,
        note: "The 1950s Daryaganj original",
      },
      {
        id: "rogan-josh",
        name: "Lamb Rogan Josh",
        description: "Kashmiri lamb shoulder, ratan jot, fennel, dried ginger and Kashmiri chilli.",
        price: 22,
        dietary: ["GF"],
        allergens: ["Milk"],
        spice: 2,
        signature: true,
      },
      {
        id: "goan-fish-curry",
        name: "Goan Fish Curry",
        description: "Sea bass, coconut, kokum and Goan red masala, served with steamed rice.",
        price: 23,
        dietary: ["GF"],
        allergens: ["Fish"],
        spice: 2,
      },
      {
        id: "chicken-chettinad",
        name: "Chicken Chettinad",
        description: "Fiery Tamil Nadu curry of black stone flower, star anise and roasted coconut.",
        price: 19,
        dietary: ["GF"],
        spice: 3,
      },
      {
        id: "lamb-nihari",
        name: "Lamb Shank Nihari",
        description: "Overnight-braised shank, bone marrow gravy, ginger julienne and lime.",
        price: 27,
        allergens: ["Gluten"],
        spice: 2,
        note: "Traditionally eaten at dawn in Old Delhi",
      },
      {
        id: "prawn-malai",
        name: "Bengali Prawn Malai Curry",
        description: "Tiger prawns in coconut milk, mustard, green chilli and a hint of sugar.",
        price: 25,
        dietary: ["GF"],
        allergens: ["Crustaceans", "Mustard"],
        spice: 1,
      },
    ],
  },
  {
    id: "vegetarian",
    title: "Vegetarian",
    native: "Shakahari",
    intro: "The heart of the Indian table — vegetables treated with patience and generosity.",
    items: [
      {
        id: "dal-makhani",
        name: "Dal Makhani",
        description: "Black lentils simmered for 24 hours over embers, finished with butter and cream.",
        price: 14,
        dietary: ["V", "GF"],
        allergens: ["Milk"],
        spice: 0,
        signature: true,
      },
      {
        id: "palak-paneer",
        name: "Palak Paneer",
        description: "Fresh spinach, house paneer, garlic tadka and a whisper of fenugreek.",
        price: 15,
        dietary: ["V", "GF"],
        allergens: ["Milk"],
        spice: 1,
      },
      {
        id: "baingan-bharta",
        name: "Baingan Bharta",
        description: "Fire-roasted aubergine, mustard oil, tomato, green chilli and coriander.",
        price: 13,
        dietary: ["VG", "GF"],
        allergens: ["Mustard"],
        spice: 2,
      },
      {
        id: "chana-masala",
        name: "Pindi Chana",
        description: "Rawalpindi-style chickpeas, dried pomegranate, tea-darkened masala.",
        price: 12,
        dietary: ["VG", "GF"],
        spice: 2,
      },
      {
        id: "malai-kofta",
        name: "Malai Kofta",
        description: "Paneer and potato dumplings in a saffron, cashew and cardamom gravy.",
        price: 15,
        dietary: ["V"],
        allergens: ["Milk", "Nuts", "Gluten"],
        spice: 0,
      },
      {
        id: "dal-tadka",
        name: "Yellow Dal Tadka",
        description: "Toor and moong lentils, cumin, garlic and red chilli tempering.",
        price: 11,
        dietary: ["VG", "GF"],
        spice: 1,
      },
    ],
  },
  {
    id: "biryani",
    title: "Biryani & Rice",
    native: "Dum Pukht",
    intro: "Sealed with dough and slow-cooked on dum — opened at your table in a cloud of saffron.",
    items: [
      {
        id: "hyderabadi-biryani",
        name: "Royal Hyderabadi Biryani",
        description: "Kacchi-style lamb and aged basmati layered with saffron, mint and birista. Served with mirchi ka salan and raita.",
        price: 26,
        allergens: ["Milk", "Gluten", "Nuts"],
        spice: 2,
        signature: true,
        note: "From the kitchens of the Nizams",
      },
      {
        id: "chicken-biryani",
        name: "Lucknowi Chicken Biryani",
        description: "Delicate Awadhi biryani perfumed with kewra, rose water and mace.",
        price: 22,
        allergens: ["Milk", "Gluten"],
        spice: 1,
      },
      {
        id: "veg-biryani",
        name: "Subz Biryani",
        description: "Seasonal vegetables, paneer and saffron basmati sealed under flaky pastry.",
        price: 19,
        dietary: ["V"],
        allergens: ["Milk", "Gluten", "Nuts"],
        spice: 1,
      },
      {
        id: "saffron-pulao",
        name: "Saffron Pulao",
        description: "Aged basmati, Kashmiri saffron, green cardamom and fried onions.",
        price: 6,
        dietary: ["VG", "GF"],
        spice: 0,
      },
      {
        id: "steamed-rice",
        name: "Steamed Basmati",
        description: "Long-grain basmati, steamed simply.",
        price: 4.5,
        dietary: ["VG", "GF"],
        spice: 0,
      },
    ],
  },
  {
    id: "breads",
    title: "Indian Breads",
    native: "Roti",
    intro: "Slapped onto the walls of the tandoor and brought to the table blistered and steaming.",
    items: [
      {
        id: "garlic-naan",
        name: "Garlic Butter Naan",
        description: "Leavened bread, roasted garlic, coriander and cultured butter.",
        price: 5,
        dietary: ["V"],
        allergens: ["Gluten", "Milk", "Eggs"],
        spice: 0,
        signature: true,
      },
      {
        id: "butter-naan",
        name: "Butter Naan",
        description: "The classic, brushed generously with butter.",
        price: 4.5,
        dietary: ["V"],
        allergens: ["Gluten", "Milk", "Eggs"],
      },
      {
        id: "peshwari-naan",
        name: "Peshwari Naan",
        description: "Stuffed with coconut, almonds, pistachio and golden raisins.",
        price: 5.5,
        dietary: ["V"],
        allergens: ["Gluten", "Milk", "Eggs", "Nuts"],
      },
      {
        id: "laccha-paratha",
        name: "Laccha Paratha",
        description: "Flaky, layered whole-wheat bread, crisp at the edges.",
        price: 5,
        dietary: ["V"],
        allergens: ["Gluten", "Milk"],
      },
      {
        id: "tandoori-roti",
        name: "Tandoori Roti",
        description: "Whole-wheat flatbread from the clay oven.",
        price: 3.5,
        dietary: ["VG"],
        allergens: ["Gluten"],
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    native: "Meetha",
    intro: "Sweet endings, infused with cardamom, saffron and rose.",
    items: [
      {
        id: "gulab-jamun",
        name: "Gulab Jamun",
        description: "Warm milk dumplings soaked in rose and cardamom syrup, pistachio, vanilla ice cream.",
        price: 8.5,
        dietary: ["V"],
        allergens: ["Milk", "Gluten", "Nuts"],
        signature: true,
      },
      {
        id: "kulfi",
        name: "Pistachio Kulfi",
        description: "Slow-reduced milk ice, Iranian pistachio, falooda and rose syrup.",
        price: 8,
        dietary: ["V", "GF"],
        allergens: ["Milk", "Nuts"],
      },
      {
        id: "gajar-halwa",
        name: "Gajar Ka Halwa",
        description: "Slow-cooked heritage carrots, khoya, cardamom and toasted almonds.",
        price: 8.5,
        dietary: ["V", "GF"],
        allergens: ["Milk", "Nuts"],
      },
      {
        id: "rasmalai",
        name: "Saffron Rasmalai",
        description: "Soft cheese dumplings in chilled saffron milk, rose petals.",
        price: 9,
        dietary: ["V", "GF"],
        allergens: ["Milk", "Nuts"],
      },
      {
        id: "mango-sorbet",
        name: "Alphonso Mango Sorbet",
        description: "Alphonso mango, black salt and chilli dust.",
        price: 7,
        dietary: ["VG", "GF"],
      },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    native: "Sharbat",
    intro: "Lassis, chai and house cocktails built on Indian botanicals.",
    items: [
      {
        id: "mango-lassi",
        name: "Mango Lassi",
        description: "Alphonso mango, yoghurt and a pinch of cardamom.",
        price: 5.5,
        dietary: ["V", "GF"],
        allergens: ["Milk"],
      },
      {
        id: "masala-chai",
        name: "Masala Chai",
        description: "Assam tea brewed with ginger, cardamom, clove and fennel.",
        price: 4,
        dietary: ["V", "GF", "VGO"],
        allergens: ["Milk"],
      },
      {
        id: "saffron-sour",
        name: "Saffron & Cardamom Sour",
        description: "Indian single malt, saffron honey, lemon, cardamom bitters.",
        price: 13,
        dietary: ["GF"],
        allergens: ["Eggs", "Sulphites"],
      },
      {
        id: "mehfil-spritz",
        name: "Rose Garden Spritz",
        description: "Gulab sharbat, sparkling wine, pink peppercorn and soda.",
        price: 12,
        dietary: ["VG", "GF"],
        allergens: ["Sulphites"],
      },
      {
        id: "jaljeera",
        name: "Jaljeera Cooler",
        description: "Alcohol-free cumin, mint and tamarind cooler with black salt.",
        price: 5,
        dietary: ["VG", "GF"],
      },
      {
        id: "indian-craft-beer",
        name: "Indian Craft Lager",
        description: "Crisp, bright and made for spice. Ask for today's selection.",
        price: 6,
        dietary: ["VG"],
        allergens: ["Gluten"],
      },
    ],
  },
];

/**
 * SIGNATURE DISHES — shown in the homepage showcase.
 * `menuId` links to an item above so the price, dietary flags and spice level
 * stay in sync. Add `image` to show a photograph; without one, the card shows
 * an original line-art illustration instead.
 */
export type Signature = { menuId: string; categoryId: string; image?: ImageKey; story: string };

export const signatures: Signature[] = [
  { menuId: "butter-chicken", categoryId: "curries", image: "dish-butter-chicken", story: "Tomatoes, fenugreek and cultured butter — slow-simmered until silk." },
  { menuId: "tandoori-chicken", categoryId: "tandoor", image: "dish-tandoori-chicken", story: "A night in yoghurt and Kashmiri chilli, then the fierce kiss of clay." },
  { menuId: "hyderabadi-biryani", categoryId: "biryani", image: "dish-biryani", story: "Sealed with dough, cooked on dum, opened at your table in a cloud of saffron." },
  { menuId: "dal-makhani", categoryId: "vegetarian", image: "dish-dal-makhani", story: "Twenty-four hours over embers. Patience you can taste." },
  { menuId: "paneer-tikka", categoryId: "tandoor", image: "dish-paneer-tikka", story: "House-pressed paneer with the smoke of charred peppers." },
  { menuId: "rogan-josh", categoryId: "curries", image: "dish-rogan-josh", story: "The crimson pride of Kashmir, coloured with ratan jot root." },
  { menuId: "garlic-naan", categoryId: "breads", image: "dish-garlic-naan", story: "Blistered in the tandoor, brushed with roasted garlic butter." },
  { menuId: "gulab-jamun", categoryId: "desserts", image: "dish-gulab-jamun", story: "Warm rose-scented dumplings — the sweetest way to say goodnight." },
];

export const findMenuItem = (id: string) => {
  for (const cat of menu) {
    const item = cat.items.find((i) => i.id === id);
    if (item) return { item, category: cat };
  }
  return undefined;
};
