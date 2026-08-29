import { MOCK_PRODUCTS, Product } from "./marketplace-data";
import { MOCK_ADS, AdItem } from "./ads-data";
import { getOrders, getPlots, getReports, SoilReport } from "./store";
import { Order, Plot } from "@/db/schema";

export interface AdminAgent {
  id: string;
  name: string;
  phone: string;
  rating: number;
  completedJobs: number;
  activeJobs: number;
  coverageSector: string;
  status: "AVAILABLE" | "ON_FIELD" | "OFF_DUTY";
  avatarUrl: string;
}

export interface LabSampleItem {
  id: string;
  orderId: number;
  barcode: string;
  farmerName: string;
  plotName: string;
  packageType: string;
  collectedAt: string;
  receivedAtLab?: string;
  currentStage: "IN_TRANSIT" | "LAB_RECEIVED" | "SPECTROSCOPY_RUN" | "QA_VERIFICATION" | "REPORT_GENERATED";
  stageProgress: number; // 0 to 100
  assignedLabTech: string;
}

export interface FarmerRecord {
  id: number;
  name: string;
  phone: string;
  village: string;
  district: string;
  state: string;
  totalPlots: number;
  totalAcreage: string;
  totalOrders: number;
  latestHealthScore: number;
  registeredDate: string;
}

export interface AdPerformanceItem {
  ad: AdItem;
  placementZone: "Home Feed" | "Post-Report View";
  impressions: number;
  clicks: number;
  ctr: string;
  conversions: number;
  status: "ACTIVE" | "PAUSED";
}

export const MOCK_ADMIN_AGENTS: AdminAgent[] = [
  {
    id: "agent-1",
    name: "Vikram Sharma",
    phone: "+91 98765 11223",
    rating: 4.9,
    completedJobs: 142,
    activeJobs: 2,
    coverageSector: "Meerut North (Bhadoli, Sardhana)",
    status: "ON_FIELD",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "agent-2",
    name: "Amit Patel",
    phone: "+91 98765 22334",
    rating: 4.8,
    completedJobs: 98,
    activeJobs: 1,
    coverageSector: "Meerut East (Mawana, Hastinapur)",
    status: "AVAILABLE",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "agent-3",
    name: "Rajesh Tyagi",
    phone: "+91 98765 33445",
    rating: 4.7,
    completedJobs: 115,
    activeJobs: 0,
    coverageSector: "Meerut South (Modinagar, Partapur)",
    status: "AVAILABLE",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "agent-4",
    name: "Dinesh Verma",
    phone: "+91 98765 44556",
    rating: 4.9,
    completedJobs: 84,
    activeJobs: 1,
    coverageSector: "Meerut West (Daurala, Rohta)",
    status: "ON_FIELD",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
  },
];

export const MOCK_LAB_QUEUE: LabSampleItem[] = [
  {
    id: "LAB-SMP-102",
    orderId: 102,
    barcode: "UM-LAB-2026-SOU-102",
    farmerName: "Ram Singh",
    plotName: "South Field",
    packageType: "Basic NPK",
    collectedAt: "Yesterday, 02:40 PM",
    receivedAtLab: "Today, 09:15 AM",
    currentStage: "SPECTROSCOPY_RUN",
    stageProgress: 50,
    assignedLabTech: "Dr. Arvind Rao (Lead Spectroscopist)",
  },
  {
    id: "LAB-SMP-104",
    orderId: 104,
    barcode: "UM-LAB-2026-EAS-104",
    farmerName: "Karan Singh",
    plotName: "Sugarcane Belt East",
    packageType: "Comprehensive Profile",
    collectedAt: "Today, 11:30 AM",
    receivedAtLab: "Today, 01:20 PM",
    currentStage: "LAB_RECEIVED",
    stageProgress: 25,
    assignedLabTech: "Pooja Verma (Lab Chemist)",
  },
  {
    id: "LAB-SMP-105",
    orderId: 105,
    barcode: "UM-LAB-2026-PAS-105",
    farmerName: "Suresh Chaudhary",
    plotName: "Canal Side Orchard",
    packageType: "pH + Micronutrients",
    collectedAt: "Today, 08:45 AM",
    receivedAtLab: "Today, 10:00 AM",
    currentStage: "QA_VERIFICATION",
    stageProgress: 75,
    assignedLabTech: "Dr. K. Swaminathan (QA Agronomist)",
  },
];

