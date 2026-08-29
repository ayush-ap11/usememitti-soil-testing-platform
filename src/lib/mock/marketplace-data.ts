export type ProductSourceType = "USEME_OWN" | "THIRD_PARTY" | "AFFILIATE";

export type ProductCategory =
  | "ALL"
  | "FERTILIZERS"
  | "SOIL_AMENDMENTS"
  | "SEEDS"
  | "EQUIPMENT";

export interface ProductSource {
  type: ProductSourceType;
  sellerName: string;
  badgeLabel: string;
  partnerName?: string;
  partnerUrl?: string;
  rating?: number;
  deliveryEstimate: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  unit: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  shortDescription: string;
  fullDescription: string;
  suitableForNutrients: string[]; // e.g. ["nitrogen"], ["zinc", "ph"], ["organic_carbon"]
  targetDeficiency: string;
  benefits: string[];
  applicationDosage: string;
  composition: string;
  source: ProductSource;
  inStock: boolean;
}

export const CATEGORIES: { id: ProductCategory; label: string; count: number }[] = [
  { id: "ALL", label: "All Items", count: 11 },
  { id: "FERTILIZERS", label: "Fertilizers & Nutrients", count: 5 },
  { id: "SOIL_AMENDMENTS", label: "Soil Amendments & Compost", count: 3 },
  { id: "SEEDS", label: "Certified Seeds", count: 2 },
  { id: "EQUIPMENT", label: "Tools & Equipment", count: 2 },
];

