"use client";

// [SIMULATED ROUTE ANIMATION - SWAP WITH LIVE GPS WEBSOCKET/STREAMING IN BACKEND INTEGRATION]
// Booking Confirmation Step with Progressive State Sequence: Finding -> Assigned -> On The Way

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle,
  CheckCircle2,
  Clock,
  Compass,
  Loader2,
  MapPin,
  Navigation,
  Radio,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AgentCard } from "@/components/tracking/agent-card";
import { useLanguage } from "@/lib/i18n/client";
import type { Order } from "@/db/schema";
import {
  getOrCreateLiveTrackingSession,
  LiveStage,
  updateLiveTrackingSession,
} from "@/lib/mock/tracking-store";

export function ConfirmStep({ order }: { order: Order }) {
  const { t } = useLanguage();
  const router = useRouter();

  const [session, setSession] = useState(() =>
    getOrCreateLiveTrackingSession(order.id)
  );
  const [internalStep, setInternalStep] = useState<"finding" | "assigned" | "ready_to_track">(
    "finding"
  );

  useEffect(() => {
    // Set initial session stage to finding
    updateLiveTrackingSession(order.id, { stage: "finding" });

    // Step 1: Finding agent (5s)
    const t1 = setTimeout(() => {
      setInternalStep("assigned");
      updateLiveTrackingSession(order.id, { stage: "assigned" });
    }, 5000);

    // Step 2: Agent assigned -> Ready to track (5s after assigned)
    const t2 = setTimeout(() => {
      setInternalStep("ready_to_track");
      updateLiveTrackingSession(order.id, { stage: "en_route", progress: 0.05 });
    }, 10000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [order.id]);

  return (
    <div className="flex flex-col items-center py-6 text-center max-w-xl mx-auto">
      {/* Top Success Badge */}
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#DCFCE7] text-[#22C55E] ring-8 ring-[#DCFCE7]/40 shadow-xl">
        <CheckCircle size={44} strokeWidth={2.5} />
      </div>

      <span className="rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-black text-[#166534] border border-[#86EFAC] uppercase tracking-wider mb-2">
        Payment & Slot Confirmed
      </span>

      <h2 className="text-2xl font-black text-[#1F2937] sm:text-3xl">
        {t.order.confirmed}
      </h2>
      <p className="mt-1 text-sm font-semibold text-[#6B7280]">
        {t.order.bookingId}: <span className="font-mono font-bold text-[#1F2937]">#{order.id}</span>
      </p>

      {/* ── PROGRESSIVE IN-BETWEEN STATE CONTAINER ── */}
      <div className="mt-6 w-full rounded-3xl border border-[#E5E4E0] bg-white p-6 shadow-md text-left">
        {/* Step 1: Finding Agent */}
        {internalStep === "finding" && (
          <div className="flex flex-col items-center py-4 text-center">
            <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FEF3C7] text-[#D97706]">
              <span className="absolute -inset-2 rounded-full bg-[#F59E0B]/25 animate-ping" />
              <Radio size={32} className="animate-pulse text-[#D97706]" />
            </div>

            <h3 className="text-lg font-black text-[#1F2937]">
              Finding a nearby Useme agent...
            </h3>
            <p className="mt-1 text-xs text-[#6B7280]">
              Locating the closest certified field technician in the Bhadoli & Meerut cluster.
            </p>

            <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#FAF9F6] px-4 py-2 text-xs font-bold text-[#D97706] border border-[#FDE68A]">
              <Loader2 size={15} className="animate-spin" />
              <span>Matching specialist (~5s)...</span>
            </div>
          </div>
        )}

        {/* Step 2: Agent Assigned */}
        {internalStep === "assigned" && (
          <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-[#F3F1ED] pb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-[#22C55E] animate-ping" />
                <span className="text-xs font-black uppercase tracking-wider text-[#16A34A]">
                  Agent Assigned!
                </span>
              </div>
              <span className="rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-black text-[#B45309] border border-[#FDE68A]">
                Will Start Soon
              </span>
            </div>

            <AgentCard
              agent={session.agent}
              statusText="Preparing sampling kit at Bhadoli Hub • Departure imminent"
            />

            <p className="text-center text-xs font-bold text-[#6B7280]">
              Live GPS road route will activate in a few seconds...
            </p>
          </div>
        )}

        {/* Step 3: Ready to Track Live */}
        {internalStep === "ready_to_track" && (
          <div className="space-y-4 text-center animate-in fade-in zoom-in-95 duration-300">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#22C55E] text-white shadow-lg shadow-[#22C55E]/30">
              <Truck size={28} className="animate-pulse" />
            </div>

            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#16A34A]">
                Agent Is On The Way!
              </span>
              <h3 className="text-lg font-black text-[#1F2937] mt-0.5">
                {session.agent.name} is traveling to your plot
              </h3>
              <p className="text-xs text-[#6B7280]">
                Live road navigation and turn-by-turn ETA countdown is active.
              </p>
            </div>

            <div className="pt-2">
              <Link href={`/track/${order.id}`}>
                <Button
                  size="large"
                  fullWidth
                  className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-extrabold shadow-xl shadow-[#22C55E]/25 text-sm"
                >
                  <Navigation className="mr-2" size={18} />
                  Open Live Route Tracking
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Direct CTA Buttons */}
      <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
        <Link href={`/track/${order.id}`} className="w-full">
          <Button
            size="large"
            fullWidth
            className="bg-[#1F2937] text-white hover:bg-black font-extrabold shadow-md"
          >
            <Navigation className="mr-2" size={18} />
            Track Order #{order.id}
          </Button>
        </Link>

        <Link href="/dashboard" className="w-full">
          <Button
            size="large"
            variant="secondary"
            fullWidth
            className="border border-[#E5E4E0] bg-white font-bold text-[#1F2937]"
          >
            {t.order.viewDashboard}
          </Button>
        </Link>
      </div>
    </div>
  );
}
