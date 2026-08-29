"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FileText,
  MapPin,
  Package,
  Play,
  RotateCcw,
  Sparkles,
  Truck,
} from "lucide-react";
import { FarmerHeader } from "@/components/farmer-header";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/tracking/status-badge";
import { StageTimeline } from "@/components/tracking/stage-timeline";
import { AgentCard } from "@/components/tracking/agent-card";
import { NotificationFeed } from "@/components/tracking/notification-feed";
import { StaticMap } from "@/components/tracking/static-map";
import { getStoredSession } from "@/lib/auth";
import {
  getOrder,
  getPlot,
  getTracking,
  MOCK_AGENTS,
  ON_SITE_STAGES,
  PICKUP_STAGES,
  updateTrackingStage,
} from "@/lib/mock/store";
import type { TrackingStage } from "@/lib/mock/data";

export default function TrackOrderPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = parseInt(params.id as string, 10);

  const [currentStageId, setCurrentStageId] = useState<string>("");

  useEffect(() => {
    if (!getStoredSession()) {
      router.replace("/auth/login");
    }
  }, [router]);

  const order = getOrder(orderId);
  const plot = order ? getPlot(order.plotId) : undefined;
  const tracking = order ? getTracking(order.id) : undefined;

  useEffect(() => {
    if (tracking) {
      setCurrentStageId(tracking.currentStageId);
    }
  }, [tracking]);

  if (!order || !tracking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4">
        <div className="text-center">
          <p className="text-lg font-bold text-[#1F2937]">Order not found</p>
          <Link href="/dashboard" className="mt-4 inline-block">
            <Button>Go to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  const stages: TrackingStage[] =
    order.serviceOption === "PICKUP" ? PICKUP_STAGES : ON_SITE_STAGES;

  const activeStageId = currentStageId || tracking.currentStageId;
  const currentStage = stages.find((s) => s.id === activeStageId);
  const currentIndex = stages.findIndex((s) => s.id === activeStageId);
  const isReportReady =
    activeStageId === "ready" ||
    activeStageId === "report_generated" ||
    currentIndex === stages.length - 1;

  const statusLabel = currentStage?.label ?? "In progress";
  const agent = MOCK_AGENTS[order.id];

  const handleSimulateStageChange = (newStageId: string) => {
    updateTrackingStage(order.id, newStageId);
    setCurrentStageId(newStageId);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24">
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

        {/* --- 2-COLUMN DESKTOP SPLIT LAYOUT --- */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT COLUMN (Col 7 on desktop): Primary Status, Map, Agent, and Checklist */}
          <div className="space-y-6 lg:col-span-7">
            {/* --- REPORT READY HERO BANNER --- */}
            {isReportReady && (
              <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#22C55E] to-[#15803D] p-6 text-white shadow-xl shadow-[#22C55E]/20 animate-in fade-in slide-in-from-top-4 duration-300">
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
                          View Soil Report
                          <ArrowRight className="ml-2" size={18} strokeWidth={2.5} />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Interactive Stage Demo Switcher */}
            <div className="rounded-2xl border border-[#E5E4E0] bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#6B7280]">
                  Demo Stage Simulator:
                </span>
                <span className="text-xs font-semibold text-[#16A34A]">
                  Current: {statusLabel}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {stages.map((stg) => (
                  <button
                    key={stg.id}
                    type="button"
                    onClick={() => handleSimulateStageChange(stg.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                      activeStageId === stg.id
                        ? "bg-[#22C55E] text-white shadow-xs"
                        : "bg-[#F3F1ED] text-[#4B5563] hover:bg-[#E5E4E0]"
                    }`}
                  >
                    {stg.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Static Map for en-route / active stages */}
            {activeStageId === "en_route" ||
            activeStageId === "assigned" ||
            activeStageId === "testing" ? (
              <StaticMap plotName={plot?.name ?? "Plot"} />
            ) : null}

            {/* Field Agent Card */}
            {agent && !isReportReady ? <AgentCard agent={agent} /> : null}

            {/* Checklist for on-site testing stage */}
            {order.serviceOption === "ON_SITE" &&
            tracking.checklist &&
            activeStageId === "testing" ? (
              <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-sm sm:p-6">
                <h3 className="mb-3 text-base font-bold text-[#1F2937]">
                  Field Protocol Step Checklist
                </h3>
                <div className="space-y-2.5">
                  {Object.entries(tracking.checklist).map(([stepId, done]) => (
                    <div key={stepId} className="flex items-center gap-3">
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                          done
                            ? "border-[#22C55E] bg-[#22C55E] text-white"
                            : "border-[#E5E4E0]"
                        }`}
                      >
                        {done ? (
                          <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        ) : null}
                      </div>
                      <span
                        className={`text-sm font-semibold capitalize ${
                          done ? "text-[#1F2937]" : "text-[#9CA3AF]"
                        }`}
                      >
                        {stepId.replace(/_/g, " ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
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
                  <Button size="large" fullWidth className="bg-[#22C55E] text-white hover:bg-[#16A34A] shadow-md shadow-[#22C55E]/20">
                    <FileText className="mr-2" size={20} />
                    Open Complete Soil Report
                  </Button>
                </Link>
              )}

              <Link href="/dashboard">
                <Button size="large" variant="secondary" fullWidth className="bg-white border border-[#E5E4E0]">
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
