// One place for how each brand is presented on the home page and the Brands page,
// so the two never drift apart. A brand without an entry falls back to its own
// name, category and tagline from the content system.
export const brandCopy = {
  "smoothie-season": {
    order: 1,
    name: "Smoothie Season",
    label: "Smoothies, coffee & shakes",
    text: "A café brand founded on smoothies, with coffee, matcha and protein shakes beside them. Every drink is made when you order it.",
    detail:
      "A café brand founded on smoothies, with coffee, matcha and protein shakes beside them. It started as one kiosk at 32 Park in 2019 and now has twelve cafés open or under construction.",
    facts: [
      { label: "Since", value: "2019" },
      { label: "Cafés", value: "12, open or being built" },
      { label: "Home city", value: "Erbil" },
    ],
  },
  gravaa: {
    order: 2,
    name: "Gravaa",
    label: "Coffee & matcha",
    text: "Our coffee and matcha brand. Signature Crema is roasted in Italy and served in every Smoothie Season café.",
    detail:
      "Our coffee and matcha brand. Signature Crema is a medium-roast espresso blend, roasted in Italy, with cocoa and hazelnut notes. The matcha comes from Japan.",
    facts: [
      { label: "Since", value: "2026" },
      { label: "Served at", value: "Every Smoothie Season café" },
      { label: "Packs", value: "250 g · 1 kg" },
    ],
  },
  pyarra: {
    order: 3,
    name: "Pyarra",
    label: "Packaged snacks",
    text: "Snacks for the café, the gym and the way to work: ten bars, two granolas and four 60 ml shots.",
    detail:
      "Snacks for the café, the gym and the way to work. Sixteen products: ten bars, two granolas and four 60 ml shots.",
    facts: [
      { label: "Since", value: "2025" },
      { label: "Range", value: "Bars, granolas, shots" },
      { label: "Found in", value: "Cafés, gyms & markets" },
    ],
  },
};

// Adds the presentation fields to brand records and puts them in display order.
export function presentBrands(brands) {
  return (brands || [])
    .map((brand, index) => {
      const copy = brandCopy[brand.slug?.current] || {};
      return {
        ...brand,
        displayOrder: copy.order ?? 10 + index,
        displayName: copy.name || brand.name,
        displayLabel: copy.label || brand.category,
        displayText: copy.text || brand.tagline,
        displayDetail: copy.detail || copy.text || brand.tagline,
        displayFacts: copy.facts || [],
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
