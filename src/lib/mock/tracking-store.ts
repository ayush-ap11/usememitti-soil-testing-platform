// [SIMULATED ROUTE ANIMATION - SWAP WITH LIVE GPS WEBSOCKET/STREAMING IN BACKEND INTEGRATION]
// Persistent simulation store for live tracking journeys.
// Allows users to minimize the map or navigate around the app without losing progress.

import { MOCK_AGENTS, MockAgent } from "./data";
import { updateTrackingStage, getOrder, getPlot } from "./store";

export type LiveStage = "finding" | "assigned" | "en_route" | "arrived" | "testing" | "report_ready";

export interface LiveTrackingSession {
  orderId: number;
  stage: LiveStage;
  agent: MockAgent & {
    vehicleName: string;
    vehicleNumber: string;
    photoUrl: string;
    verifiedBadge: boolean;
  };
  progress: number; // 0.0 to 1.0
  speedMultiplier: number; // 1, 2, 5
  startTimeMs: number;
  totalDurationMs: number; // default ~ 180,000ms (3 mins) or fast-forwarded
  origin: { lat: number; lng: number; name: string };
  destination: { lat: number; lng: number; name: string };
  serviceOption: "ON_SITE" | "PICKUP";
  updatedAt: number;
}

const STORAGE_KEY = "useme_live_tracking_sessions";

// In-memory fallback
let memorySessions: Record<number, LiveTrackingSession> = {};

function getStoredSessions(): Record<number, LiveTrackingSession> {
  if (typeof window === "undefined") return memorySessions;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      memorySessions = { ...memorySessions, ...parsed };
    }
  } catch (e) {
    console.error("Failed to load tracking sessions:", e);
  }
  return memorySessions;
}

function saveStoredSessions(sessions: Record<number, LiveTrackingSession>) {
  memorySessions = { ...sessions };
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
      // Dispatch custom event asynchronously for decoupled real-time reactivity
      setTimeout(() => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("useme:tracking_updated"));
        }
      }, 0);
    } catch (e) {
      console.error("Failed to save tracking sessions:", e);
    }
  }
}

/**
 * Initializes or retrieves a live tracking session for a given order ID.
 */
export function getOrCreateLiveTrackingSession(orderId: number): LiveTrackingSession {
  const sessions = getStoredSessions();
  if (sessions[orderId]) {
    return sessions[orderId];
  }

  const order = getOrder(orderId);
  const plot = order ? getPlot(order.plotId) : undefined;
  const rawAgent = MOCK_AGENTS[orderId] || MOCK_AGENTS[101];

  const plotLat = plot ? parseFloat(plot.lat) : 28.9845;
  const plotLng = plot ? parseFloat(plot.lng) : 77.7064;

  // Origin hub ~1.8km southwest of plot
  const origin = {
    lat: plotLat - 0.0125,
    lng: plotLng - 0.011,
    name: "Useme Bhadoli Village Hub",
  };

  const defaultAgent = {
    ...rawAgent,
    vehicleName: "Electric Field Cruiser (Ather 450X)",
    vehicleNumber: "UP 15 EK 9420",
    photoUrl: "/images/indian_farmer_portrait.jpg",
    verifiedBadge: true,
  };

  // Determine starting stage based on order status
  let initialStage: LiveStage = "finding";
  if (order?.status === "CONFIRMED") {
    // If established order, default to en_route or assigned
    initialStage = "en_route";
  }

  const newSession: LiveTrackingSession = {
    orderId,
    stage: initialStage,
    agent: defaultAgent,
    progress: 0.15, // start with 15% progress if already initialized
    speedMultiplier: 1,
    startTimeMs: Date.now(),
    totalDurationMs: 180000, // 3 minutes total
    origin,
    destination: {
      lat: plotLat,
      lng: plotLng,
      name: plot?.name || "Soil Testing Farmland",
    },
    serviceOption: order?.serviceOption === "PICKUP" ? "PICKUP" : "ON_SITE",
    updatedAt: Date.now(),
  };

  sessions[orderId] = newSession;
  saveStoredSessions(sessions);
  return newSession;
}

export function updateLiveTrackingSession(
  orderId: number,
  updates: Partial<LiveTrackingSession>
): LiveTrackingSession {
  const sessions = getStoredSessions();
  const existing = sessions[orderId] || getOrCreateLiveTrackingSession(orderId);
  const updated: LiveTrackingSession = {
    ...existing,
    ...updates,
    updatedAt: Date.now(),
  };

  // Sync with main mock store tracking stage when stage transitions
  if (updates.stage && updates.stage !== existing.stage) {
    if (updates.stage === "en_route") {
      updateTrackingStage(orderId, "en_route");
    } else if (updates.stage === "arrived") {
      updateTrackingStage(orderId, existing.serviceOption === "PICKUP" ? "collected" : "checked_in");
    } else if (updates.stage === "testing") {
      updateTrackingStage(orderId, "testing");
    }
  }

  sessions[orderId] = updated;
  saveStoredSessions(sessions);
  return updated;
}

export function resetLiveTrackingSession(orderId: number): LiveTrackingSession {
  const sessions = getStoredSessions();
  delete sessions[orderId];
  saveStoredSessions(sessions);
  return getOrCreateLiveTrackingSession(orderId);
}

/**
 * Returns any soil test tracking session that is currently active for the floating widget
 */
export function getActiveEnRouteSession(): LiveTrackingSession | null {
  const sessions = getStoredSessions();
  const active = Object.values(sessions).find(
    (s) => s.stage === "en_route" || s.stage === "finding" || s.stage === "assigned" || s.stage === "arrived" || s.stage === "testing"
  );
  if (active) return active;

  // Default to active soil testing journey (order 101)
  return getOrCreateLiveTrackingSession(101);
}
