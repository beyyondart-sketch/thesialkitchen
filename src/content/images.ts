/**
 * IMAGE LIBRARY
 * Every photograph on the site is referenced by key. To replace a photo, drop a
 * new file into /assets-src with the same name, run `npm run images`, or simply
 * replace the matching file in /public/images. Update the alt text here.
 *
 * All current images are original AI-generated artwork created for this
 * project (no stock or third-party photography is used).
 */
export type ImageAsset = { src: string; alt: string; width: number; height: number };

const img = (name: string, alt: string, width: number, height: number): ImageAsset => ({
  src: `/images/${name}.webp`,
  alt,
  width,
  height,
});

export const images = {
  "hero-banner": img(
    "hero-banner",
    "Architectural illustration of a grand Indian palace skyline in warm terracotta, cream and olive tones",
    2000,
    1050,
  ),
  "hero-feast": img(
    "hero-feast",
    "A candlelit Indian feast of butter chicken in a copper handi, biryani in a clay pot, naan and chutneys on a carved wooden table",
    1376,
    768,
  ),
  "dish-butter-chicken": img("dish-butter-chicken", "Delhi butter chicken in a hammered copper karahi with a swirl of cream", 896, 1200),
  "dish-tandoori-chicken": img("dish-tandoori-chicken", "Charred tandoori chicken on a cast iron sizzler with onions and lemon", 896, 1200),
  "dish-biryani": img("dish-biryani", "Royal Hyderabadi dum biryani layered with saffron basmati rice, fried onions and mint", 2000, 1286),
  "dish-dal-makhani": img("dish-dal-makhani", "Slow-simmered black lentil dal makhani finished with cultured butter and cream", 2000, 1500),
  "dish-paneer-tikka": img("dish-paneer-tikka", "Smoky paneer tikka skewers with peppers and mint chutney on slate", 896, 1200),
  "dish-rogan-josh": img("dish-rogan-josh", "Kashmiri lamb rogan josh in a copper bowl with deep red gravy", 896, 1200),
  "dish-garlic-naan": img("dish-garlic-naan", "Blistered garlic butter naan torn open on a dark wooden board", 896, 1200),
  "dish-gulab-jamun": img("dish-gulab-jamun", "Warm rose-scented gulab jamun dumplings glistening in cardamom syrup", 2000, 1500),
  "chef-tadka": img("chef-tadka", "A chef tempering mustard seeds and curry leaves in a flaming iron kadai", 896, 1200),
  "chef-tandoor": img("chef-tandoor", "A chef lifting fresh naan from a glowing clay tandoor", 1264, 848),
  "spices-brass": img("spices-brass", "Saffron, cardamom, cinnamon, star anise and chillies in small brass bowls", 896, 1200),
  "interior-arches": img("interior-arches", "The dining room framed by carved scalloped arches and glowing brass lanterns", 1376, 768),
  "interior-table": img("interior-table", "A table set with brass thalis, crystal, candles and marigold petals", 1376, 768),
  "interior-lighting": img("interior-lighting", "A pierced brass lantern casting filigree shadows beside a carved arch niche", 896, 1200),
  "friends-dining": img("friends-dining", "Friends and family sharing curries and naan around a candlelit table", 1376, 768),
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
export const getImage = (key: string): ImageAsset | undefined => (images as Record<string, ImageAsset>)[key];
