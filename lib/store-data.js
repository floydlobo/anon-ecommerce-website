export const siteConfig = {
  appName: "Sai Siddhi Opticians",
  ownerName: "Mrs. Wilma Lobo",
  storePhone: "+91 93209 25296",
  storeWhatsapp: "919320925296",
  storeAddress:
    "Shop No. A-1, Shree Chintamani Plaza, Shiv Vallabh Road, Ashokvan, Dahisar (E), Mumbai - 400068",
  storeTagline: "Computerised Free Eye Testing",
  secondaryTagline: "Contact Lens Clinic",
  brandCardImage: "/assets/images/branding/sai-siddhi-shop-card.jpg",
  backendMode: "seed",
  paymentMode: "manual"
};

export const categoryDefinitions = [
  {
    id: "eyeglasses",
    name: "Eyeglasses",
    title: "Prescription-ready optical frames",
    description: "Business-ready silhouettes, lighter premium builds, and everyday optical styles.",
    image: "/assets/images/gkb/cat_thumb_1.webp",
    accentImage: "/assets/images/gkb/Spotlight_BE_frame.webp"
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    title: "Sunwear for travel and everyday style",
    description: "Polarized classics, fashion-led sunwear, and sharper premium silhouettes for brighter days.",
    image: "/assets/images/gkb/NewArrivalBanner_desk_112025.webp",
    accentImage: "/assets/images/gkb/Spotlight_PR_Sun.webp"
  },
  {
    id: "contact-lenses",
    name: "Contact Lenses",
    title: "Daily, bi-weekly, and monthly lens essentials",
    description: "Convenient disposable packs and repeat-wear options with a stronger lens story.",
    image: "/assets/images/gkb/Acuvue-Banner.webp",
    accentImage: "/assets/images/gkb/GKB_home_service_banner.webp"
  },
  {
    id: "reading-glasses",
    name: "Reading Glasses",
    title: "Near-vision support with lighter styling",
    description: "Portable readers and comfortable daily-use options for near work and casual wear.",
    image: "/assets/images/gkb/cat_thumb_2.webp",
    accentImage: "/assets/images/gkb/new_try_on_bg.webp"
  },
  {
    id: "computer-glasses",
    name: "Computer Glasses",
    title: "Blue-light comfort for screen-heavy routines",
    description: "Desk-ready eyewear for office, study, and all-day laptop use.",
    image: "/assets/images/gkb/Spotlight_DG_Frame.webp",
    accentImage: "/assets/images/gkb/new_find_store_bg.webp"
  },
  {
    id: "kids-eyewear",
    name: "Kids Eyewear",
    title: "Flexible eyewear for growing wearers",
    description: "Durable junior frames designed around comfort, color, and school-day practicality.",
    image: "/assets/images/gkb/cat_thumb_3.webp",
    accentImage: "/assets/images/gkb/new_home_service_bg.webp"
  }
];

function withGallery(product, gallery) {
  return {
    ...product,
    gallery
  };
}

