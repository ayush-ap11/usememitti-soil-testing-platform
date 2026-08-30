"use client";

// [SIMULATED ROUTE ANIMATION - SWAP WITH LIVE GPS WEBSOCKET/STREAMING IN BACKEND INTEGRATION]
// Live Tracking Page with In-Between State Progression and Live Route Simulation

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  FileText,
  Loader2,
  MapPin,
  Navigation,
  Package,
  Phone,
  Play,
  Radio,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tractor,
  Truck,
  User,
  Zap,
} from "lucide-react";
import { FarmerHeader } from "@/components/farmer-header";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/tracking/status-badge";
import { StageTimeline } from "@/components/tracking/stage-timeline";
import { AgentCard } from "@/components/tracking/agent-card";
import { NotificationFeed } from "@/components/tracking/notification-feed";
import { LiveTrackingMap } from "@/components/tracking/live-tracking-map";
import { getStoredSession } from "@/lib/auth";
import {
  getOrder,
  getOrders,
  getPlot,
  getPlots,
  getTracking,
  MOCK_AGENTS,
  ON_SITE_STAGES,
  PICKUP_STAGES,
  updateTrackingStage,
} from "@/lib/mock/store";
import {
  getOrCreateLiveTrackingSession,
  LiveStage,
  LiveTrackingSession,
  resetLiveTrackingSession,
  updateLiveTrackingSession,
} from "@/lib/mock/tracking-store";
import type { TrackingStage } from "@/lib/mock/data";

