"use client";

import { useState } from "react";
import { ArrowRight, Compass, MapPin, Navigation, Radio, Tractor } from "lucide-react";
import { MapView } from "@/components/maps/map-view";

export function StaticMap({
  plotName = "My Farmland Plot",
  agentName = "Agent Vikram Sharma",
}: {
  plotName?: string;
  agentName?: string;
}) {
  return (
    <MapView
      title="Live Field Navigation"
      subtitle="Turn-by-turn road route"
      badgeText="Live Route Active"
      badgeColor="green"
      className="h-64 sm:h-72"
    >
      {/* Route SVG Overlay */}
      <svg viewBox="0 0 800 450" className="pointer-events-none absolute inset-0 h-full w-full z-10">
        <defs>
          <linearGradient id="staticRouteGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#16A34A" />
          </linearGradient>
        </defs>

        <path
          d="M 140 360 L 220 280 Q 320 220 480 180 T 680 90"
          fill="none"
          stroke="#22C55E"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.3"
        />
        <path
          d="M 140 360 L 220 280 Q 320 220 480 180 T 680 90"
          fill="none"
          stroke="url(#staticRouteGlow)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 140 360 L 220 280 Q 320 220 480 180 T 680 90"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeDasharray="10 8"
          strokeLinecap="round"
          className="animate-pulse"
        />
      </svg>

      {/* Agent Marker */}
      <div
        className="absolute z-20 flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
        style={{ left: "18%", top: "80%" }}
      >
        <div className="mb-1 rounded-xl bg-white px-2.5 py-1 text-center shadow-lg border border-[#FDE68A] whitespace-nowrap">
          <div className="flex items-center gap-1 text-[10px] font-black text-[#B45309]">
            <Navigation size={11} className="text-[#F59E0B] fill-[#F59E0B]" />
            <span>{agentName}</span>
          </div>
          <p className="text-[9px] font-bold text-[#6B7280]">Speed: 28 km/h</p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F59E0B] text-white shadow-xl shadow-[#F59E0B]/40 border-2 border-white">
          <Navigation size={18} strokeWidth={2.5} className="rotate-45" />
        </div>
      </div>

      {/* Plot Pin */}
      <div
        className="absolute z-20 flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
        style={{ left: "85%", top: "20%" }}
      >
        <div className="mb-1 rounded-xl bg-white px-2.5 py-1 text-center shadow-lg border border-[#86EFAC] whitespace-nowrap">
          <div className="flex items-center gap-1 text-[10px] font-black text-[#16A34A]">
            <MapPin size={11} className="fill-[#16A34A]" />
            <span>Destination: {plotName}</span>
          </div>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-xl shadow-[#22C55E]/40 border-2 border-white animate-bounce">
          <MapPin size={20} strokeWidth={2.5} />
        </div>
      </div>

      {/* Direction status pill */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 shadow-xl border border-[#E5E4E0] text-xs font-black text-[#1F2937] backdrop-blur-xs whitespace-nowrap">
        <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-pulse" />
        <span>Agent on Navigation Route</span>
        <ArrowRight size={12} className="text-[#16A34A]" />
        <span>Arriving at {plotName}</span>
      </div>
    </MapView>
  );
}