export const products = [
  withGallery({
    id: "rb-aviator-classic",
    slug: "ray-ban-aviator-classic",
    name: "Ray-Ban Aviator Classic",
    category: "Sunglasses",
    type: "Polarized",
    brand: "Ray-Ban",
    price: 8990,
    oldPrice: 9990,
    badge: "Best Seller",
    description: "Iconic metal aviator with green-tint sun protection for everyday premium wear.",
    image: "/assets/images/gkb/Spotlight_BE_Sun.webp",
    featured: 1,
    summary: "Iconic metal aviator with green-tint sun protection.",
    inventory: "In stock",
    features: ["Polarized comfort", "Premium metal frame", "UV-ready outdoor wear"]
  }, [
    "/assets/images/gkb/Spotlight_BE_Sun.webp",
    "/assets/images/gkb/Luxe_Dita.webp",
    "/assets/images/gkb/NewArrivalBanner_desk_112025.webp"
  ]),
  withGallery({
    id: "oakley-commuter-wrap",
    slug: "oakley-commuter-wrap",
    name: "Oakley Commuter Wrap",
    category: "Sunglasses",
    type: "Sport",
    brand: "Oakley",
    price: 10990,
    oldPrice: 12490,
    badge: "Performance",
    description: "Curved wraparound sunglass built for commuting, sport, and harsh afternoon glare.",
    image: "/assets/images/gkb/Luxe_Captaine.webp",
    featured: 2,
    summary: "Wraparound performance sunglass with active comfort.",
    inventory: "In stock",
    features: ["Sport grip fit", "Wrap shield profile", "Travel and drive ready"]
  }, [
    "/assets/images/gkb/Luxe_Captaine.webp",
    "/assets/images/gkb/Spotlight_BE_Sun.webp",
    "/assets/images/gkb/GKB-HomePage-Desktop-Banner-1.webp"
  ]),
  withGallery({
    id: "vogue-rose-square",
    slug: "vogue-rose-square",
    name: "Vogue Rose Square",
    category: "Sunglasses",
    type: "Fashion",
    brand: "Vogue",
    price: 6790,
    oldPrice: 7590,
    badge: "Trending",
    description: "Soft rose-tint square sunglasses styled for dressy daytime looks and travel wardrobes.",
    image: "/assets/images/gkb/Spotlight_VE_sun.webp",
    featured: 3,
    summary: "Style-led square sunwear with a softer fashion palette.",
    inventory: "In stock",
    features: ["Fashion square front", "Lightweight frame", "Premium branded finish"]
  }, [
    "/assets/images/gkb/Spotlight_VE_sun.webp",
    "/assets/images/gkb/Spotlight_PR_Sun.webp",
    "/assets/images/gkb/NewArrivalBanner_desk_112025.webp"
  ]),
  withGallery({
    id: "polaroid-weekend-sun",
    slug: "polaroid-weekend-sun",
    name: "Polaroid Weekend Sun",
    category: "Sunglasses",
    type: "Polarized",
    brand: "Polaroid",
    price: 4990,
    oldPrice: 5690,
    badge: "Sale",
    description: "Accessible polarized sunwear for regular travel, bright roads, and casual weekends.",
    image: "/assets/images/gkb/Spotlight_EA_Sun.webp",
    featured: 4,
    summary: "Affordable polarized sunglasses with clean daily styling.",
    inventory: "Low stock",
    features: ["Polarized lenses", "Travel-ready styling", "Entry premium value"]
  }, [
    "/assets/images/gkb/Spotlight_EA_Sun.webp",
    "/assets/images/gkb/GKB-HomePage-Desktop-Banner-1.webp",
    "/assets/images/gkb/Luxe_Captaine.webp"
  ]),
  withGallery({
    id: "armani-air-rimless",
    slug: "emporio-armani-air-rimless",
    name: "Emporio Armani Air Rimless",
    category: "Eyeglasses",
    type: "Rimless",
    brand: "Emporio Armani",
    price: 11990,
    oldPrice: 13290,
    badge: "Premium",
    description: "Minimal rimless optical frame designed for refined office wear and lightweight all-day use.",
    image: "/assets/images/gkb/Spotlight_EA_frame.webp",
    featured: 5,
    summary: "Premium rimless optical frame with a light professional look.",
    inventory: "In stock",
    features: ["Minimal weight", "Formal finish", "Premium optical build"]
  }, [
    "/assets/images/gkb/Spotlight_EA_frame.webp",
    "/assets/images/gkb/Spotlight_MK_frame.webp",
    "/assets/images/gkb/cat_thumb_1.webp"
  ]),
  withGallery({
    id: "tommy-urban-acetate",
    slug: "tommy-hilfiger-urban-acetate",
    name: "Tommy Hilfiger Urban Acetate",
    category: "Eyeglasses",
    type: "Acetate",
    brand: "Tommy Hilfiger",
    price: 7490,
    oldPrice: 8290,
    badge: "New Arrival",
    description: "Sharp acetate rectangle frame tailored to smart-casual customers wanting everyday polish.",
    image: "/assets/images/gkb/Spotlight_MK_frame.webp",
    featured: 6,
    summary: "Rectangle acetate optical frame with clean everyday appeal.",
    inventory: "In stock",
    features: ["Acetate comfort", "Daily prescription frame", "Smart-casual styling"]
  }, [
    "/assets/images/gkb/Spotlight_MK_frame.webp",
    "/assets/images/gkb/Spotlight_BE_frame.webp",
    "/assets/images/gkb/cat_thumb_1.webp"
  ]),
  withGallery({
    id: "burberry-gold-bridge",
    slug: "burberry-gold-bridge",
    name: "Burberry Gold Bridge",
    category: "Eyeglasses",
    type: "Metal",
    brand: "Burberry",
    price: 13490,
    oldPrice: 14890,
    badge: "Luxury",
    description: "Fine metal optical frame with elevated bridge detailing and a polished luxury silhouette.",
    image: "/assets/images/gkb/Spotlight_BE_frame.webp",
    featured: 7,
    summary: "Luxury metal eyeglasses with refined branded detailing.",
    inventory: "In stock",
    features: ["Luxury finish", "Fine metal build", "Lightweight premium wear"]
  }, [
    "/assets/images/gkb/Spotlight_BE_frame.webp",
    "/assets/images/gkb/Spotlight_DG_Frame.webp",
    "/assets/images/gkb/cat_thumb_1.webp"
  ]),
  withGallery({
    id: "gkb-blue-shield-pro",
    slug: "gkb-blue-shield-pro",
    name: "Blue Shield Pro",
    category: "Computer Glasses",
    type: "Blue Light",
    brand: "GKB Select",
    price: 3990,
    oldPrice: 4690,
    badge: "Work Ready",
    description: "Blue-light filtering glasses built for laptop-heavy routines, study desks, and office days.",
    image: "/assets/images/gkb/Spotlight_DG_Frame.webp",
    featured: 8,
    summary: "Computer glasses for study and screen-time comfort.",
    inventory: "In stock",
    features: ["Blue light filtering", "Desk-to-home styling", "Comfort bridge fit"]
  }, [
    "/assets/images/gkb/Spotlight_DG_Frame.webp",
    "/assets/images/gkb/Spotlight_EA_frame.webp",
    "/assets/images/gkb/new_try_on_bg.webp"
  ]),
  withGallery({
    id: "kids-flexi-junior",
    slug: "kids-flexi-junior",
    name: "Kids Flexi Junior",
    category: "Kids Eyewear",
    type: "Flexible",
    brand: "Junior Vision",
    price: 2990,
    oldPrice: 3490,
    badge: "Kids Pick",
    description: "Flexible junior optical frame designed for durability, comfort, and school-day wear.",
    image: "/assets/images/gkb/cat_thumb_3.webp",
    featured: 9,
    summary: "Durable flexible eyewear for growing children.",
    inventory: "In stock",
    features: ["Flexible temple arms", "Lightweight fit", "School-friendly durability"]
  }, [
    "/assets/images/gkb/cat_thumb_3.webp",
    "/assets/images/gkb/new_home_service_bg.webp",
    "/assets/images/gkb/new_find_store_bg.webp"
  ]),
  withGallery({
    id: "kids-color-pop",
    slug: "kids-color-pop",
    name: "Kids Color Pop Round",
    category: "Kids Eyewear",
    type: "Round",
    brand: "Junior Vision",
    price: 2790,
    oldPrice: 3190,
    badge: "Popular",
    description: "Bright round frame for younger wearers who need cheerful styling with dependable comfort.",
    image: "/assets/images/gkb/cat_thumb_3.webp",
    featured: 10,
    summary: "Colorful round kids frame with everyday comfort.",
    inventory: "In stock",
    features: ["Color-led styling", "Comfort nose support", "Kid-friendly build"]
  }, [
    "/assets/images/gkb/cat_thumb_3.webp",
    "/assets/images/gkb/new_try_on_bg.webp",
    "/assets/images/gkb/new_find_store_bg.webp"
  ]),
  withGallery({
    id: "daily-disposable-clear",
    slug: "daily-disposable-clear",
    name: "Daily Disposable Contact Lens",
    category: "Contact Lenses",
    type: "Daily",
    brand: "Bausch + Lomb",
    price: 1499,
    oldPrice: 1799,
    badge: "Easy Start",
    description: "Convenient daily lens option for first-time wearers and comfort-focused routines.",
    image: "/assets/images/gkb/Acuvue-Banner.webp",
    featured: 11,
    summary: "Daily disposable lens pack for easy use and convenience.",
    inventory: "In stock",
    features: ["Daily wear convenience", "Soft hydration feel", "Beginner friendly"]
  }, [
    "/assets/images/gkb/Acuvue-Banner.webp",
    "/assets/images/gkb/GKB-HomePage-Desktop-Banner-1.webp",
    "/assets/images/gkb/new_home_service_bg.webp"
  ]),
  withGallery({
    id: "monthly-disposable-plus",
    slug: "monthly-disposable-plus",
    name: "Monthly Disposable Contact Lens",
    category: "Contact Lenses",
    type: "Monthly",
    brand: "Acuvue",
    price: 1899,
    oldPrice: 2299,
    badge: "Value Pack",
    description: "Monthly replacement contact lens suited to repeat wearers who want cost-efficient comfort.",
    image: "/assets/images/gkb/Acuvue-Banner.webp",
    featured: 12,
    summary: "Monthly contact lens pack for regular users.",
    inventory: "In stock",
    features: ["Monthly wear cycle", "Reliable moisture retention", "Value-forward pack"]
  }, [
    "/assets/images/gkb/Acuvue-Banner.webp",
    "/assets/images/gkb/new_home_service_bg.webp",
    "/assets/images/gkb/GKB_home_service_banner.webp"
  ]),
  withGallery({
    id: "biweekly-comfort-lens",
    slug: "biweekly-comfort-lens",
    name: "Bi Weekly Comfort Lens",
    category: "Contact Lenses",
    type: "Bi-weekly",
    brand: "CooperVision",
    price: 1699,
    oldPrice: 1999,
    badge: "Balanced",
    description: "Bi-weekly contact lens designed to balance freshness, convenience, and recurring usage.",
    image: "/assets/images/gkb/Acuvue-Banner.webp",
    featured: 13,
    summary: "Bi-weekly lens pack with balanced convenience and value.",
    inventory: "Low stock",
    features: ["Bi-weekly cycle", "Soft daily comfort", "Regular wearer value"]
  }, [
    "/assets/images/gkb/Acuvue-Banner.webp",
    "/assets/images/gkb/new_find_store_bg.webp",
    "/assets/images/gkb/GKB_home_service_banner.webp"
  ]),
  withGallery({
    id: "prada-signature-cat-eye",
    slug: "prada-signature-cat-eye",
    name: "Prada Signature Cat Eye",
    category: "Sunglasses",
    type: "Fashion",
    brand: "Prada",
    price: 15990,
    oldPrice: 17490,
    badge: "Luxury",
    description: "Statement cat-eye sunwear with a luxury profile made for high-contrast fashion styling.",
    image: "/assets/images/gkb/Spotlight_PR_Sun.webp",
    featured: 14,
    summary: "Luxury cat-eye sunglasses with bold premium styling.",
    inventory: "In stock",
    features: ["Luxury silhouette", "Statement finish", "Fashion-led sun protection"]
  }, [
    "/assets/images/gkb/Spotlight_PR_Sun.webp",
    "/assets/images/gkb/Spotlight_VE_sun.webp",
    "/assets/images/gkb/NewArrivalBanner_desk_112025.webp"
  ]),
  withGallery({
    id: "maui-jim-sea-drive",
    slug: "maui-jim-sea-drive",
    name: "Maui Jim Sea Drive",
    category: "Sunglasses",
    type: "Polarized",
    brand: "Maui Jim",
    price: 13990,
    oldPrice: 15490,
    badge: "Travel Pick",
    description: "High-clarity premium polarized sunwear tuned for coastal glare, driving, and vacations.",
    image: "/assets/images/gkb/Luxe_Dita.webp",
    featured: 15,
    summary: "Premium travel-ready polarized sunglasses.",
    inventory: "In stock",
    features: ["High-clarity view", "Premium polarization", "Road and holiday ready"]
  }, [
    "/assets/images/gkb/Luxe_Dita.webp",
    "/assets/images/gkb/Luxe_Captaine.webp",
    "/assets/images/gkb/GKB-HomePage-Desktop-Banner-1.webp"
  ]),
  withGallery({
    id: "reading-light-matte",
    slug: "reading-light-matte",
    name: "Reading Light Matte",
    category: "Reading Glasses",
    type: "Lightweight",
    brand: "GKB Select",
    price: 2490,
    oldPrice: 2990,
    badge: "Reader",
    description: "Simple lightweight reading frame for near-vision comfort and neat everyday styling.",
    image: "/assets/images/gkb/cat_thumb_2.webp",
    featured: 16,
    summary: "Lightweight reading frame for near-vision support.",
    inventory: "In stock",
    features: ["Near-vision support", "Lightweight profile", "Clean daily styling"]
  }, [
    "/assets/images/gkb/cat_thumb_2.webp",
    "/assets/images/gkb/new_try_on_bg.webp",
    "/assets/images/gkb/GKB_home_service_banner.webp"
  ]),
  withGallery({
    id: "reader-fold-compact",
    slug: "reader-fold-compact",
    name: "Compact Fold Reader",
    category: "Reading Glasses",
    type: "Foldable",
    brand: "GKB Select",
    price: 3290,
    oldPrice: 3790,
    badge: "Portable",
    description: "Portable foldable reading glasses for customers who want convenience in bags and pockets.",
    image: "/assets/images/gkb/cat_thumb_2.webp",
    featured: 17,
    summary: "Foldable reading eyewear with compact portability.",
    inventory: "Low stock",
    features: ["Portable folding frame", "Travel-ready size", "Quick-access reader"]
  }, [
    "/assets/images/gkb/cat_thumb_2.webp",
    "/assets/images/gkb/new_find_store_bg.webp",
    "/assets/images/gkb/new_try_on_bg.webp"
  ]),
  withGallery({
    id: "office-air-square",
    slug: "office-air-square",
    name: "Office Air Square",
    category: "Eyeglasses",
    type: "Square",
    brand: "Hugo Boss",
    price: 9290,
    oldPrice: 10390,
    badge: "Formal",
    description: "Professional square optical frame with a balanced silhouette for business and daily wear.",
    image: "/assets/images/gkb/Spotlight_DG_Frame.webp",
    featured: 18,
    summary: "Business-ready square prescription frame.",
    inventory: "In stock",
    features: ["Formal profile", "Prescription-ready fit", "Lightweight full-rim build"]
  }, [
    "/assets/images/gkb/Spotlight_DG_Frame.webp",
    "/assets/images/gkb/Spotlight_BE_frame.webp",
    "/assets/images/gkb/cat_thumb_1.webp"
  ])
];

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug) || null;
}

export function getRelatedProducts(slug, limit = 3) {
  const current = getProductBySlug(slug);

  if (!current) {
    return [];
  }

  return products
    .filter(
      (product) =>
        product.slug !== slug && product.category === current.category
    )
    .slice(0, limit);
}

export function syncCatalog(storedCatalog) {
  if (!Array.isArray(storedCatalog) || storedCatalog.length === 0) {
    return products;
  }

  const seedById = new Map(products.map((product) => [product.id, product]));
  const merged = storedCatalog.map((product) => {
    const seed = seedById.get(product.id);

    if (!seed) {
      return product;
    }

    return {
      ...seed,
      ...product,
      image: seed.image,
      gallery: seed.gallery,
      description: seed.description,
      summary: seed.summary,
      features: seed.features,
      badge: seed.badge
    };
  });

  const mergedIds = new Set(merged.map((product) => product.id));

  return [
    ...merged,
    ...products.filter((product) => !mergedIds.has(product.id))
  ].sort((left, right) => left.featured - right.featured);
}
