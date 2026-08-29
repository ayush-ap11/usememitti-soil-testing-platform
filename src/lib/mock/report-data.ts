import type { Order, Plot, User } from "@/db/schema";
import { PackageType } from "@/lib/order-config";

export type NutrientStatus = "LOW" | "OPTIMAL" | "HIGH";

export interface NutrientItem {
  key: string;
  name: string;
  symbol: string;
  value: number;
  unit: string;
  status: NutrientStatus;
  minNormal: number;
  maxNormal: number;
  gaugePercent: number; // 0 to 100 for gauge visualization
  interpretation: string;
  impactTag: string;
}

export interface RecommendationItem {
  id: string;
  title: string;
  category: "FERTILIZER" | "ORGANIC" | "AMENDMENT";
  dosage: string;
  timing: string;
  targetNutrient: string;
  purpose: string;
  benefits: string;
  priority: "HIGH" | "MEDIUM" | "OPTIONAL";
}

export interface VisitPhotoItem {
  id: string;
  stepId: string;
  title: string;
  url: string;
  lat: number;
  lng: number;
  capturedAt: string;
}

export interface SoilReport {
  id: string;
  orderId: number;
  reportDate: string;
  farmerId: number;
  farmerName: string;
  farmerPhone: string;
  farmerVillage: string;
  farmerDistrict: string;
  farmerState: string;
  plotId: number;
  plotName: string;
  plotSizeAcres: string;
  packageType: PackageType;
  packageName: string;
  overallScore: number; // 0 to 100
  overallRating: "Needs Immediate Care" | "Moderate / Needs Enrichment" | "Good Soil Health" | "Optimal Fertility";
  summaryText: string;
  nutrients: NutrientItem[];
  recommendations: RecommendationItem[];
  visitPhotos: VisitPhotoItem[];
  verificationCode: string;
  labName: string;
  labScientist: string;
}

