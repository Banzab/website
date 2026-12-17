// One place for how each brand is presented on the home page and the Brands page,
// and for the title and description search engines show for its own page,
// so they never drift apart. A brand without an entry falls back to its own
// name, category and tagline from the content system.
export const brandCopy = {
  "smoothie-season": {
    order: 1,
    name: "Smoothie Season",
    label: "Smoothies, coffee & shakes",
    text: "A café brand founded on smoothies, with coffee, matcha and protein shakes beside them. Every drink is made when you order it.",
    seoTitle: "Smoothie Season | Smoothies, Coffee & Protein Shakes in Erbil",
    seoDescription:
      "Smoothie Season is a café brand from Erbil, Iraq: smoothies, coffee, matcha and protein shakes made when you order. 12 cafés open or under construction.",
  },
  gravaa: {
    order: 2,
    name: "Gravaa",
    label: "Coffee & matcha",
    text: "Our coffee and matcha brand. Signature Crema is roasted in Italy and served in every Smoothie Season café.",
    seoTitle: "Gravaa | Coffee & Matcha from Erbil | Banzab Co.",
    seoDescription:
      "Gravaa is the coffee and matcha brand of Banzab Co. in Erbil, Iraq. Signature Crema is roasted in Italy and served in every Smoothie Season café.",
  },
  pyarra: {
    order: 3,
    name: "Pyarra",
    label: "Packaged snacks",
    text: "Snacks for the café, the gym and the way to work: ten bars, two granolas and four 60 ml shots.",
    seoTitle: "Pyarra | Snack Bars, Granola & Shots from Erbil | Banzab Co.",
    seoDescription:
      "Pyarra makes packaged snacks in Erbil, Iraq: ten bars, two granolas and four 60 ml shots, sold at Smoothie Season cafés, retailers, markets and gyms.",
  },
};

// Adds the presentation fields to brand records and puts them in display order.
// `translated` holds the label and text per brand in the page's language, if it is not English.
export function presentBrands(brands, translated) {
  return (brands || [])
    .map((brand, index) => {
      const copy = { ...brandCopy[brand.slug?.current], ...translated?.[brand.slug?.current] };
      return {
        ...brand,
        displayOrder: copy.order ?? 10 + index,
        displayName: copy.name || brand.name,
        displayLabel: copy.label || brand.category,
        displayText: copy.text || brand.tagline,
      };
    })
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

function hexToRgba(hex, alpha) {
  const num = parseInt(hex.replace("#", ""), 16);
  return `rgba(${(num >> 16) & 255},${(num >> 8) & 255},${num & 255},${alpha})`;
}

function adjustBrightness(hex, amount) {
  const num = parseInt(hex.replace("#", ""), 16);
  const clamp = (value) => Math.max(0, Math.min(255, value + amount));
  const r = clamp(num >> 16);
  const g = clamp((num >> 8) & 0xff);
  const b = clamp(num & 0xff);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

// Background for a card with no photo.
export function brandCardBackground(brand) {
  if (brand.cardImage) return {};
  const hex = brand.cardColor?.hex || "#1a1a2e";
  return {
    background: `linear-gradient(135deg, ${hex} 0%, ${adjustBrightness(hex, -30)} 50%, #111827 100%)`,
  };
}

// Shade over the card so the text stays readable. `minimum` raises the shade
// for cards that carry more text.
export function brandCardOverlay(brand, minimum = 0) {
  const opacity = Math.max((brand.cardOverlayIntensity ?? 40) / 100, minimum);
  const hex = brand.cardColor?.hex;
  if (brand.cardImage && hex) {
    return {
      background: `linear-gradient(to top, ${hexToRgba(hex, opacity)} 0%, ${hexToRgba(hex, opacity * 0.4)} 50%, transparent 100%)`,
    };
  }
  return {
    background: `linear-gradient(to top, rgba(0,0,0,${opacity}) 0%, rgba(0,0,0,${opacity * 0.3}) 50%, transparent 100%)`,
  };
}
