// One place for how each brand is presented on the home page and the Brands page,
// and for the title and description search engines show for its own page,
// so they never drift apart. A brand without an entry falls back to its own
// name, category and tagline from the content system.
export const brandCopy = {
  "smoothie-season": {
    photo: "card",
    logo: "/logos/smoothie-season-on-dark.png",
    order: 1,
    name: "Smoothie Season",
    label: "Smoothies, coffee & shakes",
    text: "A café brand founded on smoothies, with coffee, matcha and protein shakes beside them. Every drink is made when you order it.",
    seoTitle: "Smoothie Season | Smoothies, Coffee & Protein Shakes in Erbil",
    seoDescription:
      "Smoothie Season is a café brand from Erbil, Iraq: smoothies, coffee, matcha and protein shakes made when you order. 12 cafés open or under construction.",
  },
  gravaa: {
    photo: "card",
    order: 2,
    name: "Gravaa",
    label: "Coffee & matcha",
    text: "Our coffee and matcha brand. Signature Crema is roasted in Italy and served in every Smoothie Season café.",
    seoTitle: "Gravaa | Coffee & Matcha from Erbil | Banzab Co.",
    seoDescription:
      "Gravaa is the coffee and matcha brand of Banzab Co. in Erbil, Iraq. Signature Crema is roasted in Italy and served in every Smoothie Season café.",
  },
  pyarra: {
    photo: "card",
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
        // The card photo kept with the site (public/photos/brands/<brand>/), if this brand has one.
        displayPhoto: copy.photo || null,
        // The full logo for dark backgrounds kept with the site (public/logos), if there is one.
        displayLogo: copy.logo || null,
      };
    })
    .sort((a, b) => a.displayOrder - b.displayOrder);
}
