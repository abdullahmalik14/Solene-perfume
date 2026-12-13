export type SizeId = 50 | 100;
export type Perfume = {
  id: string;
  no: string;
  name: string;
  first: string;
  second: string;
  family: string;
  tagline: string;
  desc: string;
  character: string;
  season: string;
  concentration: string;
  notes: { top: string[]; heart: string[]; base: string[] };
  price: Record<SizeId, number>;
  dark: string;
  mid: string;
  accent: string;
  tint: string;
  img: string;
  ingredient: string;
  ingredientLabel: string;
};

export const PERFUMES: Perfume[] = [
  {
    id: "saffron-ember", no: "01", name: "Saffron Ember", first: "SAFFRON", second: "Ember",
    family: "Woody — Smoky", tagline: "Smoke-kissed gold.",
    desc: "Crimson saffron threads laid over smoked oud and a slow ember of amber. Like firelight caught in a glass of old cognac.",
    character: "Smouldering", season: "Winter", concentration: "Extrait — 28%",
    notes: { top: ["Saffron", "Pink pepper", "Cardamom"], heart: ["Oud", "Leather", "Rose"], base: ["Smoked amber", "Benzoin", "Cedar"] },
    price: { 50: 185, 100: 260 }, dark: "#5E1A1D", mid: "#9A2E28", accent: "#D49A4A", tint: "#F1E1D2",
    img: "/img/bottle-saffron-ember.webp", ingredient: "/img/ing-saffron.webp", ingredientLabel: "Saffron & oud",
  },
  {
    id: "rose-nocturne", no: "02", name: "Rose Nocturne", first: "ROSE", second: "Nocturne",
    family: "Floral — Spicy", tagline: "A garden after midnight.",
    desc: "Damask rose picked at dusk, cracked black pepper and a velvet trail of patchouli. A bouquet that only opens in the dark.",
    character: "Velvet", season: "Autumn", concentration: "Extrait — 25%",
    notes: { top: ["Black pepper", "Lychee", "Grapefruit"], heart: ["Damask rose", "Peony", "Violet leaf"], base: ["Patchouli", "Musk", "Vetiver"] },
    price: { 50: 170, 100: 240 }, dark: "#4C1531", mid: "#9B2F5E", accent: "#E9A3BC", tint: "#F4E2E8",
    img: "/img/bottle-rose-nocturne.webp", ingredient: "/img/ing-rose.webp", ingredientLabel: "Damask rose",
  },
  {
    id: "vetiver-sel", no: "03", name: "Vetiver Sel", first: "VETIVER", second: "Sel",
    family: "Green — Marine", tagline: "Salt on warm skin.",
    desc: "Haitian vetiver roots rinsed in sea salt, a twist of bergamot and sun-dried driftwood. The first swim of the summer.",
    character: "Breezy", season: "Summer", concentration: "Extrait — 22%",
    notes: { top: ["Bergamot", "Sea salt", "Lime peel"], heart: ["Vetiver", "Clary sage", "Fig leaf"], base: ["Driftwood", "Ambrette", "Moss"] },
    price: { 50: 160, 100: 225 }, dark: "#1F3B31", mid: "#3D6B57", accent: "#A8C9AE", tint: "#E3EDE4",
    img: "/img/bottle-vetiver-sel.webp", ingredient: "/img/ing-vetiver.webp", ingredientLabel: "Vetiver & salt",
  },
  {
    id: "miel-solaire", no: "04", name: "Miel Solaire", first: "MIEL", second: "Solaire",
    family: "Amber — Gourmand", tagline: "Bottled sunlight.",
    desc: "Golden labdanum warmed by the sun, wild honey and a halo of orange blossom. Like late light poured through a jar of honey.",
    character: "Radiant", season: "Autumn", concentration: "Extrait — 28%",
    notes: { top: ["Orange blossom", "Mandarin", "Ginger"], heart: ["Labdanum", "Honey", "Cistus"], base: ["Sandalwood", "Benzoin", "Vanilla"] },
    price: { 50: 195, 100: 270 }, dark: "#6E330C", mid: "#B4561A", accent: "#F0B44A", tint: "#F6E6CB",
    img: "/img/bottle-miel-solaire.webp", ingredient: "/img/ing-honey.webp", ingredientLabel: "Wild honey",
  },
  {
    id: "iris-celeste", no: "05", name: "Iris Céleste", first: "IRIS", second: "Céleste",
    family: "Powdery — Musky", tagline: "A cloud of violet silk.",
    desc: "Precious orris butter, cool violet and a soft-focus veil of white musk. Clean linen drying under a pale blue sky.",
    character: "Ethereal", season: "Spring", concentration: "Extrait — 24%",
    notes: { top: ["Violet", "Aldehydes", "Pear"], heart: ["Orris butter", "Heliotrope", "Mimosa"], base: ["White musk", "Cashmeran", "Tonka"] },
    price: { 50: 210, 100: 295 }, dark: "#26305A", mid: "#4C5D9E", accent: "#B3C2EE", tint: "#E5E8F4",
    img: "/img/bottle-iris-celeste.webp", ingredient: "/img/ing-iris.webp", ingredientLabel: "Orris root",
  },
];

export const MOODS = [
  { src: "/img/mood-atelier.webp", label: "The atelier", tag: "Atelier" },
  { src: "/img/mood-fields.webp", label: "Fields of Grasse", tag: "Origins" },
  { src: "/img/mood-silk.webp", label: "Silk & petals", tag: "Rituals" },
];
