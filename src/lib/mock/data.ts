import type {
  Order,
  OrderPhoto,
  Plot,
  User,
} from "@/db/schema";

export const INITIAL_USER: User = {
  id: 1,
  phone: "+919876543210",
  name: "Ram Singh",
  role: "FARMER",
  preferredLanguage: "en",
  village: "Bhadoli",
  district: "Meerut",
  state: "Uttar Pradesh",
  createdAt: new Date("2026-08-29T00:00:00Z"),
  updatedAt: new Date("2026-08-29T00:00:00Z"),
};

export const INITIAL_PLOTS: Plot[] = [
  {
    id: 1,
    farmerId: 1,
    name: "North Field",
    lat: "28.9845000",
    lng: "77.7064000",
    sizeAcres: "2.50",
    cropHistory: "Wheat, Rice",
    createdAt: new Date("2026-08-29T00:00:00Z"),
    updatedAt: new Date("2026-08-29T00:00:00Z"),
  },
  {
    id: 2,
    farmerId: 1,
    name: "South Field",
    lat: "28.9820000",
    lng: "77.7040000",
    sizeAcres: "1.75",
    cropHistory: "Sugarcane",
    createdAt: new Date("2026-08-29T00:00:00Z"),
    updatedAt: new Date("2026-08-29T00:00:00Z"),
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 101,
    farmerId: 1,
    plotId: 1,
    packageType: "COMPREHENSIVE",
    serviceOption: "ON_SITE",
    scheduledSlot: new Date(Date.now() + 24 * 60 * 60 * 1000),
    selectedSteps: [
      "site_photo",
      "sample_collection",
      "depth_marking",
      "bagging_labeling",
      "reading_handoff",
    ],
    addOns: ["extra_depth"],
    paymentMethod: "CASH_ON_SERVICE",
    paymentStatus: "PAID",
    status: "CONFIRMED",
    price: "1699",
    createdAt: new Date(Date.now() - 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 60 * 60 * 1000),
  },
  {
    id: 102,
    farmerId: 1,
    plotId: 2,
    packageType: "BASIC",
    serviceOption: "PICKUP",
    scheduledSlot: new Date(Date.now() + 48 * 60 * 60 * 1000),
    selectedSteps: ["site_photo", "sample_collection", "bagging_labeling"],
    addOns: [],
    paymentMethod: "UPI",
    paymentStatus: "PAID",
    status: "CONFIRMED",
    price: "499",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
];

export const INITIAL_ORDER_PHOTOS: Record<number, OrderPhoto[]> = {
  101: [],
  102: [],
};

export interface MockAgent {
  name: string;
  phone: string;
  rating: number;
  eta: string;
}

export const MOCK_AGENTS: Record<number, MockAgent> = {
  101: {
    name: "Ravi Kumar",
    phone: "+91 98765 43211",
    rating: 4.7,
    eta: "15 min",
  },
  102: {
    name: "Amit Patel",
    phone: "+91 98765 43212",
    rating: 4.9,
    eta: "20 min",
  },
};

export interface TrackingStage {
  id: string;
  label: string;
}

export interface TrackingState {
  currentStageId: string;
  checklist?: Record<string, boolean>;
  notifications: { stageId: string; message: string; at: string }[];
}

export const ON_SITE_STAGES: TrackingStage[] = [
  { id: "placed", label: "Order placed" },
  { id: "assigned", label: "Agent assigned" },
  { id: "en_route", label: "Agent on route" },
  { id: "checked_in", label: "Checked in at plot" },
  { id: "testing", label: "Testing in progress" },
  { id: "reading_captured", label: "Reading captured" },
  { id: "processing", label: "Report processing" },
  { id: "ready", label: "Report ready" },
];

export const PICKUP_STAGES: TrackingStage[] = [
  { id: "placed", label: "Order placed" },
  { id: "assigned", label: "Agent assigned" },
  { id: "en_route", label: "En route to collect" },
  { id: "collected", label: "Sample collected" },
  { id: "in_transit", label: "In transit" },
  { id: "lab_received", label: "Received at lab" },
  { id: "lab_testing", label: "Lab testing" },
  { id: "results_ready", label: "Results ready" },
  { id: "report_generated", label: "Report generated" },
];

export const INITIAL_TRACKING: Record<number, TrackingState> = {
  101: {
    currentStageId: "testing",
    checklist: {
      site_photo: true,
      sample_collection: true,
      depth_marking: true,
      bagging_labeling: false,
      reading_handoff: false,
    },
    notifications: [
      { stageId: "placed", message: "Order #101 placed successfully", at: "09:30 AM" },
      { stageId: "assigned", message: "Agent Ravi Kumar assigned", at: "09:35 AM" },
      { stageId: "en_route", message: "Agent is on the way to your plot", at: "09:50 AM" },
      { stageId: "checked_in", message: "Agent checked in at North Field", at: "10:05 AM" },
      { stageId: "testing", message: "Testing is in progress", at: "10:15 AM" },
    ],
  },
  102: {
    currentStageId: "in_transit",
    notifications: [
      { stageId: "placed", message: "Order #102 placed successfully", at: "08:00 AM" },
      { stageId: "assigned", message: "Agent Amit Patel assigned", at: "08:10 AM" },
      { stageId: "en_route", message: "Agent is heading to collect the sample", at: "08:25 AM" },
      { stageId: "collected", message: "Sample collected from South Field", at: "08:45 AM" },
      { stageId: "in_transit", message: "Sample is on its way to the lab", at: "09:00 AM" },
    ],
  },
};
