// What each brand's own page says and shows. The words live here, beside the
// photos they sit next to, so the page reads the same way as the rest of the
// site. Product ranges and products still come from the content system.
//
// Photos are in public/photos/brands/<brand>/, as <name>-640.jpg and
// <name>-1280.jpg for upright photos (4:5), and <name>-1100.jpg and
// <name>-2000.jpg for wide ones (3:2). Each brand's `card` photo is the one on
// its card on the home page and the Brands page.

import { brandPageTranslations } from "~/locales/brandPages";

export const brandPages = {
  "smoothie-season": {
    eyebrow: "Smoothies, coffee & shakes",
    // The page opens with the brand's logo, then its title (also in
    // locales/brandPages.js). An optional `titleNote` adds a second line in grey.
    // Without `title` the logo itself is the title and the lead is set larger.
    logo: "/photos/brands/smoothie-season/logo-black.png",
    title: "Made when you order it.",
    tabs: {
      overview: "Overview",
      menu: "Menu",
      branches: "Branches",
      gift: "Gift cards",
      franchise: "Franchise",
      instagram: "Instagram",
    },
    gift: {
      label: "Gift cards",
      heading: "Three cards for every kind of thank-you.",
      text: "Choose 30,000, 50,000 or 100,000 IQD at the counter of a Smoothie Season branch.",
      link: "How gift cards work",
      alt: "Smoothie Season gift card,",
    },
    lead: "A café brand from Erbil. We started with smoothies in 2019 and added coffee, matcha, protein shakes and frappés.",
    facts: [
      { label: "Founded", value: "2019" },
      { label: "Home", value: "Erbil, Iraq" },
      { label: "Branches", value: "12 open or under construction" },
      { label: "On the menu", value: "Smoothies, coffee, matcha, shakes" },
    ],
    hero: {
      photo: "friends-at-table",
      alt: "Four friends with their drinks at a table outside a Smoothie Season café",
    },
    about: {
      heading: "It started with one kiosk.",
      paragraphs: [
        "Smoothie Season opened in May 2019 as a kiosk at 32 Park in Erbil, with smoothies at the centre of the menu. The kiosk is still there, remodelled.",
        "The menu has grown since then: coffee from Gravaa, our own coffee brand, then matcha, frappés, iced drinks and a pastry case. The order of things has not changed. Smoothies come first, and nothing is made before you ask for it.",
      ],
    },
    gallery: [
      { photo: "smoothie-in-hand", alt: "A smoothie in a Smoothie Season cup, held in two hands" },
      { photo: "iced-drinks", alt: "Four iced drinks in a row" },
      { photo: "barista", alt: "A Smoothie Season barista holding a coffee at the counter" },
      { photo: "pastry", alt: "A pain au chocolat beside a Smoothie Season coffee cup" },
      { photo: "cafe-interior", alt: "Tables and stairs inside a Smoothie Season café" },
      { photo: "friends", alt: "Two friends with smoothies in a park" },
    ],
    // A wide photo beside one plain statement, lower down the page.
    statement: {
      photo: "drinks-on-table",
      alt: "Friends reaching for their drinks across a café table",
      heading: "Come out for it.",
      text: "We don't offer delivery. We would rather you met someone and had your drink the minute it was made.",
    },
    cafes: {
      label: "Branches",
      heading: "Seven branches in Erbil.",
      text: "Each name opens the branch in Google Maps.",
      photo: "kiosk-dusk",
      photoAlt: "The Smoothie Season kiosk at 32 Park in Erbil at dusk",
      open: [
        { name: "Erbil Avenue", mapUrl: "https://share.google/28LY1XRJCq9xWWrOI" },
        { name: "32 Park", mapUrl: "https://share.google/hNpGSTVyHRbYWWsi8" },
        { name: "Mass City", mapUrl: "https://share.google/cEU7AcEsa04IlVaGv" },
        { name: "Baxtyari", mapUrl: "https://share.google/CUYljLQk27crjhzvg" },
        { name: "Runaki", mapUrl: "https://share.google/qauwWLsXHoBvRVO6d" },
        { name: "Bahrka Rd", mapUrl: "https://share.google/ZiBzZCOP47cmSZrHx" },
        { name: "60m Street", mapUrl: "https://share.google/vvYNHiBYzDET8YqGx" },
      ],
      next: "We're preparing the next Smoothie Season cafés in Sulaymaniyah, Zakho and Erbil.",
    },
    menu: {
      label: "Menu",
      heading: "What we serve.",
      text: "Smoothies first, then everything that goes with them. Choose a range to see what is in it.",
      // One entry per range, by its address. `cutout` is a drink on a clear
      // background (menu-<address>.webp) set on the range's own colour; `photo`
      // is a wide photo. A range without an entry keeps a plain card.
      ranges: {
        smoothies: {
          cutout: true,
          tint: "#FBE7B5",
          alt: "A mango and orange smoothie",
          line: "Fruit blended when you order. Where we started, and still what most people come for.",
        },
        "protein-shakes": {
          cutout: true,
          tint: "#DCEBC6",
          alt: "An avocado protein shake",
          line: "Blended with protein, for before or after training.",
        },
        frappes: {
          cutout: true,
          tint: "#F0DCC0",
          alt: "A caramel frappé",
          line: "Cold, blended and rich.",
        },
        "iced-drinks": {
          cutout: true,
          tint: "#E8D9CE",
          alt: "An iced Spanish latte",
          line: "Iced coffees, teas and fruit drinks for warm days.",
        },
        "hot-drinks": {
          photo: "hot-drink",
          alt: "A hot drink in a Smoothie Season cup, held in one hand",
          line: "Espresso drinks made with Gravaa coffee, hot chocolate and matcha.",
        },
        "bakery-pastry": {
          photo: "pastry-tray",
          alt: "A tray of pains au chocolat carried by a Smoothie Season barista",
          line: "Croissants, pain au chocolat and small pastries to go with your cup.",
        },
      },
    },
    closing: {
      text: "good call.",
      links: [
        { label: "Franchising", to: "/franchising" },
        { label: "Get in touch", to: "/contact" },
      ],
    },
  },

  gravaa: {
    eyebrow: "Coffee & matcha",
    lead: "Our coffee and matcha brand. Signature Crema is roasted in Italy and poured in every Smoothie Season café.",
    facts: [
      { label: "Home", value: "Erbil, Iraq" },
      { label: "Coffee", value: "Signature Crema, roasted in Italy" },
      { label: "Matcha", value: "Ceremonial grade, Kagoshima" },
      { label: "Served at", value: "Every Smoothie Season café" },
    ],
    hero: { photo: "beans", alt: "Roasted coffee beans spread across a tray" },
    about: {
      heading: "We serve it ourselves first.",
      paragraphs: [
        "Gravaa is the coffee we pour in our own cafés every day. Signature Crema, our espresso blend, is roasted in Italy and served in every Smoothie Season café.",
        "The matcha is ceremonial grade from Kagoshima in Japan, packed in a 30 g tin.",
        "We offer both to cafés, restaurants and hotels.",
      ],
    },
    ranges: {
      label: "The range",
      heading: "Coffee and matcha.",
      items: [
        {
          name: "Signature Crema",
          text: "Our espresso blend, roasted in Italy and poured in every Smoothie Season café.",
          photo: "coffee-pour",
          alt: "Coffee poured from one cup into another",
        },
        {
          name: "Matcha",
          text: "Ceremonial grade matcha from Kagoshima, Japan, in a 30 g tin.",
          photo: "matcha-whisk",
          alt: "Matcha whisked in a black bowl",
          category: "matcha",
        },
      ],
    },
    gallery: [
      { photo: "cups", alt: "Cups of coffee seen from above on a steel counter" },
      { photo: "iced-lattes", alt: "Two iced lattes on a steel table" },
      { photo: "stacked-cups", alt: "Coffee poured into a stack of cups" },
      { photo: "iced-matcha", alt: "Iced matcha seen from above" },
      { photo: "matcha-tin", alt: "A tin of Gravaa ceremonial grade matcha" },
      { photo: "cup-in-hand", alt: "A guest holding a cup and saucer" },
    ],
    closing: {
      text: "Serve Gravaa in your café, restaurant or hotel.",
      links: [{ label: "Get in touch", to: "/contact" }],
    },
  },

  pyarra: {
    eyebrow: "Packaged snacks",
    lead: "Packaged snacks from Erbil: ten bars, two granolas and four 60 ml shots, for the café, the gym and the way to work.",
    facts: [
      { label: "Home", value: "Erbil, Iraq" },
      { label: "Range", value: "Bars, granola, shots" },
      { label: "Find it at", value: "Smoothie Season cafés, retailers, markets and gyms" },
    ],
    hero: {
      photo: "bars-over-eyes",
      alt: "A woman holding two Pyarra bars over her eyes against a blue sky",
    },
    about: {
      heading: "Snacks we wanted on our own counter.",
      paragraphs: [
        "Pyarra came out of a simple frustration: we could not find packaged snacks in Erbil that we wanted to eat ourselves or sell in our own cafés. So we developed our own.",
        "The range began with protein bars and granola. It now includes four 60 ml shots: Energy, Immune, Power and Skinny. Every pack says plainly what is inside.",
        "You will find Pyarra in every Smoothie Season café, and at retailers, markets and gyms in Erbil.",
      ],
    },
    ranges: {
      label: "The range",
      heading: "Bars, granola and shots.",
      items: [
        {
          name: "Bars",
          text: "Ten bars, from pistachio to pineapple and lemon.",
          photo: "bar-pistachio",
          alt: "A Pyarra pistachio bar on a bed of pistachios",
          category: "snack-bars",
        },
        {
          name: "Granola",
          text: "Two granolas: oat and cranberry, and protein strawberry.",
          photo: "granola-boxes",
          alt: "Two boxes of Pyarra granola held up against the sky",
          category: "granolas",
        },
        {
          name: "Shots",
          text: "Four 60 ml shots: Energy, Immune, Power and Skinny.",
          photo: "shots",
          alt: "Pyarra 60 ml shots standing together",
          category: "functional-shots",
        },
      ],
    },
    gallery: [
      { photo: "bar-lemon", alt: "A Pyarra pineapple and lemon bar on lemon slices" },
      { photo: "bar-blueberry", alt: "A Pyarra blackcurrant and blueberry bar on blueberries" },
      { photo: "bars-plate", alt: "A hand taking a Pyarra bar from a plate" },
      { photo: "shots-tray", alt: "Pyarra shots piled on a tray" },
      { photo: "court", alt: "Pyarra bars and granola beside a tote bag on a tennis court" },
      { photo: "bar-bite", alt: "A woman about to bite a Pyarra bar" },
    ],
    closing: {
      text: "Stock Pyarra in your shop, market, gym or café.",
      links: [{ label: "Get in touch", to: "/contact" }],
    },
  },
};

