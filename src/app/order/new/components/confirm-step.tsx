"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle,
  Loader2,
  Radio,
  Truck,
} from "lucide-react";
import { AgentCard } from "@/components/tracking/agent-card";
import { useLanguage } from "@/lib/i18n/client";
import type { Order } from "@/db/schema";
import {
  getOrCreateLiveTrackingSession,
  updateLiveTrackingSession,
} from "@/lib/mock/tracking-store";

export function ConfirmStep({ order }: { order: Order }) {
  const { t } = useLanguage();
  const router = useRouter();

  const [session] = useState(() =>
    getOrCreateLiveTrackingSession(order.id)
  );
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    // Set initial session stage to finding
    updateLiveTrackingSession(order.id, { stage: "finding" });
  }, [order.id]);

  useEffect(() => {
    if (countdown <= 0) {
      router.push(`/track/${order.id}`);
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, order.id, router]);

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

      {/* Small Unobtrusive Auto-Redirect Countdown */}
      <div className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#FAF9F6] px-4 py-1.5 border border-[#E5E4E0] text-xs font-bold text-[#16A34A]">
        <Loader2 size={13} className="animate-spin text-[#16A34A]" />
        <span>
          Redirecting to Live Route Tracking in <span className="font-mono text-sm font-black">{countdown}</span>s...
        </span>
      </div>

      {/* ── Status Information Container ── */}
      <div className="mt-6 w-full rounded-3xl border border-[#E5E4E0] bg-white p-6 shadow-md text-left">
        <div className="flex flex-col items-center py-4 text-center">
          <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FEF3C7] text-[#D97706]">
            <span className="absolute -inset-2 rounded-full bg-[#F59E0B]/25 animate-ping" />
            <Radio size={32} className="animate-pulse text-[#D97706]" />
          </div>

          <h3 className="text-lg font-black text-[#1F2937]">
            Finding a nearby field agent...
          </h3>
          <p className="mt-1 text-xs text-[#6B7280]">
            Locating the closest certified field technician in the Bhadoli & Meerut cluster.
          </p>

          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#FAF9F6] px-4 py-2 text-xs font-bold text-[#D97706] border border-[#FDE68A]">
            <Loader2 size={15} className="animate-spin" />
            <span>Matching specialist...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