export const INITIAL_REPORTS: SoilReport[] = [
  {
    id: "REP-2026-101",
    orderId: 101,
    reportDate: "29 Aug 2026",
    farmerId: 1,
    farmerName: "Ram Singh",
    farmerPhone: "+91 98765 43210",
    farmerVillage: "Bhadoli",
    farmerDistrict: "Meerut",
    farmerState: "Uttar Pradesh",
    plotId: 1,
    plotName: "North Field",
    plotSizeAcres: "2.50",
    packageType: "COMPREHENSIVE",
    packageName: "Comprehensive Soil Profile",
    overallScore: 72,
    overallRating: "Moderate / Needs Enrichment",
    summaryText: "Soil is slightly alkaline with low Nitrogen and moderate Phosphorus. Potassium is in optimal range. Immediate nitrogen top-dressing and organic carbon enhancement are recommended for optimum grain tillering.",
    nutrients: [
      {
        key: "nitrogen",
        name: "Nitrogen",
        symbol: "N",
        value: 178,
        unit: "kg/ha",
        status: "LOW",
        minNormal: 280,
        maxNormal: 560,
        gaugePercent: 28,
        interpretation: "Nitrogen is low — your soil needs more nitrogen for healthy leafy vegetative growth, green color, and vigor.",
        impactTag: "Crucial for Vegetative Growth",
      },
      {
        key: "phosphorus",
        name: "Phosphorus",
        symbol: "P",
        value: 19.5,
        unit: "kg/ha",
        status: "LOW",
        minNormal: 23,
        maxNormal: 56,
        gaugePercent: 32,
        interpretation: "Phosphorus is slightly below optimal — critical for robust root development, early seedling strength, and flowering.",
        impactTag: "Root & Seed Development",
      },
      {
        key: "potassium",
        name: "Potassium",
        symbol: "K",
        value: 235,
        unit: "kg/ha",
        status: "OPTIMAL",
        minNormal: 145,
        maxNormal: 280,
        gaugePercent: 68,
        interpretation: "Potassium is in the optimal range — good disease resistance, water regulation, and grain filling capability.",
        impactTag: "Disease Resistance & Quality",
      },
      {
        key: "ph",
        name: "Soil Reaction",
        symbol: "pH",
        value: 7.8,
        unit: "pH",
        status: "HIGH",
        minNormal: 6.5,
        maxNormal: 7.5,
        gaugePercent: 82,
        interpretation: "Soil is slightly alkaline (pH 7.8) — micronutrient availability like Zinc and Iron may be slightly locked.",
        impactTag: "Nutrient Absorption Index",
      },
      {
        key: "organic_carbon",
        name: "Organic Carbon",
        symbol: "OC",
        value: 0.42,
        unit: "%",
        status: "LOW",
        minNormal: 0.50,
        maxNormal: 0.75,
        gaugePercent: 35,
        interpretation: "Organic carbon is low — adding compost or green manure will improve soil moisture retention and microbial life.",
        impactTag: "Soil Biology & Structure",
      },
      {
        key: "ec",
        name: "Electrical Conductivity",
        symbol: "EC",
        value: 0.65,
        unit: "dS/m",
        status: "OPTIMAL",
        minNormal: 0.0,
        maxNormal: 1.0,
        gaugePercent: 55,
        interpretation: "EC is well within normal safe limits — no salinity risk detected in this plot.",
        impactTag: "Salinity Index",
      },
    ],
    recommendations: [
      {
        id: "rec-1",
        title: "Urea Application (Nitrogen Boost)",
        category: "FERTILIZER",
        dosage: "45 kg / acre (in 2 split doses)",
        timing: "1st dose at first irrigation (21 days), 2nd dose at tillering stage (45 days)",
        targetNutrient: "Nitrogen (N) Deficiency",
        purpose: "Accelerates leaf elongation and strengthens tillers.",
        benefits: "Can boost crop vegetative biomass by 15-20%.",
        priority: "HIGH",
      },
      {
        id: "rec-2",
        title: "DAP / Single Super Phosphate (SSP)",
        category: "FERTILIZER",
        dosage: "35 kg / acre SSP OR 20 kg / acre DAP",
        timing: "Basal application during last ploughing before sowing",
        targetNutrient: "Phosphorus (P) Correction",
        purpose: "Promotes deep root penetration and healthy root crown establishment.",
        benefits: "Increases root mass and drought resilience.",
        priority: "HIGH",
      },
      {
        id: "rec-3",
        title: "Farmyard Manure / Vermicompost",
        category: "ORGANIC",
        dosage: "2.0 tonnes / acre FYM or 800 kg / acre Vermicompost",
        timing: "Broadcast 15-20 days prior to crop sowing",
        targetNutrient: "Organic Carbon (OC) & Microbial Health",
        purpose: "Restores beneficial soil microbes and water holding capacity.",
        benefits: "Enhances fertilizer use efficiency and buffers soil pH.",
        priority: "MEDIUM",
      },
      {
        id: "rec-4",
        title: "Zinc Sulphate (21% Zn) Soil Application",
        category: "AMENDMENT",
        dosage: "10 kg / acre Zinc Sulphate",
        timing: "Apply along with basal fertilizer",
        targetNutrient: "Micronutrient Availability in Alkaline Soil",
        purpose: "Prevents Khaira disease in paddy and chlorosis in wheat.",
        benefits: "Improves chlorophyll synthesis and grain weight.",
        priority: "OPTIONAL",
      },
    ],
    visitPhotos: [
      {
        id: "photo-1",
        stepId: "site_photo",
        title: "North Field Overview",
        url: "/images/fields/farm_field_overview.jpg",
        lat: 28.9845,
        lng: 77.7064,
        capturedAt: "29 Aug 2026, 10:08 AM",
      },
      {
        id: "photo-2",
        stepId: "sample_collection",
        title: "Core Sample Extraction",
        url: "/images/fields/soil_core_sampling.jpg",
        lat: 28.9846,
        lng: 77.7066,
        capturedAt: "29 Aug 2026, 10:14 AM",
      },
      {
        id: "photo-3",
        stepId: "depth_marking",
        title: "15cm Topsoil Depth Mark",
        url: "/images/fields/digital_probe_testing.jpg",
        lat: 28.9845,
        lng: 77.7063,
        capturedAt: "29 Aug 2026, 10:20 AM",
      },
    ],

    verificationCode: "UM-2026-N77A-MEERUT-101",
    labName: "UsemeMitti Agritech Soil Testing Hub, Meerut Zone",
    labScientist: "Dr. K. Sharma (Ph.D Soil Agronomy)",
  },
  {
    id: "REP-2026-098",
    orderId: 98,
    reportDate: "15 Jul 2026",
    farmerId: 1,
    farmerName: "Ram Singh",
    farmerPhone: "+91 98765 43210",
    farmerVillage: "Bhadoli",
    farmerDistrict: "Meerut",
    farmerState: "Uttar Pradesh",
    plotId: 2,
    plotName: "South Field",
    plotSizeAcres: "1.75",
    packageType: "BASIC",
    packageName: "Basic NPK Package",
    overallScore: 84,
    overallRating: "Good Soil Health",
    summaryText: "Excellent baseline fertility with balanced NPK levels. Soil is primed for sugarcane planting with routine maintenance dosing.",
    nutrients: [
      {
        key: "nitrogen",
        name: "Nitrogen",
        symbol: "N",
        value: 310,
        unit: "kg/ha",
        status: "OPTIMAL",
        minNormal: 280,
        maxNormal: 560,
        gaugePercent: 60,
        interpretation: "Nitrogen is optimal — supports vigorous green growth and stalk development.",
        impactTag: "Stalk & Leaf Health",
      },
      {
        key: "phosphorus",
        name: "Phosphorus",
        symbol: "P",
        value: 34.2,
        unit: "kg/ha",
        status: "OPTIMAL",
        minNormal: 23,
        maxNormal: 56,
        gaugePercent: 58,
        interpretation: "Phosphorus is optimal — excellent root establishment and energy transfer.",
        impactTag: "Root Strength",
      },
      {
        key: "potassium",
        name: "Potassium",
        symbol: "K",
        value: 195,
        unit: "kg/ha",
        status: "OPTIMAL",
        minNormal: 145,
        maxNormal: 280,
        gaugePercent: 54,
        interpretation: "Potassium is optimal — strengthens plant stems and improves sucrose accumulation in sugarcane.",
        impactTag: "Brix & Sugar Yield",
      },
    ],
    recommendations: [
      {
        id: "rec-south-1",
        title: "Balanced NPK Maintenance Blend",
        category: "FERTILIZER",
        dosage: "30 kg / acre 12:32:16 Complex",
        timing: "Basal dressing at cane planting",
        targetNutrient: "Maintain Nutrient Equilibrium",
        purpose: "Maintains optimal soil reserve without depleting micronutrients.",
        benefits: "Sustains 45-50 tonnes/acre sugarcane yield.",
        priority: "MEDIUM",
      },
      {
        id: "rec-south-2",
        title: "Trichoderma Enriched Compost",
        category: "ORGANIC",
        dosage: "1.5 tonnes / acre",
        timing: "Field preparation",
        targetNutrient: "Soil Health & Root Rot Prevention",
        purpose: "Prevents red rot and soil-borne fungal pathogens.",
        benefits: "Improves organic carbon and ratoon vigor.",
        priority: "OPTIONAL",
      },
    ],
    visitPhotos: [
      {
        id: "photo-s1",
        stepId: "site_photo",
        title: "South Field Baseline",
        url: "/images/fields/farm_field_overview.jpg",
        lat: 28.982,
        lng: 77.704,
        capturedAt: "15 Jul 2026, 09:30 AM",
      },
      {
        id: "photo-s2",
        stepId: "sample_collection",
        title: "Soil Core Sampling",
        url: "/images/fields/soil_core_sampling.jpg",
        lat: 28.982,
        lng: 77.704,
        capturedAt: "15 Jul 2026, 09:45 AM",
      },
    ],
    verificationCode: "UM-2026-S77B-MEERUT-098",
    labName: "UsemeMitti Agritech Soil Testing Hub, Meerut Zone",
    labScientist: "Dr. K. Sharma (Ph.D Soil Agronomy)",
  },
  {
    id: "REP-2026-103",
    orderId: 103,
    reportDate: "29 Aug 2026",
    farmerId: 1,
    farmerName: "Ram Singh",
    farmerPhone: "+91 98765 43210",
    farmerVillage: "Bhadoli",
    farmerDistrict: "Meerut",
    farmerState: "Uttar Pradesh",
    plotId: 1,
    plotName: "North Field",
    plotSizeAcres: "2.50",
    packageType: "BASIC",
    packageName: "Basic NPK Soil Analysis",
    overallScore: 76,
    overallRating: "Good Soil Health",
    summaryText: "Soil exhibits healthy baseline fertility with low Nitrogen and optimal Phosphorus and Potassium. Fast-acting Nitrogen application is advised for vegetative growth.",
    nutrients: [
      {
        key: "nitrogen",
        name: "Nitrogen",
        symbol: "N",
        value: 195,
        unit: "kg/ha",
        status: "LOW",
        minNormal: 280,
        maxNormal: 560,
        gaugePercent: 30,
        interpretation: "Nitrogen is low — your soil needs nitrogen replenishment for healthy leaf and shoot development.",
        impactTag: "Vegetative Growth",
      },
      {
        key: "phosphorus",
        name: "Phosphorus",
        symbol: "P",
        value: 28.4,
        unit: "kg/ha",
        status: "OPTIMAL",
        minNormal: 23,
        maxNormal: 56,
        gaugePercent: 55,
        interpretation: "Phosphorus is optimal — supports strong root system establishment and uniform grain filling.",
        impactTag: "Root Growth",
      },
      {
        key: "potassium",
        name: "Potassium",
        symbol: "K",
        value: 210,
        unit: "kg/ha",
        status: "OPTIMAL",
        minNormal: 145,
        maxNormal: 280,
        gaugePercent: 62,
        interpretation: "Potassium is optimal — providing natural protection against water stress and disease.",
        impactTag: "Plant Immunity",
      },
    ],
    recommendations: [
      {
        id: "rec-103-1",
        title: "Urea Application (Split Dosing)",
        category: "FERTILIZER",
        dosage: "40 kg / acre",
        timing: "Apply at 1st irrigation & tillering stage",
        targetNutrient: "Nitrogen Deficit",
        purpose: "Accelerates leaf elongation and boosts tillering vigor.",
        benefits: "Increases yield potential by up to 18%.",
        priority: "HIGH",
      },
      {
        id: "rec-103-2",
        title: "Compost & Bio-fertilizer (Azotobacter)",
        category: "ORGANIC",
        dosage: "1.0 tonne FYM + 2 kg Azotobacter / acre",
        timing: "During field preparation",
        targetNutrient: "Biological Nitrogen Fixation",
        purpose: "Enhances soil microbial health and moisture retention.",
        benefits: "Reduces fertilizer cost over the season.",
        priority: "MEDIUM",
      },
    ],
    visitPhotos: [
      {
        id: "photo-103-1",
        stepId: "site_photo",
        title: "North Field Sampling Site",
        url: "/images/fields/farm_field_overview.jpg",
        lat: 28.9845,
        lng: 77.7064,
        capturedAt: "29 Aug 2026, 11:30 AM",
      },
      {
        id: "photo-103-2",
        stepId: "sample_collection",
        title: "Core Extraction",
        url: "/images/fields/soil_core_sampling.jpg",
        lat: 28.9845,
        lng: 77.7064,
        capturedAt: "29 Aug 2026, 11:45 AM",
      },
    ],
    verificationCode: "UM-2026-N77A-MEERUT-103",
    labName: "UsemeMitti Agritech Soil Testing Hub, Meerut Zone",
    labScientist: "Dr. K. Sharma (Ph.D Soil Agronomy)",
  },
];


