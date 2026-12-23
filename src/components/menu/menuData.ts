export type Diet = 'veg' | 'nonveg' | 'egg' | 'mixed';

export type MenuItem = { name: string; image?: string };

export type MenuCategory = {
  id: string;
  title: string;
  diet: Diet;
  image: string;
  items: MenuItem[];
};

const food = (name: string) => `/images/food/${name}.jpg`;

/** Veg / egg / non-veg for one dish, so mixed categories still show the right dot. */
export const dietOf = (name: string, fallback: Diet): Diet => {
  if (fallback !== 'mixed') return fallback;
  if (/chicken|mutton|prawn|fish|grill|alfaham|drumstick/i.test(name)) return 'nonveg';
  if (/egg|omelette/i.test(name)) return 'egg';
  return 'veg';
};

export const MENU_PHONES = ['96262 68231', '96553 26368', '80565 48553'];
export const MENU_NOTES = [
  'We prepare only with fresh ingredients',
  'Additional charge for parcel',
  'Beef not available',
  'Campfire ₹1,499 (split or share the cost with another group)',
];
export const FULL_MENU_IMAGE = food('cozy_retreat_menu');

/* ---------------- Breakfast: every item has its own photo ---------------- */

export const BREAKFAST: MenuCategory[] = [
  {
    id: 'idli-vada',
    title: 'Idli & Vada',
    diet: 'veg',
    image: food('idli-vada'),
    items: [
      { name: 'Idli (with Sambar & Chutney)', image: food('idli-vada') },
      { name: 'Sambar Idli', image: food('mini-idli') },
      { name: 'Medu Vada', image: food('idli-vada') },
      { name: 'Idli Vada Combo', image: food('idli-vada') },
    ],
  },
  {
    id: 'dosai',
    title: 'Dosai Varieties',
    diet: 'veg',
    image: food('masala-dosa'),
    items: [
      { name: 'Plain Dosai', image: food('plain-dosa') },
      { name: 'Ghee Roast Dosai', image: food('masala-dosa') },
      { name: 'Masala Dosai', image: food('masala-dosa') },
      { name: 'Onion Dosai', image: food('onion-dosa') },
      { name: 'Podi Dosai', image: food('plain-dosa') },
      { name: 'Rava Dosai', image: food('rava-dosa') },
      { name: 'Rava Masala Dosai', image: food('rava-masala-dosa') },
      { name: 'Rava Onion Dosai', image: food('onion-dosa') },
      { name: 'Uthappam', image: food('uthappam') },
      { name: 'Onion Uthappam', image: food('uthappam') },
    ],
  },
  {
    id: 'tiffin',
    title: 'Pongal, Poori & More',
    diet: 'veg',
    image: food('pongal'),
    items: [
      { name: 'Ven Pongal', image: food('pongal') },
      { name: 'Poori Masala', image: food('poori') },
      { name: 'Chapathi with Kurma', image: food('chapathi') },
      { name: 'Rava Upma', image: food('upma') },
      { name: 'Idiyappam', image: food('idiyappam') },
    ],
  },
];

/* ---------------- Dinner: transcribed from the Cozy Retreat menu card ---------------- */

/** One dish with its photo (a key in /images/food). */
const d = (name: string, photo: string): MenuItem => ({ name, image: food(photo) });