export default function TrackOrderPage() {
  const params = useParams();
  const router = useRouter();
  const rawId = params?.id as string | undefined;
  const parsedId = rawId ? parseInt(rawId, 10) : 101;
  const orderId = isNaN(parsedId) ? 101 : parsedId;

  const order = getOrder(orderId) || getOrder(101) || getOrders()[0];
  const plot = (order ? getPlot(order.plotId) : undefined) || getPlots()[0];
  const tracking = (order ? getTracking(order.id) : undefined) || getTracking(101);

  // Persistent live tracking session
  const [liveSession, setLiveSession] = useState<LiveTrackingSession>(() =>
    getOrCreateLiveTrackingSession(orderId)
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLiveSession(getOrCreateLiveTrackingSession(orderId));
  }, [orderId]);

  // Auto-progress timers for the initial finding -> assigned -> en_route transition
  useEffect(() => {
    if (!order) return;

    let timer: NodeJS.Timeout;

    if (liveSession.stage === "finding") {
      // Transition from Finding -> Assigned after 6 seconds
      timer = setTimeout(() => {
        const updated = updateLiveTrackingSession(order.id, { stage: "assigned" });
        setLiveSession({ ...updated });
      }, 6000);
    } else if (liveSession.stage === "assigned") {
      // Transition from Assigned -> En Route after 6 seconds
      timer = setTimeout(() => {
        const updated = updateLiveTrackingSession(order.id, { stage: "en_route", progress: 0.05 });
        setLiveSession({ ...updated });
      }, 6000);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [liveSession.stage, order]);

  useEffect(() => {
    if (!getStoredSession()) {
      router.replace("/auth/login");
    }
  }, [router]);

  if (!order || !tracking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4">
        <div className="text-center">
          <p className="text-lg font-bold text-[#1F2937]">Soil testing tracking is initializing...</p>
          <Link href="/dashboard" className="mt-4 inline-block">
            <Button>Go to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  const stages: TrackingStage[] =
    order.serviceOption === "PICKUP" ? PICKUP_STAGES : ON_SITE_STAGES;

  const activeStageId =
    liveSession.stage === "finding"
      ? "placed"
      : liveSession.stage === "assigned"
      ? "assigned"
      : liveSession.stage === "en_route"
      ? "en_route"
      : liveSession.stage === "arrived"
      ? order.serviceOption === "PICKUP"
        ? "collected"
        : "checked_in"
      : liveSession.stage === "testing"
      ? "testing"
      : "ready";

  const currentStage = stages.find((s) => s.id === activeStageId);
  const isReportReady = liveSession.stage === "report_ready";
  const isEnRoute = liveSession.stage === "en_route";
  const isFinding = liveSession.stage === "finding";
  const isAssigned = liveSession.stage === "assigned";
  const isArrivedOrChecklist =
    liveSession.stage === "arrived" || liveSession.stage === "testing";

  const statusLabel =
    liveSession.stage === "finding"
      ? "Finding Nearby Agent"
      : liveSession.stage === "assigned"
      ? "Agent Assigned (Preparing)"
      : liveSession.stage === "en_route"
      ? "Agent is on the way"
      : liveSession.stage === "arrived"
      ? "Agent Arrived at Plot"
      : liveSession.stage === "testing"
      ? "Sampling & Testing"
      : "Report Ready";

  const handleStageSelect = (stage: LiveStage) => {
    const updated = updateLiveTrackingSession(order.id, {
      stage,
      progress: stage === "en_route" ? 0.2 : stage === "arrived" ? 1.0 : 0,
    });
    setLiveSession({ ...updated });
  };

  const handleArrivalHandoff = () => {
    const updated = updateLiveTrackingSession(order.id, {
      stage: "arrived",
      progress: 1.0,
    });
    setLiveSession({ ...updated });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24 text-[#1F2937]">
      <FarmerHeader />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Navigation & Header */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#6B7280] hover:text-[#1F2937]"
              >
                <ArrowLeft size={14} />
                <span>Dashboard</span>
              </Link>
              <span className="text-xs text-[#D1D5DB]">/</span>
              <span className="text-xs font-bold text-[#16A34A]">
                Order #{order.id}
              </span>
              <span className="rounded-full bg-[#E0F2FE] px-2 py-0.5 text-[10px] font-black text-[#0369A1] border border-[#BAE6FD]">
                {order.serviceOption === "PICKUP" ? "Pickup Path" : "On-Site Visit"}
              </span>
            </div>
            <h1 className="mt-1 text-2xl font-black text-[#1F2937] sm:text-3xl">
              {plot?.name ?? "Soil Testing Plot"}
            </h1>
          </div>

          <StatusBadge
            status={isReportReady ? "completed" : "current"}
            label={statusLabel}
          />
        </div>

        {/* Demo Stage Progression Switcher */}
        <div className="mb-6 rounded-2xl border border-[#E5E4E0] bg-white p-4 shadow-xs">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-[#16A34A] animate-ping" />
              <span className="text-xs font-bold text-[#6B7280]">
                Interactive In-Between State Controller:
              </span>
            </div>
            <span className="text-xs font-extrabold text-[#16A34A]">
              Active: {statusLabel}
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => handleStageSelect("finding")}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                isFinding
                  ? "bg-[#166534] text-white shadow-xs"
                  : "bg-[#F3F1ED] text-[#4B5563] hover:bg-[#E5E4E0]"
              }`}
            >
              1. Finding Agent
            </button>
            <button
              type="button"
              onClick={() => handleStageSelect("assigned")}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                isAssigned
                  ? "bg-[#D97706] text-white shadow-xs"
                  : "bg-[#F3F1ED] text-[#4B5563] hover:bg-[#E5E4E0]"
              }`}
            >
              2. Agent Assigned
            </button>
            <button
              type="button"
              onClick={() => handleStageSelect("en_route")}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                isEnRoute
                  ? "bg-[#22C55E] text-white shadow-xs"
                  : "bg-[#F3F1ED] text-[#4B5563] hover:bg-[#E5E4E0]"
              }`}
            >
              3. En Route (Live Map)
            </button>
            <button
              type="button"
              onClick={() => handleStageSelect("arrived")}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                liveSession.stage === "arrived"
                  ? "bg-[#16A34A] text-white shadow-xs"
                  : "bg-[#F3F1ED] text-[#4B5563] hover:bg-[#E5E4E0]"
              }`}
            >
              4. Agent Arrived / Checklist
            </button>
            <button
              type="button"
              onClick={() => handleStageSelect("report_ready")}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                isReportReady
                  ? "bg-[#0284C7] text-white shadow-xs"
                  : "bg-[#F3F1ED] text-[#4B5563] hover:bg-[#E5E4E0]"
              }`}
            >
              5. Report Ready
            </button>
          </div>
        </div>

        {/* --- 2-COLUMN DESKTOP SPLIT LAYOUT --- */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT COLUMN (Col 7 on desktop): Live Screen / In-Between States */}
          <div className="space-y-6 lg:col-span-7">
            {/* ── STAGE 1: FINDING A NEARBY AGENT (NO MAP YET) ── */}
            {isFinding && (
              <div className="rounded-3xl border border-[#E5E4E0] bg-white p-8 shadow-md text-center">
                <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#FEF3C7] text-[#D97706]">
                  <span className="absolute -inset-3 rounded-full bg-[#F59E0B]/20 animate-ping" />
                  <span className="absolute -inset-1.5 rounded-full bg-[#F59E0B]/30 animate-pulse" />
                  <Radio size={48} className="animate-pulse text-[#D97706]" />
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3.5 py-1 text-xs font-black text-[#B45309] border border-[#FDE68A] uppercase tracking-wider">
                  <Loader2 size={13} className="animate-spin" />
                  Dispatch Engine Searching
                </span>

                <h2 className="mt-3 text-2xl font-black text-[#1F2937]">
                  Finding a nearby Useme agent...
                </h2>
                <p className="mx-auto mt-2 max-w-md text-xs text-[#6B7280] sm:text-sm">
                  Connecting to verified soil testing specialists stationed near Bhadoli & Meerut rural cluster.
                </p>

                <div className="mt-6 rounded-2xl bg-[#FAF9F6] p-4 border border-[#E5E4E0] text-left max-w-md mx-auto space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[#6B7280]">
                    <span>Target Farmland:</span>
                    <span className="font-bold text-[#1F2937]">{plot?.name}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#6B7280]">
                    <span>Service Package:</span>
                    <span className="font-bold text-[#16A34A]">{order.packageType.replace("_", " ")}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#6B7280]">
                    <span>Estimated Match Time:</span>
                    <span className="font-bold text-[#D97706]">~5-8 seconds</span>
                  </div>
                </div>

                <div className="mt-6 flex justify-center">
                  <Button
                    size="small"
                    variant="secondary"
                    onClick={() => handleStageSelect("assigned")}
                    className="text-xs font-bold text-[#4B5563]"
                  >
                    Skip to Assigned Agent →
                  </Button>
                </div>
              </div>
            )}

            {/* ── STAGE 2: AGENT ASSIGNED ("Agent will start soon" - NO MAP YET) ── */}
            {isAssigned && (
              <div className="rounded-3xl border border-[#E5E4E0] bg-white p-6 shadow-md">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3 rounded-full bg-[#F59E0B] animate-pulse" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
                      Agent Assigned
                    </span>
                  </div>
                  <span className="rounded-full bg-[#FEF3C7] px-3 py-0.5 text-xs font-black text-[#B45309] border border-[#FDE68A]">
                    Preparing Kit
                  </span>
                </div>

                <h2 className="text-xl font-black text-[#1F2937] sm:text-2xl">
                  {liveSession.agent.name} is assigned to your order
                </h2>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Your dedicated certified field technician is preparing the testing equipment at Bhadoli Hub and will start the journey shortly.
                </p>

                {/* Agent Profile Card */}
                <div className="mt-5">
                  <AgentCard
                    agent={liveSession.agent}
                    statusText="Preparing sampling kit & sensor calibration • Will start soon"
                  />
                </div>

                {/* Preparation Checklist */}
                <div className="mt-5 rounded-2xl bg-[#FAF9F6] p-4 border border-[#E5E4E0]">
                  <p className="text-xs font-black text-[#1F2937] mb-2.5">
                    Pre-Departure Protocol Checks:
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-[#166534]">
                      <CheckCircle2 size={16} className="text-[#22C55E]" />
                      <span>ICAR-standard soil auger & depth probe calibrated</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#166534]">
                      <CheckCircle2 size={16} className="text-[#22C55E]" />
                      <span>Sterilized sample collection bags & barcode tags packed</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#D97706] font-semibold">
                      <Clock size={16} className="text-[#F59E0B]" />
                      <span>Agent departure in ~10 seconds...</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <Button
                    size="large"
                    onClick={() => handleStageSelect("en_route")}
                    className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-extrabold shadow-md shadow-[#22C55E]/20"
                  >
                    Start Journey (Open Live Map) →
                  </Button>
                </div>
              </div>
            )}

            {/* ── STAGE 3: AGENT IS ON THE WAY (LIVE ROUTE ANIMATION) ── */}
            {isEnRoute && (
              <LiveTrackingMap
                orderId={order.id}
                onArrivalHandoff={handleArrivalHandoff}
              />
            )}

            {/* ── STAGE 4: AGENT HAS ARRIVED / CHECKLIST FLOW ── */}
            {isArrivedOrChecklist && (
              <div className="space-y-6">
                {/* Arrival Celebration Banner */}
                <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#166534] to-[#15803D] p-6 text-white shadow-xl shadow-[#16A34A]/20">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#16A34A] shadow-md">
                      <CheckCircle2 size={28} strokeWidth={2.5} />
                    </div>
                    <div className="flex-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-black text-[#DCFCE7] uppercase tracking-wider">
                        <MapPin size={13} />
                        Plot Check-In Verified
                      </span>
                      <h2 className="mt-1 text-xl font-black text-white sm:text-2xl">
                        Agent {liveSession.agent.name} has arrived!
                      </h2>
                      <p className="mt-1 text-xs text-[#DCFCE7] sm:text-sm">
                        {order.serviceOption === "PICKUP"
                          ? "Sample collection and chain-of-custody barcode tagging is underway."
                          : "Field protocol sampling and on-site nutrient analysis is in progress."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Agent Card */}
                <AgentCard
                  agent={liveSession.agent}
                  statusText="Checked in at plot boundary • Performing protocol"
                />

                {/* Field Step Checklist */}
                <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-sm sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base font-bold text-[#1F2937]">
                        Field Protocol Checklist
                      </h3>
                      <p className="text-xs text-[#6B7280]">
                        Standard ICAR soil testing verification steps
                      </p>
                    </div>
                    <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-black text-[#16A34A]">
                      In Progress
                    </span>
                  </div>

                  <div className="space-y-3">
                    {[
                      { id: "site_photo", label: "Farmland Geo-Photo Capture", done: true },
                      { id: "sample_collection", label: "Multi-point Core Sample Extraction", done: true },
                      { id: "depth_marking", label: "6-Inch Depth Auger Measurement", done: true },
                      { id: "bagging_labeling", label: "Contamination-Proof Bagging & Barcode", done: false },
                      { id: "reading_handoff", label: "Digital Sensor Reading Sync", done: false },
                    ].map((st) => (
                      <div
                        key={st.id}
                        className={`flex items-center justify-between rounded-xl border p-3 ${
                          st.done
                            ? "border-[#86EFAC] bg-[#F0FDF4]"
                            : "border-[#E5E4E0] bg-white"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-5 w-5 items-center justify-center rounded-full text-xs ${
                              st.done
                                ? "bg-[#16A34A] text-white"
                                : "border border-[#D1D5DB] text-transparent"
                            }`}
                          >
                            ✓
                          </div>
                          <span
                            className={`text-xs font-bold ${
                              st.done ? "text-[#1F2937]" : "text-[#6B7280]"
                            }`}
                          >
                            {st.label}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-extrabold ${
                            st.done ? "text-[#16A34A]" : "text-[#9CA3AF]"
                          }`}
                        >
                          {st.done ? "Completed" : "Pending"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── STAGE 5: REPORT READY HERO ── */}
            {isReportReady && (
              <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#22C55E] to-[#15803D] p-6 text-white shadow-xl shadow-[#22C55E]/20">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#16A34A] shadow-md">
                    <FileCheck2 size={28} strokeWidth={2.5} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#DCFCE7] uppercase tracking-wider">
                      <Sparkles size={14} />
                      <span>Lab Testing Complete</span>
                    </div>
                    <h2 className="mt-1 text-xl font-black text-white sm:text-2xl">
                      Your Soil Report is Ready!
                    </h2>
                    <p className="mt-1 text-xs text-[#DCFCE7] sm:text-sm">
                      Full nutrient gauge analysis, plain-language advisory, and custom fertilizer dosages are now available.
                    </p>
                    <div className="mt-4">
                      <Link href={`/reports/${order.id}`}>
                        <Button
                          size="large"
                          className="bg-white text-[#16A34A] font-extrabold hover:bg-[#F0FDF4] shadow-md shadow-black/10"
                        >
                          <FileText className="mr-2" size={20} strokeWidth={2.5} />
                          View Complete Soil Report
                          <ArrowRight className="ml-2" size={18} strokeWidth={2.5} />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN (Col 5 on desktop): Progress Timeline, Notifications Feed, CTAs */}
          <div className="space-y-6 lg:col-span-5">
            {/* Timeline */}
            <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md shadow-[#000000]/5 sm:p-6">
              <h2 className="mb-4 text-base font-bold text-[#1F2937]">
                Order Progress & Logistics
              </h2>
              <StageTimeline stages={stages} currentStageId={activeStageId} />
            </div>

            {/* Notifications Feed */}
            <NotificationFeed notifications={tracking.notifications} />

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              {isReportReady && (
                <Link href={`/reports/${order.id}`}>
                  <Button size="large" fullWidth className="bg-[#22C55E] text-white hover:bg-[#16A34A] shadow-md shadow-[#22C55E]/20 font-bold">
                    <FileText className="mr-2" size={20} />
                    Open Complete Soil Report
                  </Button>
                </Link>
              )}

              <Link href="/dashboard">
                <Button size="large" variant="secondary" fullWidth className="bg-white border border-[#E5E4E0] font-bold">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