export function generateReportForOrder(
  order: Order,
  plot?: Plot,
  user?: User
): SoilReport {
  const existing = INITIAL_REPORTS.find((r) => r.orderId === order.id);
  if (existing) return existing;

  const pkgType = order.packageType as PackageType;
  const isBasic = pkgType === "BASIC";
  const isPhMicro = pkgType === "PH_MICRO";
  const isCustom = pkgType === "CUSTOM";

  const nutrients: NutrientItem[] = [];

  // NPK
  if (!isPhMicro) {
    nutrients.push({
      key: "nitrogen",
      name: "Nitrogen",
      symbol: "N",
      value: 195,
      unit: "kg/ha",
      status: "LOW",
      minNormal: 280,
      maxNormal: 560,
      gaugePercent: 30,
      interpretation: "Nitrogen is low — your soil needs more for healthy leaf and shoot growth.",
      impactTag: "Vegetative Growth",
    });
    nutrients.push({
      key: "phosphorus",
      name: "Phosphorus",
      symbol: "P",
      value: 28.4,
      unit: "kg/ha",
      status: "OPTIMAL",
      minNormal: 23,
      maxNormal: 56,
      gaugePercent: 55,
      interpretation: "Phosphorus is optimal — supporting healthy root crown formation and flowering.",
      impactTag: "Root Growth",
    });
    nutrients.push({
      key: "potassium",
      name: "Potassium",
      symbol: "K",
      value: 210,
      unit: "kg/ha",
      status: "OPTIMAL",
      minNormal: 145,
      maxNormal: 280,
      gaugePercent: 62,
      interpretation: "Potassium is optimal — providing good natural resistance against pests and water stress.",
      impactTag: "Plant Immunity",
    });
  }

  // pH and Micro
  if (isPhMicro || !isBasic) {
    nutrients.push({
      key: "ph",
      name: "Soil pH",
      symbol: "pH",
      value: 7.2,
      unit: "pH",
      status: "OPTIMAL",
      minNormal: 6.5,
      maxNormal: 7.5,
      gaugePercent: 52,
      interpretation: "Soil pH is in the sweet spot (Neutral 7.2) — excellent for maximum fertilizer uptake.",
      impactTag: "Absorption Index",
    });
    nutrients.push({
      key: "zinc",
      name: "Available Zinc",
      symbol: "Zn",
      value: 0.48,
      unit: "ppm",
      status: "LOW",
      minNormal: 0.60,
      maxNormal: 1.50,
      gaugePercent: 26,
      interpretation: "Zinc is low — leaves may exhibit white or pale streaks, reducing crop photosynthesis.",
      impactTag: "Enzyme Activation",
    });
    nutrients.push({
      key: "iron",
      name: "Available Iron",
      symbol: "Fe",
      value: 5.8,
      unit: "ppm",
      status: "OPTIMAL",
      minNormal: 4.5,
      maxNormal: 9.0,
      gaugePercent: 60,
      interpretation: "Iron levels are optimal — essential for rich green chlorophyll creation.",
      impactTag: "Chlorophyll Synthesis",
    });
  }

  if (isCustom || pkgType === "COMPREHENSIVE") {
    nutrients.push({
      key: "organic_carbon",
      name: "Organic Carbon",
      symbol: "OC",
      value: 0.58,
      unit: "%",
      status: "OPTIMAL",
      minNormal: 0.50,
      maxNormal: 0.75,
      gaugePercent: 58,
      interpretation: "Organic carbon is adequate — supports healthy soil microbial biome and aeration.",
      impactTag: "Soil Structure",
    });
  }

  const recommendations: RecommendationItem[] = [
    {
      id: `rec-order-${order.id}-1`,
      title: "Urea Application (Split Dosing)",
      category: "FERTILIZER",
      dosage: "40 kg / acre",
      timing: "Apply at 1st irrigation & tillering stage",
      targetNutrient: "Nitrogen Deficit",
      purpose: "Boosts leaf expansion and enhances crop vigor.",
      benefits: "Increases yield potential by up to 18%.",
      priority: "HIGH",
    },
    {
      id: `rec-order-${order.id}-2`,
      title: "Zinc Sulphate (21%) Spray / Soil Mix",
      category: "FERTILIZER",
      dosage: "5 kg / acre soil application or 0.5% foliar spray",
      timing: "Basal dressing or 30 days after sowing",
      targetNutrient: "Zinc Deficiency",
      purpose: "Eliminates leaf chlorosis and promotes uniform flowering.",
      benefits: "Prevents grain sterility and boosts seed count.",
      priority: "HIGH",
    },
    {
      id: `rec-order-${order.id}-3`,
      title: "Compost & Bio-fertilizer (Azotobacter)",
      category: "ORGANIC",
      dosage: "1.0 tonne FYM + 2 kg Azotobacter / acre",
      timing: "During last ploughing",
      targetNutrient: "Biological Nitrogen Fixation",
      purpose: "Reduces synthetic fertilizer cost by 20% over 2 seasons.",
      benefits: "Long-term soil health and improved moisture holding.",
      priority: "MEDIUM",
    },
  ];

  return {
    id: `REP-2026-${order.id}`,
    orderId: order.id,
    reportDate: new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    farmerId: user?.id ?? 1,
    farmerName: user?.name ?? "Ram Singh",
    farmerPhone: user?.phone ?? "+91 98765 43210",
    farmerVillage: user?.village ?? "Bhadoli",
    farmerDistrict: user?.district ?? "Meerut",
    farmerState: user?.state ?? "Uttar Pradesh",
    plotId: plot?.id ?? order.plotId,
    plotName: plot?.name ?? "My Plot",
    plotSizeAcres: plot?.sizeAcres ?? "2.0",
    packageType: pkgType,
    packageName: pkgType.replace("_", " ") + " Soil Analysis",
    overallScore: 76,
    overallRating: "Good Soil Health",
    summaryText: "Soil demonstrates healthy nutrient dynamics with specific nitrogen and micronutrient enhancements required for maximum yield.",
    nutrients,
    recommendations,
    visitPhotos: [
      {
        id: `photo-ord-${order.id}-1`,
        stepId: "site_photo",
        title: "Plot Overview",
        url: "/images/fields/farm_field_overview.jpg",
        lat: Number(plot?.lat || "28.9845"),
        lng: Number(plot?.lng || "77.7064"),
        capturedAt: "Today, 10:15 AM",
      },
      {
        id: `photo-ord-${order.id}-2`,
        stepId: "sample_collection",
        title: "Soil Core Collection",
        url: "/images/fields/soil_core_sampling.jpg",
        lat: Number(plot?.lat || "28.9845"),
        lng: Number(plot?.lng || "77.7064"),
        capturedAt: "Today, 10:25 AM",
      },
    ],
    verificationCode: `UM-2026-${plot?.name.toUpperCase().slice(0, 3) || "PLT"}-${order.id}`,
    labName: "UsemeMitti Agritech Soil Testing Hub, Meerut Zone",
    labScientist: "Dr. K. Sharma (Ph.D Soil Agronomy)",
  };
}

