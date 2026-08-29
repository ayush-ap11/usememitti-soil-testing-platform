export type AdType = "BRAND_PRODUCT" | "GOVT_SCHEME" | "PARTNER_SERVICE";

export interface AdDetail {
  fullTitle: string;
  authorityOrPartner: string;
  overview: string;
  keyBenefits: string[];
  eligibilityCriteria: string[];
  requiredDocuments: string[];
  helpline: string;
  portalUrl: string;
  portalButtonText: string;
}

export interface AdItem {
  id: string;
  type: AdType;
  badgeLabel: string;
  badgeType: "sponsored" | "scheme" | "partner";
  sponsorName: string;
  headline: string;
  description: string;
  imageUrl: string;
  ctaText: string;
  tag: string;
  details: AdDetail;
}

export const MOCK_ADS: AdItem[] = [
  {
    id: "ad-govt-scheme-1",
    type: "GOVT_SCHEME",
    badgeLabel: "Govt Scheme",
    badgeType: "scheme",
    sponsorName: "Ministry of Agriculture & Farmers Welfare",
    headline: "PM Krishi Sinchayee & Soil Subsidy 2026",
    description: "Avail up to 50% DBT subsidy on certified micronutrients, bio-fertilizers, and drip irrigation systems.",
    imageUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80",
    ctaText: "Check Eligibility",
    tag: "National Agriculture Mission",
    details: {
      fullTitle: "Pradhan Mantri Krishi Sinchayee Yojana & Soil Nutrient Enhancement Subsidy",
      authorityOrPartner: "Department of Agriculture and Farmers Welfare (DA&FW)",
      overview: "A national initiative empowering small and marginal farmers with direct financial subsidies on soil testing inputs, certified gypsum/lime amendments, and water-efficient micro-irrigation systems.",
      keyBenefits: [
        "Up to 50% Direct Benefit Transfer (DBT) on verified soil conditioner inputs",
        "Free soil sample testing vouchers at authorized regional testing labs",
        "Subsidized micro-drip kits with 70% assistance for smallholder farmers",
        "Integrated Kisan Call Center agronomist guidance in local languages",
      ],
      eligibilityCriteria: [
        "Indian citizen owning or leasing agricultural land with valid Khasra / Khatauni",
        "Valid UsemeMitti soil test report or Central Soil Health Card",
        "Aadhaar-linked active bank account (for Direct Benefit Transfer)",
      ],
      requiredDocuments: [
        "Aadhaar Card",
        "Land Record (Khatoni/Khasra copy)",
        "Recent Soil Testing Report",
        "Bank Passbook copy",
      ],
      helpline: "Toll-Free Kisan Call Center: 1800-180-1551",
      portalUrl: "https://agricoop.nic.in",
      portalButtonText: "Visit Official DBT Portal",
    },
  },
  {
    id: "ad-partner-kcc-2",
    type: "PARTNER_SERVICE",
    badgeLabel: "Partner Offer",
    badgeType: "partner",
    sponsorName: "State Bank of India (SBI Agri)",
    headline: "Pre-Approved Kisan Credit Limit up to ₹3 Lakh",
    description: "Get subsidized agricultural credit at 4% interest rate with zero collateral by presenting your soil test certificate.",
    imageUrl: "https://images.unsplash.com/photo-1592417817098-8f3d69106a54?auto=format&fit=crop&w=600&q=80",
    ctaText: "Apply with Soil Card",
    tag: "Subsidized Agri-Finance",
    details: {
      fullTitle: "SBI Kisan Credit Card (KCC) Digital Soil-Linked Credit Facility",
      authorityOrPartner: "State Bank of India (Agri Business Division)",
      overview: "Fast-track agricultural crop loan facility designed for progressive farmers. Farmers with recent certified soil health analysis qualify for expedited paperless disbursement and interest subvention.",
      keyBenefits: [
        "Effective interest rate of only 4% per annum with prompt repayment subvention",
        "No collateral security required for credit limits up to ₹1,60,000",
        "Covers crop cultivation costs, fertilizer purchases, and post-harvest storage",
        "Includes complimentary personal accident insurance cover up to ₹50,000",
      ],
      eligibilityCriteria: [
        "All farmers / cultivators / tenant farmers with verified cultivation rights",
        "Age between 18 and 70 years",
        "Certified plot details and active farming operations",
      ],
      requiredDocuments: [
        "Identity & Address Proof (Aadhaar / Voter ID)",
        "Land holding certificate",
        "UsemeMitti Soil Report (digital copy accepted)",
      ],
      helpline: "SBI Agri Helpline: 1800-11-2211",
      portalUrl: "https://sbi.co.in/kcc",
      portalButtonText: "View Bank Offer Details",
    },
  },
  {
    id: "ad-brand-coromandel-3",
    type: "BRAND_PRODUCT",
    badgeLabel: "Sponsored",
    badgeType: "sponsored",
    sponsorName: "Coromandel International Limited",
    headline: "Gromor Ultra Fortified DAP & Zinc Booster",
    description: "Scientifically engineered fertilizer granules with 18% N, 46% P, and 0.5% elemental Zinc for maximum tillering.",
    imageUrl: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=600&q=80",
    ctaText: "Learn More",
    tag: "Fortified Nutrition",
    details: {
      fullTitle: "Coromandel Gromor 18:46:0:0.5 (DAP + Fortified Zinc)",
      authorityOrPartner: "Coromandel Agriscience R&D",
      overview: "Gromor Fortified DAP delivers nitrogen, phosphorus, and zinc in a single homogeneous granule, preventing nutrient segregation in the field and maximizing early seedling vigor.",
      keyBenefits: [
        "Eliminates the need for separate zinc application at sowing time",
        "100% water-soluble phosphorus ensures rapid crown root uptake",
        "Increases crop tillers by up to 18% compared to standard DAP",
        "Available at all certified Useme partner retail counters in Meerut district",
      ],
      eligibilityCriteria: [
        "Recommended for all cereal crops, sugarcane, mustard, and potato plots",
        "Particularly suited for neutral to alkaline soils with zinc depletion",
      ],
      requiredDocuments: [],
      helpline: "Coromandel Toll Free Farmer Advisory: 1800-425-4554",
      portalUrl: "https://coromandel.biz",
      portalButtonText: "Visit Coromandel Agriscience",
    },
  },
];

export function getHomeFeedAd(): AdItem {
  return MOCK_ADS[0]; // Govt scheme on home feed
}

export function getPostReportAd(): AdItem {
  return MOCK_ADS[1]; // SBI Agri KCC / Partner on post-report
}

export function getAdById(id: string): AdItem | undefined {
  return MOCK_ADS.find((ad) => ad.id === id);
}
