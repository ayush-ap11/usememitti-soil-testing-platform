"use client";

// [SIMULATED ROUTE ANIMATION - SWAP WITH LIVE GPS WEBSOCKET/STREAMING IN BACKEND INTEGRATION]
// Floating mini-banner shown at bottom of the viewport when an agent is active/en route.

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, MapPin, Navigation, Sparkles, Truck } from "lucide-react";
import { getActiveEnRouteSession, LiveTrackingSession } from "@/lib/mock/tracking-store";

export function FloatingTrackerPill() {
  const pathname = usePathname();
  const [activeSession, setActiveSession] = useState<LiveTrackingSession | null>(null);

  useEffect(() => {
    const checkActive = () => {
      const session = getActiveEnRouteSession();
      setActiveSession(session);
    };

    checkActive();

    // Listen to store updates
    const handleUpdate = () => checkActive();
    window.addEventListener("useme:tracking_updated", handleUpdate);
    const interval = setInterval(checkActive, 3000);

    return () => {
      window.removeEventListener("useme:tracking_updated", handleUpdate);
      clearInterval(interval);
    };
  }, []);

  // Hide if already on tracking page for this order, or if no active en-route order
  if (
    !activeSession ||
    activeSession.stage !== "en_route" ||
    pathname.startsWith(`/track/${activeSession.orderId}`)
  ) {
    return null;
  }

  const remainingMins = Math.max(
    1,
    Math.ceil(((1 - activeSession.progress) * 1.8 * 60) / 24)
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-in fade-in slide-in-from-bottom-5 duration-300">
      <Link href={`/track/${activeSession.orderId}`}>
        <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#0F172A] to-[#1E293B] p-3.5 pr-4 text-white shadow-2xl shadow-black/30 border border-slate-700 hover:scale-[1.02] transition-transform">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22C55E] text-white">
            <Navigation size={18} className="rotate-45" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#86EFAC] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22C55E] border-2 border-white"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#86EFAC]">
              <span>Live Route Tracking</span>
            </div>
            <p className="text-xs font-black text-white">
              Agent {activeSession.agent.name} is on the way
            </p>
            <p className="text-[11px] font-bold text-[#FDE047]">
              Arriving in ~{remainingMins} mins
            </p>
          </div>

          <div className="ml-2 flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white">
            <ChevronRight size={16} />
          </div>
        </div>
      </Link>
    </div>
  );
}