export const MOCK_FARMERS: FarmerRecord[] = [
  {
    id: 1,
    name: "Ram Singh",
    phone: "+91 98765 43210",
    village: "Bhadoli",
    district: "Meerut",
    state: "Uttar Pradesh",
    totalPlots: 2,
    totalAcreage: "4.25 Acres",
    totalOrders: 3,
    latestHealthScore: 78,
    registeredDate: "12 Jan 2026",
  },
  {
    id: 2,
    name: "Suresh Chaudhary",
    phone: "+91 98765 43299",
    village: "Sardhana",
    district: "Meerut",
    state: "Uttar Pradesh",
    totalPlots: 3,
    totalAcreage: "7.80 Acres",
    totalOrders: 2,
    latestHealthScore: 65,
    registeredDate: "18 Jan 2026",
  },
  {
    id: 3,
    name: "Karan Singh",
    phone: "+91 98765 99887",
    village: "Mawana",
    district: "Meerut",
    state: "Uttar Pradesh",
    totalPlots: 1,
    totalAcreage: "3.50 Acres",
    totalOrders: 1,
    latestHealthScore: 82,
    registeredDate: "02 Feb 2026",
  },
  {
    id: 4,
    name: "Jaswant Gill",
    phone: "+91 98765 77665",
    village: "Hastinapur",
    district: "Meerut",
    state: "Uttar Pradesh",
    totalPlots: 4,
    totalAcreage: "12.00 Acres",
    totalOrders: 4,
    latestHealthScore: 71,
    registeredDate: "08 Feb 2026",
  },
];

export const MOCK_AD_PERFORMANCE: AdPerformanceItem[] = [
  {
    ad: MOCK_ADS[0],
    placementZone: "Home Feed",
    impressions: 4820,
    clicks: 684,
    ctr: "14.2%",
    conversions: 189,
    status: "ACTIVE",
  },
  {
    ad: MOCK_ADS[1],
    placementZone: "Post-Report View",
    impressions: 3140,
    clicks: 522,
    ctr: "16.6%",
    conversions: 142,
    status: "ACTIVE",
  },
  {
    ad: MOCK_ADS[2],
    placementZone: "Post-Report View",
    impressions: 2950,
    clicks: 410,
    ctr: "13.9%",
    conversions: 96,
    status: "ACTIVE",
  },
];

let agentsState = [...MOCK_ADMIN_AGENTS];
let labQueueState = [...MOCK_LAB_QUEUE];
let marketplaceInventory = [...MOCK_PRODUCTS];
let adsState = [...MOCK_AD_PERFORMANCE];

const adminListeners = new Set<() => void>();

function notifyAdmin() {
  adminListeners.forEach((l) => l());
}

export function subscribeAdminStore(cb: () => void): () => void {
  adminListeners.add(cb);
  return () => adminListeners.delete(cb);
}

export function getAdminAgents(): AdminAgent[] {
  return agentsState;
}

export function getAdminLabQueue(): LabSampleItem[] {
  return labQueueState;
}

export function getAdminInventory(): Product[] {
  return marketplaceInventory;
}

export function getAdminAds(): AdPerformanceItem[] {
  return adsState;
}

export function addNewProduct(newProd: Product) {
  marketplaceInventory = [newProd, ...marketplaceInventory];
  notifyAdmin();
}

export function addNewAdCampaign(newAd: AdPerformanceItem) {
  adsState = [newAd, ...adsState];
  notifyAdmin();
}

export function toggleAdStatus(adId: string) {
  const ad = adsState.find((item) => item.ad.id === adId);
  if (ad) {
    ad.status = ad.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
    notifyAdmin();
  }
}

export function advanceLabSampleStage(sampleId: string) {
  const sample = labQueueState.find((s) => s.id === sampleId);
  if (!sample) return;

  if (sample.currentStage === "IN_TRANSIT") {
    sample.currentStage = "LAB_RECEIVED";
    sample.stageProgress = 25;
  } else if (sample.currentStage === "LAB_RECEIVED") {
    sample.currentStage = "SPECTROSCOPY_RUN";
    sample.stageProgress = 50;
  } else if (sample.currentStage === "SPECTROSCOPY_RUN") {
    sample.currentStage = "QA_VERIFICATION";
    sample.stageProgress = 75;
  } else if (sample.currentStage === "QA_VERIFICATION") {
    sample.currentStage = "REPORT_GENERATED";
    sample.stageProgress = 100;
  }

  notifyAdmin();
}

export function assignAgentToOrder(orderId: number, agentId: string) {
  const agent = agentsState.find((a) => a.id === agentId);
  if (agent) {
    agent.activeJobs += 1;
    notifyAdmin();
  }
}

export function toggleProductStock(productId: string) {
  const p = marketplaceInventory.find((item) => item.id === productId);
  if (p) {
    p.inStock = !p.inStock;
    notifyAdmin();
  }
}