// Addresses of one brand photo in three sizes, for a tile or the wide photo.
// Every size also exists as WebP, which is smaller; browsers that read WebP
// take it from the <source> beside the picture.
const PHOTO_SIZES = { wide: [1100, 1500, 2000], tile: [640, 960, 1280] };

function photoSet(brandSlug, name, shape, extension) {
  const base = `/photos/brands/${brandSlug}/${name}`;
  return (PHOTO_SIZES[shape] || PHOTO_SIZES.tile)
    .map((size) => `${base}-${size}.${extension} ${size}w`)
    .join(", ");
}

export function brandPhoto(brandSlug, name, shape = "tile") {
  const sizes = PHOTO_SIZES[shape] || PHOTO_SIZES.tile;
  return {
    src: `/photos/brands/${brandSlug}/${name}-${sizes[sizes.length - 1]}.jpg`,
    srcset: photoSet(brandSlug, name, shape, "jpg"),
  };
}

export function brandPhotoWebp(brandSlug, name, shape = "tile") {
  return photoSet(brandSlug, name, shape, "webp");
}

// Lays translated words over the English page: same shape, text only. Photos,
// links and anything without a translation stay as they are in English.
function withWords(base, words) {
  if (words === undefined || words === null) return base;
  if (Array.isArray(base)) return base.map((item, index) => withWords(item, words[index]));
  if (base && typeof base === "object") {
    const merged = { ...base };
    for (const key of Object.keys(words)) {
      merged[key] = key in base ? withWords(base[key], words[key]) : words[key];
    }
    return merged;
  }
  return words;
}

// A brand's page in the given language ("en", "ckb" or "ar").
export function brandPageIn(brandSlug, code) {
  const page = brandPages[brandSlug];
  if (!page) return null;
  return withWords(page, brandPageTranslations[code]?.[brandSlug]);
}

// The few fixed labels of the brand page (About, Follow on Instagram, ...).
// Empty in English, where the page keeps its own words.
export function brandPageLabels(code) {
  return brandPageTranslations[code]?.ui || {};
}
