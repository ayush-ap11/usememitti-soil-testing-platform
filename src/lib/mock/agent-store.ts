export interface AgentJobStep {
  stepId: string;
  label: string;
  description: string;
  completed: boolean;
  photoUrl?: string;
  capturedAt?: string;
  geoLat?: number;
  geoLng?: number;
  distanceMeters?: number;
  isVerified?: boolean;
}

export interface AgentJob {
  id: number;
  orderId: number;
  farmerName: string;
  farmerPhone: string;
  farmerVillage: string;
  farmerDistrict: string;
  plotName: string;
  plotLat: number;
  plotLng: number;
  plotSizeAcres: string;
  cropHistory: string;
  serviceOption: "ON_SITE" | "PICKUP";
  packageType: string;
  packageName: string;
  scheduledSlot: string;
  status: "ASSIGNED" | "CHECKED_IN" | "IN_PROGRESS" | "COMPLETED";
  checkedInAt?: string;
  checkedOutAt?: string;
  checkInDistance?: number;
  steps: AgentJobStep[];
  sampleBarcode?: string;
  labHandoffConfirmed?: boolean;
  totalPrice: number;
}

// Haversine formula to compute distance in meters between two GPS coordinates
export function calculateDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3; // Earth radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

export const INITIAL_AGENT_JOBS: AgentJob[] = [
  {
    id: 101,
    orderId: 101,
    farmerName: "Ram Singh",
    farmerPhone: "+91 98765 43210",
    farmerVillage: "Bhadoli",
    farmerDistrict: "Meerut",
    plotName: "North Field",
    plotLat: 28.9845,
    plotLng: 77.7064,
    plotSizeAcres: "2.50",
    cropHistory: "Wheat, Rice (Sugarcane planned)",
    serviceOption: "ON_SITE",
    packageType: "COMPREHENSIVE",
    packageName: "Comprehensive Soil Profile",
    scheduledSlot: "Today, Morning (09:00 AM - 11:30 AM)",
    status: "IN_PROGRESS",
    checkedInAt: "Today, 10:05 AM",
    checkInDistance: 18,
    totalPrice: 1499,
    steps: [
      {
        stepId: "site_photo",
        label: "Site Overview Photo",
        description: "Capture the full plot context and field boundaries.",
        completed: true,
        photoUrl: "/images/fields/farm_field_overview.jpg",
        capturedAt: "10:08 AM",
        geoLat: 28.9845,
        geoLng: 77.7064,
        distanceMeters: 12,
        isVerified: true,
      },
      {
        stepId: "sample_collection",
        label: "Sample Collection Core",
        description: "Extract zig-zag soil core samples from marked locations.",
        completed: true,
        photoUrl: "/images/fields/soil_core_sampling.jpg",
        capturedAt: "10:14 AM",
        geoLat: 28.9846,
        geoLng: 77.7065,
        distanceMeters: 19,
        isVerified: true,
      },
      {
        stepId: "depth_marking",
        label: "Depth Marking (15cm)",
        description: "Mark standard topsoil root-zone depth on the core tool.",
        completed: true,
        photoUrl: "/images/fields/digital_probe_testing.jpg",
        capturedAt: "10:20 AM",
        geoLat: 28.9845,
        geoLng: 77.7063,
        distanceMeters: 14,
        isVerified: true,
      },

      {
        stepId: "bagging_labeling",
        label: "Bagging & Sample Barcode",
        description: "Seal core samples into airtight Gramology sample container.",
        completed: false,
      },
      {
        stepId: "reading_handoff",
        label: "Digital Probe Reading / Lab Handoff",
        description: "Capture real-time optical sensor readings or hand off to lab.",
        completed: false,
      },
    ],
  },
  {
    id: 102,
    orderId: 102,
    farmerName: "Ram Singh",
    farmerPhone: "+91 98765 43210",
    farmerVillage: "Bhadoli",
    farmerDistrict: "Meerut",
    plotName: "South Field",
    plotLat: 28.982,
    plotLng: 77.704,
    plotSizeAcres: "1.75",
    cropHistory: "Sugarcane Ratoon",
    serviceOption: "PICKUP",
    packageType: "BASIC",
    packageName: "Basic NPK Package",
    scheduledSlot: "Tomorrow, Afternoon (12:00 PM - 02:30 PM)",
    status: "ASSIGNED",
    totalPrice: 499,
    steps: [
      {
        stepId: "site_photo",
        label: "Site Overview Photo",
        description: "Capture the plot landmark and entry location.",
        completed: false,
      },
      {
        stepId: "sample_collection",
        label: "Farmer Sample Collection",
        description: "Collect bagged core from the farmer.",
        completed: false,
      },
      {
        stepId: "bagging_labeling",
        label: "Bagging & Barcoding",
        description: "Attach tamper-proof barcode label to the sample sack.",
        completed: false,
      },
      {
        stepId: "label_sample",
        label: "Label Sample & Generate Barcode",
        description: "Scan or generate lab reference barcode for transit tracking.",
        completed: false,
      },
    ],
  },
  {
    id: 103,
    orderId: 103,
    farmerName: "Suresh Chaudhary",
    farmerPhone: "+91 98765 43299",
    farmerVillage: "Sardhana",
    farmerDistrict: "Meerut",
    plotName: "Canal Side Orchard",
    plotLat: 28.995,
    plotLng: 77.712,
    plotSizeAcres: "3.20",
    cropHistory: "Mango & Mustard",
    serviceOption: "ON_SITE",
    packageType: "PH_MICRO",
    packageName: "pH + Micronutrients Package",
    scheduledSlot: "Today, Evening (04:00 PM - 06:00 PM)",
    status: "ASSIGNED",
    totalPrice: 999,
    steps: [
      {
        stepId: "site_photo",
        label: "Site Overview Photo",
        description: "Capture orchard tree line and soil appearance.",
        completed: false,
      },
      {
        stepId: "sample_collection",
        label: "Sub-surface Sample Core",
        description: "Extract core sample between tree drip lines.",
        completed: false,
      },
      {
        stepId: "depth_marking",
        label: "Depth Marking (30cm Orchard Depth)",
        description: "Mark deep root zone on the sampling tool.",
        completed: false,
      },
      {
        stepId: "reading_handoff",
        label: "On-site Micronutrient Test",
        description: "Record optical probe pH and Zinc readings.",
        completed: false,
      },
    ],
  },
];