export const CATEGORY_TABS = CATEGORIES;

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Neem Coated Urea (46% Nitrogen)",
    category: "FERTILIZERS",
    categoryLabel: "Nitrogen Fertilizer",
    price: 266,
    originalPrice: 300,
    unit: "45 kg Bag",
    rating: 4.9,
    reviewCount: 428,
    imageUrl: "/images/products/npk_fertilizer.jpg",
    shortDescription: "High-grade neem-coated prilled urea for sustained nitrogen release and healthy green crop tillering.",
    fullDescription: "Neem Coated Urea is specially treated with neem oil to slow down nitrogen hydrolysis in the soil. This ensures that the nitrogen is available to the crop throughout its vegetative growth phase rather than leaching away into the subsoil.",
    suitableForNutrients: ["nitrogen"],
    targetDeficiency: "Nitrogen (N) Deficiency",
    benefits: [
      "Slow release minimizes nitrogen leaching by up to 25%",
      "Acts as a natural pest inhibitor against subterranean nematodes",
      "Increases crop chlorophyll density and canopy vigor",
      "Direct government subsidized retail supply via Gramology hubs",
    ],
    applicationDosage: "40-45 kg per acre in split doses (1st at crown root initiation, 2nd at tillering).",
    composition: "Total Nitrogen (N): 46.0% min, Moisture: 1.0% max, Neem Oil Coating: 0.05% min.",
    source: {
      type: "USEME_OWN",
      sellerName: "Gramology Agri Direct",
      badgeLabel: "Sold by Gramology",
      rating: 4.9,
      deliveryEstimate: "Next Day Delivery",
      verified: true,
    },
    inStock: true,
  },
  {
    id: "prod-2",
    name: "Grow-Fol Chelated Multi-Micronutrient Spray",
    category: "FERTILIZERS",
    categoryLabel: "Foliar Nanotechnology",
    price: 225,
    originalPrice: 240,
    unit: "1 Litre Bottle",
    rating: 4.7,
    reviewCount: 184,
    imageUrl: "/images/products/micronutrient_spray.jpg",
    shortDescription: "Balanced chelated liquid micronutrient formula (Fe, Zn, Mn, Cu, B, Mo) for instant foliar absorption.",
    fullDescription: "Chelated Multi-Micronutrient Spray provides essential trace minerals directly through leaf stomata. It prevents hidden nutrient hunger, eliminates chlorosis, and boosts flowering.",
    suitableForNutrients: ["zinc", "iron", "ph"],
    targetDeficiency: "Micronutrient & Zinc Deficiency",
    benefits: [
      "Rapid foliar absorption within 4 hours of spraying",
      "100% chelated trace elements for high bioavailability",
      "Increases crop yield by 12% with zero chemical residue",
      "Compatible with common agricultural spray applications",
    ],
    applicationDosage: "2-3 ml per litre of water (spray at active vegetative and flowering stages).",
    composition: "Fe: 2.5%, Zn: 3.0%, Mn: 1.0%, Cu: 0.5%, B: 0.5%, Mo: 0.1%.",
    source: {
      type: "THIRD_PARTY",
      sellerName: "Kisan Seva Kendra Meerut",
      badgeLabel: "Sold by Kisan Seva Kendra",
      rating: 4.6,
      deliveryEstimate: "2-3 Days Delivery",
      verified: true,
    },
    inStock: true,
  },
  {
    id: "prod-3",
    name: "GrowMax NPK 12-32-16 Complex Fertilizer",
    category: "FERTILIZERS",
    categoryLabel: "Complex Fertilizer",
    price: 1475,
    originalPrice: 1600,
    unit: "50 kg Bag",
    rating: 4.8,
    reviewCount: 96,
    imageUrl: "/images/products/npk_fertilizer.jpg",
    shortDescription: "Premium granulated complex fertilizer supplying Nitrogen, high Phosphorus, and Potassium.",
    fullDescription: "Granular complex fertilizer designed for basal dressing and deep root crown nutrition. Supplies balanced macro-nutrients in every single granule.",
    suitableForNutrients: ["phosphorus", "potassium", "nitrogen"],
    targetDeficiency: "Phosphorus (P) & Potassium Deficit",
    benefits: [
      "Promotes deep root branching and root crown stability",
      "Contains 32% available phosphate for vigorous seed formation",
      "Enhances early seedling vigor against moisture stress",
      "Uniform granulated formulation prevents nutrient segregation",
    ],
    applicationDosage: "50-75 kg per acre during field preparation / basal application.",
    composition: "Total Nitrogen (N): 12.0%, Available P2O5: 32.0%, Water Soluble K2O: 16.0%.",
    source: {
      type: "USEME_OWN",
      sellerName: "Gramology Agri Direct",
      badgeLabel: "Sold by Gramology",
      rating: 4.9,
      deliveryEstimate: "Next Day Delivery",
      verified: true,
    },
    inStock: true,
  },
  {
    id: "prod-4",
    name: "High-Yield MOP Potash (60% K₂O)",
    category: "FERTILIZERS",
    categoryLabel: "Potassium Fertilizer",
    price: 1650,
    originalPrice: 1750,
    unit: "50 kg Bag",
    rating: 4.6,
    reviewCount: 62,
    imageUrl: "/images/products/npk_fertilizer.jpg",
    shortDescription: "Essential potassic fertilizer for disease resistance, water regulation, and grain filling.",
    fullDescription: "Muriate of Potash provides 60% Potassium Oxide (K2O). It activates over 60 plant enzymes responsible for sugar accumulation, stalk strength, and drought tolerance.",
    suitableForNutrients: ["potassium"],
    targetDeficiency: "Potassium (K) Deficit",
    benefits: [
      "Improves grain weight, kernel plumpness, and test weight",
      "Strengthens straw preventing crop lodging during heavy winds",
      "Increases natural resistance to leaf blast and fungal rusts",
      "Maintains cellular turgor pressure during dry spells",
    ],
    applicationDosage: "25-35 kg per acre (apply half at basal and half before flowering).",
    composition: "Water Soluble Potassium (as K2O): 60.0% min, Moisture: 0.5% max.",
    source: {
      type: "THIRD_PARTY",
      sellerName: "Meerut Agro Center",
      badgeLabel: "Sold by Meerut Agro Center",
      rating: 4.5,
      deliveryEstimate: "2-3 Days Delivery",
      verified: true,
    },
    inStock: true,
  },
  {
    id: "prod-5",
    name: "Agri-Boost Zinc Sulphate 33% (Monohydrate)",
    category: "FERTILIZERS",
    categoryLabel: "Micronutrient",
    price: 340,
    originalPrice: 399,
    unit: "5 kg Foil Pouch",
    rating: 4.8,
    reviewCount: 310,
    imageUrl: "/images/products/zinc_sulphate.jpg",
    shortDescription: "High-purity Zinc Sulphate 33% + 15% Sulphur for rapid correction of soil zinc deficiency.",
    fullDescription: "Agri-Boost Zinc Sulphate supplies active Zinc and elemental Sulphur. Essential for chlorophyll synthesis, enzyme activation, and preventing Khaira disease in cereal crops.",
    suitableForNutrients: ["zinc", "ph"],
    targetDeficiency: "Zinc (Zn) Deficiency & Alkaline Soil",
    benefits: [
      "Eliminates white bud in maize and Khaira disease in paddy",
      "Supplies 15% active Sulphur for oilseed synthesis",
      "High solubility for soil incorporation or basal mixing",
      "Accelerates internodal elongation and flowering vigor",
    ],
    applicationDosage: "5-10 kg per acre during field preparation or basal fertilization.",
    composition: "Zinc (as Zn): 33.0% min, Sulphur (as S): 15.0% min.",
    source: {
      type: "AFFILIATE",
      sellerName: "AgroStar Online",
      badgeLabel: "Available on AgroStar",
      partnerName: "AgroStar",
      partnerUrl: "https://agrostar.in/products/zinc-sulphate-33",
      rating: 4.8,
      deliveryEstimate: "3-5 Days via AgroStar",
      verified: true,
    },
    inStock: true,
  },
  {
    id: "prod-6",
    name: "Earth's Gold Premium Organic Vermicompost",
    category: "SOIL_AMENDMENTS",
    categoryLabel: "Organic Soil Conditioner",
    price: 380,
    originalPrice: 450,
    unit: "25 kg Bag",
    rating: 4.9,
    reviewCount: 245,
    imageUrl: "/images/products/vermicompost.jpg",
    shortDescription: "100% pure organic earthworm castings enriched with humic acid and beneficial soil microbes.",
    fullDescription: "Earth's Gold Vermicompost is produced through controlled vermiculture. Packed with humus, plant growth enzymes, and beneficial microbes that restore soil organic carbon (OC) and moisture retention.",
    suitableForNutrients: ["organic_carbon", "ph", "nitrogen"],
    targetDeficiency: "Low Organic Carbon & Weak Soil Biome",
    benefits: [
      "Increases soil organic carbon (OC) and aeration porosity",
      "Restores natural beneficial microbial biodiversity",
      "Buffers soil pH toward neutral (6.8-7.2)",
      "Reduces chemical fertilizer requirements by up to 25%",
    ],
    applicationDosage: "400-800 kg per acre during field preparation.",
    composition: "Organic Carbon: 18% min, Total NPK: 3.5%, C:N Ratio: < 15:1.",
    source: {
      type: "USEME_OWN",
      sellerName: "Gramology Agri Direct",
      badgeLabel: "Sold by Gramology",
      rating: 4.9,
      deliveryEstimate: "Next Day Delivery",
      verified: true,
    },
    inStock: true,
  },
  {
    id: "prod-7",
    name: "Pure Organic Neem Cake Powder",
    category: "SOIL_AMENDMENTS",
    categoryLabel: "Organic Pest Barrier & Nutrition",
    price: 320,
    originalPrice: 380,
    unit: "10 kg Jute Bag",
    rating: 4.8,
    reviewCount: 154,
    imageUrl: "/images/products/neem_cake.jpg",
    shortDescription: "Natural cold-pressed neem seed meal for organic soil nourishment and subterranean pest control.",
    fullDescription: "Neem Cake Powder is a rich organic amendment with natural azadirachtin properties. It controls root grubs, termites, and nematodes while slowly releasing nitrogen and micro-nutrients.",
    suitableForNutrients: ["organic_carbon", "nitrogen"],
    targetDeficiency: "Soil Pest Infestation & Organic Matter Deficit",
    benefits: [
      "Natural bio-nematicide protecting seedling roots",
      "Acts as a biological nitrification inhibitor when mixed with urea",
      "Increases earthworm population and organic carbon",
      "Safe for all fruits, vegetables, and field crops",
    ],
    applicationDosage: "100-200 kg per acre during ploughing.",
    composition: "Nitrogen: 4.0%, Phosphorus: 1.0%, Potassium: 1.5%, Azadirachtin: > 1000 ppm.",
    source: {
      type: "USEME_OWN",
      sellerName: "Gramology Agri Direct",
      badgeLabel: "Sold by Gramology",
      rating: 4.8,
      deliveryEstimate: "Next Day Delivery",
      verified: true,
    },
    inStock: true,
  },
  {
    id: "prod-8",
    name: "Golden Harvest Aurora-71 Certified Hybrid Wheat Seeds",
    category: "SEEDS",
    categoryLabel: "Certified Hybrid Seeds",
    price: 1850,
    originalPrice: 2100,
    unit: "40 kg Sack",
    rating: 4.9,
    reviewCount: 318,
    imageUrl: "/images/products/wheat_seeds.jpg",
    shortDescription: "High-yielding, rust-resistant certified hybrid wheat seed variety tailored for Northern plains.",
    fullDescription: "Aurora-71 Hybrid Wheat Seed offers >96% germination and robust resistance to yellow and brown rust. Bred for optimal tillering and high grain weight in fertile irrigated soils.",
    suitableForNutrients: ["nitrogen", "phosphorus"],
    targetDeficiency: "Low Seed Germination & Crop Disease Risk",
    benefits: [
      "96%+ lab-tested certified germination rate",
      "High tillering capacity with bold, amber-colored grains",
      "Field tolerance to heat stress during terminal grain filling",
      "Yield potential: 22-26 quintals per acre",
    ],
    applicationDosage: "40 kg per acre seed rate.",
    composition: "Purity: 99.0% min, Germination: 96.0% min, Moisture: 12.0% max.",
    source: {
      type: "AFFILIATE",
      sellerName: "BigHaat Seeds",
      badgeLabel: "Available on BigHaat",
      partnerName: "BigHaat",
      partnerUrl: "https://bighaat.com/products/hybrid-wheat-seeds",
      rating: 4.9,
      deliveryEstimate: "3-4 Days via BigHaat",
      verified: true,
    },
    inStock: true,
  },
  {
    id: "prod-10",
    name: "Digital 3-in-1 Soil pH, Moisture & Sunlight Probe",
    category: "EQUIPMENT",
    categoryLabel: "Agritech Testing Tool",
    price: 799,
    originalPrice: 1200,
    unit: "1 Unit Device",
    rating: 4.5,
    reviewCount: 89,
    imageUrl: "/images/fields/digital_probe_testing.jpg",
    shortDescription: "Instant battery-free analog probe for field testing soil pH, root depth moisture, and light levels.",
    fullDescription: "Dual-probe field sensor designed for quick spot-checking in plots without needing batteries. Essential for tracking soil moisture before irrigation and monitoring pH changes after applying gypsum or lime.",
    suitableForNutrients: ["ph"],
    targetDeficiency: "Field Moisture & pH Monitoring",
    benefits: [
      "No battery required — operates using galvanic soil potential",
      "Dual copper & aluminum probes for fast reading",
      "Helps prevent over-irrigation and root rot",
      "Simple toggle switch between pH and moisture modes",
    ],
    applicationDosage: "Insert 10-15 cm deep into moist plot soil and read dial after 60 seconds.",
    composition: "Reinforced ABS casing, 20cm dual metal probe pins.",
    source: {
      type: "AFFILIATE",
      sellerName: "Amazon AgriHub",
      badgeLabel: "Available on Amazon",
      partnerName: "Amazon India",
      partnerUrl: "https://amazon.in/dp/soil-probe-3in1",
      rating: 4.4,
      deliveryEstimate: "2-3 Days via Amazon Prime",
      verified: true,
    },
    inStock: true,
  },
  {
    id: "prod-11",
    name: "Gramology 16L Double Motor Battery Knapsack Sprayer",
    category: "EQUIPMENT",
    categoryLabel: "Farm Sprayer Equipment",
    price: 2899,
    originalPrice: 3500,
    unit: "Complete Kit + 4 Nozzles",
    rating: 4.9,
    reviewCount: 340,
    imageUrl: "/images/products/micronutrient_spray.jpg",
    shortDescription: "Heavy-duty 12V 12Ah lithium battery sprayer with dual high-pressure pump for foliar nutrition and pest sprays.",
    fullDescription: "Engineered for Indian farm conditions with padded back straps, stainless steel telescopic lance, and dual-motor power that creates an ultra-fine micron mist for maximum spray adhesion.",
    suitableForNutrients: ["nitrogen", "zinc"],
    targetDeficiency: "Foliar Fertilizer & Micro Spraying",
    benefits: [
      "Sprays up to 25-30 tanks (400 Litres) on a single battery charge",
      "Double motor delivers up to 130 PSI pressure for tall crop penetration",
      "Includes 4 interchangeable brass and plastic nozzles",
      "1-year official Gramology direct warranty with replacement parts",
    ],
    applicationDosage: "Ideal for foliar Nano Urea, micronutrient mixes, and bio-pesticides.",
    composition: "16L UV-stabilized HDPE tank, 12V 12Ah battery, 8L/min dual pump.",
    source: {
      type: "USEME_OWN",
      sellerName: "Gramology Agri Direct",
      badgeLabel: "Sold by Gramology",
      rating: 4.9,
      deliveryEstimate: "Next Day Delivery",
      verified: true,
    },
    inStock: true,
  },

];

export function getProducts(): Product[] {
  return MOCK_PRODUCTS;
}

export function getProductById(id: string): Product | undefined {
  return MOCK_PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  if (category === "ALL") return MOCK_PRODUCTS;
  return MOCK_PRODUCTS.filter((p) => p.category === category);
}

export function getContextualProductsForDeficiencies(
  deficiencies: string[]
): Product[] {
  const matched = MOCK_PRODUCTS.filter((p) =>
    p.suitableForNutrients.some((n) => deficiencies.includes(n.toLowerCase()))
  );

  // If matched is less than 3, fill with diverse high-rated products
  if (matched.length < 3) {
    const remaining = MOCK_PRODUCTS.filter((p) => !matched.includes(p));
    return [...matched, ...remaining].slice(0, 3);
  }

  // Pick diverse sources (e.g. 1 Useme, 1 Third-party, 1 Affiliate if possible)
  return matched.slice(0, 3);
}
