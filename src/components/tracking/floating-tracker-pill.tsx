"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Navigation, X } from "lucide-react";
import { getActiveEnRouteSession, LiveTrackingSession } from "@/lib/mock/tracking-store";

export function FloatingTrackerPill() {
  const pathname = usePathname();
  const [activeSession, setActiveSession] = useState<LiveTrackingSession | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const checkActive = () => {
      if (!isMounted) return;
      const session = getActiveEnRouteSession();
      setActiveSession(session);
    };

    checkActive();

    // Listen to store updates
    const handleUpdate = () => checkActive();
    window.addEventListener("useme:tracking_updated", handleUpdate);
    const interval = setInterval(checkActive, 3000);

    return () => {
      isMounted = false;
      window.removeEventListener("useme:tracking_updated", handleUpdate);
      clearInterval(interval);
    };
  }, []);

  // Hide if dismissed, on home route (/), already on any tracking page, or if no active session
  if (isDismissed || !activeSession || pathname === "/" || pathname.startsWith("/track")) {
    return null;
  }

  const remainingMins = Math.max(
    1,
    Math.ceil(((1 - (activeSession.progress || 0.15)) * 1.8 * 60) / 24)
  );

  const isArrived = activeSession.stage === "arrived" || activeSession.stage === "testing";

  return (
    <div className="fixed bottom-20 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-xs z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div className="relative group">
        {/* Top-Right Cross / Close Pill Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDismissed(true);
          }}
          className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#4B5563] hover:text-[#1F2937] hover:bg-[#F3F1ED] shadow-md border border-[#E5E4E0] z-20 transition-all hover:scale-110 active:scale-95 cursor-pointer"
          title="Dismiss Tracking Widget"
          aria-label="Dismiss tracking widget"
        >
          <X size={12} strokeWidth={2.5} />
        </button>

        <Link href={`/track/${activeSession.orderId}`} className="block">
          <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#14532D] to-[#166534] p-3 text-white shadow-2xl shadow-emerald-950/30 border border-emerald-500/40 hover:scale-[1.02] transition-transform">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22C55E] text-white shadow-md">
              <Navigation size={18} className="rotate-45" />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#86EFAC] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22C55E] border-2 border-white"></span>
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#86EFAC]">
                <span>Live Soil Test Tracking</span>
              </div>
              <p className="text-xs font-black text-white truncate">
                Agent {activeSession.agent?.name || "Vikram Sharma"}
              </p>
              <p className="text-[11px] font-bold text-[#FDE047]">
                {isArrived ? "Agent at your plot" : `Arriving in ~${remainingMins} mins`}
              </p>
            </div>

            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
              <ChevronRight size={15} />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