let jobsState = [...INITIAL_AGENT_JOBS];
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

export function subscribeAgentJobs(callback: () => void): () => void {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function getAgentJobs(): AgentJob[] {
  return jobsState;
}

export function getAgentJobById(id: number): AgentJob | undefined {
  return jobsState.find((j) => j.id === id);
}

export function checkInJob(
  jobId: number,
  currentLat: number,
  currentLng: number
): { success: boolean; distanceMeters: number; isVerified: boolean } {
  const job = jobsState.find((j) => j.id === jobId);
  if (!job) return { success: false, distanceMeters: 0, isVerified: false };

  const distance = calculateDistanceMeters(
    currentLat,
    currentLng,
    job.plotLat,
    job.plotLng
  );
  const isVerified = distance <= 250; // within 250 meters

  job.status = "CHECKED_IN";
  job.checkedInAt = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
  job.checkInDistance = distance;

  notify();
  return { success: true, distanceMeters: distance, isVerified };
}

export function checkOutJob(
  jobId: number,
  currentLat: number,
  currentLng: number
): { success: boolean; distanceMeters: number } {
  const job = jobsState.find((j) => j.id === jobId);
  if (!job) return { success: false, distanceMeters: 0 };

  const distance = calculateDistanceMeters(
    currentLat,
    currentLng,
    job.plotLat,
    job.plotLng
  );

  job.status = "COMPLETED";
  job.checkedOutAt = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  notify();
  return { success: true, distanceMeters: distance };
}

export function updateJobStepPhoto(
  jobId: number,
  stepId: string,
  photoUrl: string,
  lat: number,
  lng: number
): { success: boolean; distanceMeters: number; isVerified: boolean } {
  const job = jobsState.find((j) => j.id === jobId);
  if (!job) return { success: false, distanceMeters: 0, isVerified: false };

  const step = job.steps.find((s) => s.stepId === stepId);
  if (!step) return { success: false, distanceMeters: 0, isVerified: false };

  const distance = calculateDistanceMeters(
    lat,
    lng,
    job.plotLat,
    job.plotLng
  );
  const isVerified = distance <= 250;

  step.completed = true;
  step.photoUrl = photoUrl;
  step.capturedAt = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
  step.geoLat = lat;
  step.geoLng = lng;
  step.distanceMeters = distance;
  step.isVerified = isVerified;

  if (job.status === "CHECKED_IN" || job.status === "ASSIGNED") {
    job.status = "IN_PROGRESS";
  }

  notify();
  return { success: true, distanceMeters: distance, isVerified };
}

export function generateSampleBarcode(jobId: number): string {
  const job = jobsState.find((j) => j.id === jobId);
  if (!job) return "UM-LAB-SAMPLE-000";

  const code = `UM-LAB-${new Date().getFullYear()}-${job.plotName.toUpperCase().slice(0, 3)}-${job.id}`;
  job.sampleBarcode = code;

  const labelStep = job.steps.find((s) => s.stepId === "label_sample");
  if (labelStep) {
    labelStep.completed = true;
    labelStep.capturedAt = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  notify();
  return code;
}

export function confirmLabHandoff(jobId: number): boolean {
  const job = jobsState.find((j) => j.id === jobId);
  if (!job) return false;

  job.labHandoffConfirmed = true;
  job.status = "COMPLETED";
  job.checkedOutAt = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  notify();
  return true;
}