export const DINNER: MenuCategory[] = [
  {
    id: 'soups',
    title: 'Soups',
    diet: 'mixed',
    image: food('soup'),
    items: [
      d('Veg Hot and Sour', 'soup'),
      d('Veg Clear', 'clear-soup'),
      d('Mushroom Hot and Sour', 'mushroom-soup'),
      d('Mushroom Clear', 'mushroom-soup'),
      d('Chicken Hot and Sour', 'soup'),
      d('Chicken Clear', 'clear-soup'),
      d('Chicken Thukpa Spicy', 'thukpa'),
    ],
  },
  {
    id: 'starters-veg',
    title: 'Starters Veg (Dry)',
    diet: 'veg',
    image: food('veg-starters'),
    items: [
      d('Gobi 65', 'gobi-65'),
      d('Mushroom 65', 'veg-starters'),
      d('Paneer 65', 'veg-starters'),
      d('Gobi Manchurian', 'gobi-manchurian'),
      d('Mushroom Manchurian', 'gobi-manchurian'),
      d('Paneer Manchurian', 'veg-starters'),
      d('Gobi Pepper Fry', 'gobi-65'),
      d('Mushroom Pepper Fry', 'veg-starters'),
      d('Paneer Pepper Fry', 'veg-starters'),
    ],
  },
  {
    id: 'gravy-veg',
    title: 'Gravy Veg',
    diet: 'veg',
    image: food('veg-gravy'),
    items: [
      d('Gobi Masala', 'mixed-veg'),
      d('Mushroom Masala', 'veg-gravy'),
      d('Paneer Masala', 'paneer-masala'),
      d('Gobi Chettinad', 'mixed-veg'),
      d('Mushroom Chettinad', 'veg-gravy'),
      d('Paneer Chettinad', 'paneer-masala'),
      d('Kadai Paneer Masala', 'kadai-paneer'),
      d('Kadai Mushroom Masala', 'kadai-paneer'),
      d('Kadai Veg Mushroom Masala', 'kadai-paneer'),
      d('Paneer Butter Masala', 'paneer-butter-masala'),
      d('Chilly Paneer Gravy', 'veg-gravy'),
      d('Chilly Mushroom Gravy', 'veg-gravy'),
      d('Chilly Gobi', 'gobi-manchurian'),
      d('Mixed Veg Masala', 'mixed-veg'),
      d('Veg Kadai', 'kadai-paneer'),
      d('Green Peas Masala', 'green-peas'),
    ],
  },
  {
    id: 'veg-rice-noodles',
    title: 'Fried Rice & Noodles (Veg)',
    diet: 'veg',
    image: food('veg-noodles'),
    items: [
      d('Veg Fried Rice / Schezwan', 'veg-fried-rice'),
      d('Mushroom Fried Rice / Schezwan', 'veg-fried-rice'),
      d('Paneer Fried Rice / Schezwan', 'schezwan-rice'),
      d('Gobi Fried Rice / Schezwan', 'schezwan-rice'),
      d('Veg Noodles / Schezwan', 'hakka-noodles'),
      d('Mushroom Noodles / Schezwan', 'veg-noodles'),
      d('Gobi Noodles / Schezwan', 'hakka-noodles'),
      d('Mixed Veg Fried Rice / Schezwan', 'veg-fried-rice'),
    ],
  },
  {
    id: 'eggs',
    title: 'Eggs',
    diet: 'egg',
    image: food('omelette'),
    items: [
      d('Boiled Omelette', 'boiled-eggs'),
      d('Double Omelette', 'omelette-plain'),
      d('Plain Omelette', 'omelette-plain'),
      d('Masala Omelette', 'omelette'),
      d('Egg Roast', 'egg-curry'),
      d('Egg Bhurji', 'egg-bhurji'),
    ],
  },
  {
    id: 'egg-gravy',
    title: 'Egg Dishes (Gravy)',
    diet: 'egg',
    image: food('egg-gravy'),
    items: [
      d('Egg Masala', 'egg-gravy'),
      d('Egg Pepper Masala', 'egg-curry'),
      d('Egg Onion Masala', 'egg-gravy'),
      d('Egg Vindaloo Masala', 'egg-curry'),
    ],
  },
  {
    id: 'nonveg-gravy',
    title: 'Non-Veg (Gravy)',
    diet: 'nonveg',
    image: food('chicken-gravy'),
    items: [
      d('Chicken Masala', 'chicken-masala'),
      d('Pepper Chicken Masala', 'chicken-gravy'),
      d('Masala Chicken', 'chicken-masala'),
      d('Chettinad Chicken', 'chicken-gravy'),
      d('Chicken Butter Masala', 'chicken-butter-masala'),
      d('Kadai Chicken', 'chicken-gravy'),
      d('Butter Chicken', 'butter-chicken'),
      d('Chilly Chicken Gravy', 'chilli-chicken'),
      d('Mutton Masala', 'mutton-curry'),
      d('Mutton Chettinad Masala', 'mutton-pepper'),
      d('Mutton Pepper Masala', 'mutton-pepper'),
    ],
  },
  {
    id: 'nonveg-dry',
    title: 'Non-Veg (Dry)',
    diet: 'nonveg',
    image: food('chicken-dry'),
    items: [
      d('Chilly Saucy Dry (W/B)', 'chicken-dry'),
      d('Chicken 65', 'chicken-65'),
      d('Drumstick 65 (pcs)', 'drumstick'),
      d('Chicken Fry / Roast', 'chicken-fry'),
      d('Pepper Chicken Dry', 'chicken-dry'),
      d('Chicken Manchurian Dry', 'chicken-65'),
      d('Lemon Chicken', 'lemon-chicken'),
      d('Honey Chicken', 'chicken-dry'),
      d('Dragon Chicken', 'chicken-dry'),
      d('Mutton Pepper Fry', 'mutton-pepper'),
      d('Mutton 65', 'chicken-fry'),
      d('Fish (Seasonal Price)', 'fish-fry'),
    ],
  },
  {
    id: 'grill',
    title: 'Grill',
    diet: 'nonveg',
    image: food('grill'),
    items: [
      d('Grill', 'grill-tandoor'),
      d('Pepper Grill', 'bbq-chicken'),
      d('Schezwan Grill', 'tandoori'),
      d('Alfaham', 'grill'),
    ],
  },
  {
    id: 'breads-kothu',
    title: 'Breads & Kothu',
    diet: 'mixed',
    image: food('parotta'),
    items: [
      d('Kerala Parotta', 'kerala-parotta'),
      d('Chapathi', 'chapathi'),
      d('Chicken Kothu Parotta', 'parotta'),
      d('Egg Kothu Parotta', 'parotta'),
      d('Mushroom Kothu Parotta', 'parotta'),
      d('Chilly Parotta (Veg)', 'parotta'),
      d('Chilly Chicken Parotta', 'chilli-chicken'),
    ],
  },
  {
    id: 'meals-biriyani',
    title: 'Meals & Biriyani',
    diet: 'mixed',
    image: food('biriyani'),
    items: [
      d('Veg Meals', 'veg-meals'),
      d('Jeera Rice', 'jeera-rice'),
      d('Chicken Biriyani', 'chicken-biryani'),
      d('Chicken Biriyani with Egg', 'biriyani'),
      d('Egg Biriyani', 'egg-biryani'),
      d('Prawn Biriyani', 'prawn-biryani'),
      d('Chicken Ghee Biriyani', 'ghee-biryani'),
      d('Chicken Chilly Biriyani', 'biriyani'),
      d('Mutton Biriyani', 'mutton-biryani'),
    ],
  },
  {
    id: 'nonveg-rice-noodles',
    title: 'Non-Veg Fried Rice & Noodles',
    diet: 'nonveg',
    image: food('nonveg-fried-rice'),
    items: [
      d('Chicken Fried Rice / Schezwan', 'chicken-fried-rice'),
      d('Egg Fried Rice / Schezwan', 'egg-fried-rice'),
      d('Chicken Noodles / Schezwan', 'chicken-noodles'),
      d('Egg Noodles / Schezwan', 'chicken-noodles'),
      d('Mixed Fried Rice / Schezwan', 'nonveg-fried-rice'),
      d('Mixed Noodles / Schezwan', 'chicken-noodles'),
    ],
  },
];

export const HERO_STACK = [
  { src: food('biriyani'), alt: 'Chicken biriyani' },
  { src: food('masala-dosa'), alt: 'Dosai with sambar and chutney' },
  { src: food('chicken-dry'), alt: 'Chicken 65' },
  { src: food('idli-vada'), alt: 'Idli and vada' },
  { src: food('veg-gravy'), alt: 'Paneer masala' },
];

export const BREAKFAST_STACK = [
  { src: food('plain-dosa'), alt: 'Plain dosai' },
  { src: food('pongal'), alt: 'Ven pongal' },
  { src: food('idli-vada'), alt: 'Idli and vada' },
  { src: food('uthappam'), alt: 'Uthappam' },
  { src: food('poori'), alt: 'Poori' },
];

export const DINNER_STACK = [
  { src: food('parotta'), alt: 'Kerala parotta' },
  { src: food('chicken-gravy'), alt: 'Chicken masala' },
  { src: food('biriyani'), alt: 'Biriyani' },
  { src: food('grill'), alt: 'Grilled chicken' },
  { src: food('veg-noodles'), alt: 'Veg noodles' },
];
