const products = [
  {
    id: 1,
    title: "Campera Supreme Marmot",
    category: "drops",
    badge: "Limited Edition",
    price: 115000,
    available: true,
    images: {
      main: "/assets/images/limited-drop/supreme3.avif",
      gallery: [
        "/assets/images/limited-drop/supreme4.avif",
        "/assets/images/limited-drop/supreme1.avif",
      ],
    },
    alt: "Campera Supreme Marmot",
  },
  {
    id: 2,
    title: "Need For P's Jacket Black",
    category: "drops",
    badge: "Limited Edition",
    price: 350000,
    available: true,
    images: {
      main: "/assets/images/limited-drop/palace1.avif",
      gallery: [
        "/assets/images/limited-drop/palace2.avif",
        "/assets/images/limited-drop/palace3.avif",
      ],
    },
    alt: "Campera Palace",
  },
  {
    id: 3,
    title: "Vale Forever Sea Cluster Zip Up Light Blue",
    category: "drops",
    badge: "Limited Edition",
    price: 149999,
    available: true,
    images: {
      main: "/assets/images/limited-drop/portugal1.avif",
      gallery: [
        "/assets/images/limited-drop/portugal2.avif",
        "/assets/images/limited-drop/portugal3.avif",
      ],
    },
    alt: "Sudadera Vale Forever Sea Cluster Zip Up",
  },
  {
    id: 4,
    title: "Cactus Jack Remera Barcelona FC",
    category: "drops",
    badge: "Limited Edition",
    price: 50000,
    available: true,
    images: {
      main: "/assets/images/limited-drop/barsa1.avif",
      gallery: [
        "/assets/images/limited-drop/barsa2.avif",
        "/assets/images/limited-drop/barsa3.avif",
      ],
    },
    alt: "Remera Barcelona FC",
  },

  // OUTERWEAR (7 true / 3 false)

  {
    id: 5,
    title: "Cactus Jack by Travis Scott Skeleton",
    category: "outerwear",
    badge: null,
    price: 69999,
    available: true,
    images: {
      main: "/assets/images/outerwear/jack1.avif",
      gallery: [
        "/assets/images/outerwear/jack2.avif",
        "/assets/images/outerwear/jack3.avif",
      ],
    },
    alt: "Cactus Jack by Travis Scott Skeleton",
  },
  {
    id: 6,
    title: "Line Camo Denim Jacket",
    category: "outerwear",
    badge: null,
    price: 200000,
    available: true,
    images: {
      main: "/assets/images/outerwear/g1.avif",
      gallery: [
        "/assets/images/outerwear/g2.avif",
        "/assets/images/outerwear/g3.avif",
      ],
    },
    alt: "Line Camo Denim Jacket",
  },
  {
    id: 7,
    title: "Snowcross Racing Jersey - Camo",
    category: "outerwear",
    badge: null,
    price: 90000,
    available: true,
    images: {
      main: "/assets/images/outerwear/ovo1.avif",
      gallery: [
        "/assets/images/outerwear/ovo2.avif",
        "/assets/images/outerwear/ovo3.avif",
      ],
    },
    alt: "Snowcross Racing Jersey - Camo",
  },
  {
    id: 8,
    title: "Snowcross Racing Jacket - Black",
    category: "outerwear",
    badge: null,
    price: 199999,
    available: true,
    images: {
      main: "/assets/images/outerwear/a1.avif",
      gallery: [
        "/assets/images/outerwear/a2.avif",
        "/assets/images/outerwear/a3.avif",
      ],
    },
    alt: "Snowcross Racing Jacket - Black",
  },
  {
    id: 9,
    title: "Supreme Playboy",
    category: "outerwear",
    badge: null,
    price: 180000,
    available: true,
    images: {
      main: "/assets/images/outerwear/b1.avif",
      gallery: [
        "/assets/images/outerwear/b2.avif",
        "/assets/images/outerwear/b3.avif",
      ],
    },
    alt: "Supreme Playboy",
  },
  {
    id: 10,
    title: "Reversible Faux Fur Hooded Work Jacket",
    category: "outerwear",
    badge: null,
    price: 250000,
    available: true,
    images: {
      main: "/assets/images/outerwear/c1.avif",
      gallery: [
        "/assets/images/outerwear/c2.avif",
        "/assets/images/outerwear/c3.avif",
      ],
    },
    alt: "Reversible Faux Fur Hooded Work Jacket",
  },
  {
    id: 11,
    title: "Split Camo Shark Full Zip Hoodie",
    category: "outerwear",
    badge: null,
    price: 370000,
    available: true,
    images: {
      main: "/assets/images/outerwear/d1.avif",
      gallery: [
        "/assets/images/outerwear/d2.avif",
        "/assets/images/outerwear/d3.avif",
      ],
    },
    alt: "Split Camo Shark Full Zip Hoodie",
  },
  {
    id: 12,
    title: "Aba Frame Monogram Jacquard Multi Logo Padded Jacket",
    category: "outerwear",
    badge: null,
    price: 400000,
    available: false,
    images: {
      main: "/assets/images/outerwear/e1.avif",
      gallery: [
        "/assets/images/outerwear/e2.avif",
        "/assets/images/outerwear/e3.avif",
      ],
    },
    alt: "Aba Frame Monogram Jacquard Multi Logo Padded Jacket",
  },
  {
    id: 13,
    title: "Split Camo Shark Full Zip Hoodie",
    category: "outerwear",
    badge: null,
    price: 120000,
    available: false,
    images: {
      main: "/assets/images/outerwear/f1.avif",
      gallery: [
        "/assets/images/outerwear/f2.avif",
        "/assets/images/outerwear/f3.avif",
      ],
    },
    alt: "Split Camo Shark Full Zip Hoodie",
  },
  {
    id: 14,
    title: "BAPE By Kazuki Kuraishi Sherpa Detachable Coach Jacket",
    category: "outerwear",
    badge: null,
    price: 360000,
    available: false,
    images: {
      main: "/assets/images/outerwear/h1.avif",
      gallery: [
        "/assets/images/outerwear/h2.avif",
        "/assets/images/outerwear/h3.avif",
      ],
    },
    alt: "BAPE By Kazuki Kuraishi Sherpa Detachable Coach Jacket",
  },
];

export default products;