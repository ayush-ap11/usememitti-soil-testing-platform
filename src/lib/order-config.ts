export type PackageType = "BASIC" | "COMPREHENSIVE" | "PH_MICRO" | "CUSTOM";
export type ServiceOption = "ON_SITE" | "PICKUP";
export type PaymentMethod = "UPI" | "CASH_ON_SERVICE";
export type TimeSlot = "MORNING" | "AFTERNOON" | "EVENING";

export interface SoilPackage {
  key: PackageType;
  price: number;
  iconName: string;
  parameters: string[];
}

export const PACKAGES: SoilPackage[] = [
  {
    key: "BASIC",
    price: 499,
    iconName: "Beaker",
    parameters: ["Nitrogen", "Phosphorus", "Potassium"],
  },
  {
    key: "COMPREHENSIVE",
    price: 1299,
    iconName: "ClipboardCheck",
    parameters: ["NPK", "pH", "Organic Carbon", "EC"],
  },
  {
    key: "PH_MICRO",
    price: 999,
    iconName: "Leaf",
    parameters: ["pH", "Iron", "Zinc", "Manganese", "Boron"],
  },
  {
    key: "CUSTOM",
    price: 1999,
    iconName: "Sprout",
    parameters: ["Tailored parameters", "Multi-depth sampling"],
  },
];

export interface ServiceChoice {
  key: ServiceOption;
  fee: number;
  turnaround: string;
}

export const SERVICE_OPTIONS: ServiceChoice[] = [
  { key: "ON_SITE", fee: 200, turnaround: "24-48 hours" },
  { key: "PICKUP", fee: 0, turnaround: "3-5 days" },
];

export interface TestStep {
  id: string;
  labelKey: string;
  descKey: string;
  iconName: string;
  included: boolean;
}

export const TEST_STEPS: TestStep[] = [
  {
    id: "site_photo",
    labelKey: "stepSitePhoto",
    descKey: "stepSitePhotoDesc",
    iconName: "Camera",
    included: true,
  },
  {
    id: "sample_collection",
    labelKey: "stepSampleCollection",
    descKey: "stepSampleCollectionDesc",
    iconName: "TestTube",
    included: true,
  },
  {
    id: "depth_marking",
    labelKey: "stepDepthMarking",
    descKey: "stepDepthMarkingDesc",
    iconName: "Ruler",
    included: true,
  },
  {
    id: "bagging_labeling",
    labelKey: "stepBagging",
    descKey: "stepBaggingDesc",
    iconName: "Tag",
    included: true,
  },
  {
    id: "reading_handoff",
    labelKey: "stepReading",
    descKey: "stepReadingDesc",
    iconName: "Microscope",
    included: true,
  },
];

export interface AddOn {
  id: string;
  labelKey: string;
  price: number;
}

export const ADD_ONS: AddOn[] = [
  { id: "extra_depth", labelKey: "addOnExtraDepth", price: 150 },
  { id: "priority_lab", labelKey: "addOnPriority", price: 300 },
  { id: "organic_carbon", labelKey: "addOnOrganicCarbon", price: 200 },
  { id: "texture", labelKey: "addOnTexture", price: 250 },
];

export function getPackagePrice(type: PackageType): number {
  return PACKAGES.find((p) => p.key === type)?.price ?? 0;
}

export function getServiceFee(option: ServiceOption): number {
  return SERVICE_OPTIONS.find((s) => s.key === option)?.fee ?? 0;
}

export function getAddOnPrice(id: string): number {
  return ADD_ONS.find((a) => a.id === id)?.price ?? 0;
}

export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
