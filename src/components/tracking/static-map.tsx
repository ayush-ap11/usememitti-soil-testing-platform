"use client";

import { useState } from "react";
import {
  ArrowRight,
  Compass,
  MapPin,
  Navigation,
  Radio,
  Sparkles,
  Tractor,
  Truck,
} from "lucide-react";

export function StaticMap({
  plotName = "My Farmland Plot",
  agentName = "Agent Vikram Sharma",
}: {
  plotName?: string;
  agentName?: string;
}) {
  const [mapLayer, setMapLayer] = useState<"SATELLITE" | "TERRAIN">("SATELLITE");

  return (
    <div className="relative overflow-hidden rounded-3xl border-2 border-[#E5E4E0] bg-white shadow-md shadow-[#000000]/5">
      {/* Top Map Header */}
      <div className="flex items-center justify-between border-b border-[#E5E4E0] bg-white px-4 py-2.5 z-10 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 rounded-full bg-[#22C55E] animate-ping" />
          <span className="font-bold text-[#1F2937]">Live Field Navigation Route</span>
          <span className="rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-black text-[#B45309] border border-[#FDE68A]">
            En Route
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-bold text-[#16A34A]">
            1.8 km • 6 mins ETA
          </span>
        </div>
      </div>

      {/* Map Canvas with SVG Roads, Pathway, Agent Pin & Plot Pin */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#1E293B]">
        <svg viewBox="0 0 800 400" className="h-full w-full object-cover">
          <defs>
            {/* Field Parcels Pattern */}
            <pattern id="trackField1" width="30" height="30" patternUnits="userSpaceOnUse">
              <rect width="30" height="30" fill="#142820" />
              <path d="M 0 15 L 30 15 M 15 0 L 15 30" stroke="#1E3E32" strokeWidth="0.8" />
            </pattern>
            <pattern id="trackField2" width="25" height="25" patternUnits="userSpaceOnUse">
              <rect width="25" height="25" fill="#241E15" />
              <path d="M 0 0 L 25 25 M 25 0 L 0 25" stroke="#3D3222" strokeWidth="0.8" />
            </pattern>

            {/* Glowing Pathway Gradient */}
            <linearGradient id="routeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#16A34A" />
            </linearGradient>

            {/* Direction Arrow Marker */}
            <marker
              id="dirArrow"
              viewBox="0 0 10 10"
              refX="5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#22C55E" />
            </marker>
          </defs>

          {/* Farmland Background Blocks */}
          <rect x="0" y="0" width="800" height="400" fill="#0F172A" />

          <rect x="20" y="20" width="280" height="150" fill="url(#trackField1)" rx="8" stroke="#1E3E32" strokeWidth="1" />
          <rect x="330" y="20" width="450" height="130" fill="url(#trackField2)" rx="8" stroke="#3D3222" strokeWidth="1" />
          <rect x="20" y="200" width="250" height="180" fill="url(#trackField2)" rx="8" stroke="#3D3222" strokeWidth="1" />
          <rect x="300" y="220" width="480" height="160" fill="url(#trackField1)" rx="8" stroke="#1E3E32" strokeWidth="1" />

          {/* Irrigation Canal Stream */}
          <path
            d="M 0 180 Q 300 170 500 185 T 800 160"
            fill="none"
            stroke="#0284C7"
            strokeWidth="8"
            opacity="0.7"
          />

          {/* Rural Road Network Grid */}
          <path d="M 120 0 L 120 400" stroke="#334155" strokeWidth="16" fill="none" />
          <path d="M 0 280 L 800 280" stroke="#334155" strokeWidth="16" fill="none" />
          <path d="M 120 160 Q 350 160 550 120 T 680 70" stroke="#334155" strokeWidth="18" fill="none" strokeLinecap="round" />

          {/* Secondary road dash */}
          <path d="M 120 0 L 120 400" stroke="#64748B" strokeWidth="2" fill="none" strokeDasharray="8 6" />
          <path d="M 0 280 L 800 280" stroke="#64748B" strokeWidth="2" fill="none" strokeDasharray="8 6" />

          {/* --- LIVE NAVIGATION PATHWAY WITH DIRECTION ARROWS --- */}
          {/* Pathway Underglow */}
          <path
            d="M 120 310 L 120 160 Q 350 160 550 120 T 680 70"
            fill="none"
            stroke="#22C55E"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.3"
          />

          {/* Solid Pathway Line */}
          <path
            d="M 120 310 L 120 160 Q 350 160 550 120 T 680 70"
            fill="none"
            stroke="url(#routeGlow)"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Animated Directional Dash Track */}
          <path
            d="M 120 310 L 120 160 Q 350 160 550 120 T 680 70"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeDasharray="10 10"
            strokeLinecap="round"
            className="animate-pulse"
          />

          {/* Waypoint Direction Arrow Guides along the path */}
          <circle cx="120" cy="220" r="3" fill="#F59E0B" />
          <circle cx="280" cy="160" r="3" fill="#22C55E" />
          <circle cx="450" cy="135" r="3" fill="#22C55E" />
          <circle cx="600" cy="95" r="3" fill="#16A34A" />

          {/* Sector Landmark Badges */}
          <g transform="translate(18, 40)">
            <rect width="90" height="20" rx="6" fill="#000000" opacity="0.6" />
            <text x="45" y="14" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">
              Bhadoli Junction
            </text>
          </g>

          <g transform="translate(560, 240)">
            <rect width="105" height="20" rx="6" fill="#000000" opacity="0.6" />
            <text x="52" y="14" fill="#94A3B8" fontSize="9" fontWeight="bold" textAnchor="middle">
              Meerut Rural Sector
            </text>
          </g>
        </svg>

        {/* --- PIN 1: FIELD AGENT (START / CURRENT LOCATION) --- */}
        <div
          className="absolute z-20 flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
          style={{ left: "15%", top: "78%" }}
        >
          {/* Live Radar Ping */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="absolute -left-5 -top-5 h-10 w-10 rounded-full bg-[#F59E0B]/40 animate-ping" />
            <span className="absolute -left-3.5 -top-3.5 h-7 w-7 rounded-full bg-[#F59E0B]/60" />
          </div>

          {/* Agent Tooltip */}
          <div className="mb-1 rounded-xl bg-white px-2.5 py-1 text-center shadow-lg border border-[#FDE68A] whitespace-nowrap">
            <div className="flex items-center gap-1 text-[10px] font-black text-[#B45309]">
              <Navigation size={11} className="text-[#F59E0B] fill-[#F59E0B]" />
              <span>{agentName}</span>
            </div>
            <p className="text-[9px] font-bold text-[#6B7280]">Speed: 28 km/h</p>
          </div>

          {/* Agent Marker Icon (Motorcycle / Navigation) */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F59E0B] text-white shadow-xl shadow-[#F59E0B]/40 border-2 border-white">
            <Navigation size={18} strokeWidth={2.5} className="rotate-45" />
          </div>
        </div>

        {/* --- PIN 2: TARGET FARMLAND PLOT (DESTINATION) --- */}
        <div
          className="absolute z-20 flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
          style={{ left: "85%", top: "18%" }}
        >
          {/* Plot Pulse Radar */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="absolute -left-5 -top-5 h-10 w-10 rounded-full bg-[#22C55E]/40 animate-ping" />
            <span className="absolute -left-3.5 -top-3.5 h-7 w-7 rounded-full bg-[#22C55E]/60" />
          </div>

          {/* Plot Tooltip */}
          <div className="mb-1 rounded-xl bg-white px-2.5 py-1 text-center shadow-lg border border-[#86EFAC] whitespace-nowrap">
            <div className="flex items-center gap-1 text-[10px] font-black text-[#16A34A]">
              <MapPin size={11} className="fill-[#16A34A]" />
              <span>Destination: {plotName}</span>
            </div>
            <p className="text-[9px] font-bold text-[#6B7280]">GPS: 28.9845° N, 77.7064° E</p>
          </div>

          {/* Destination Marker Icon */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-xl shadow-[#22C55E]/40 border-2 border-white animate-bounce">
            <MapPin size={20} strokeWidth={2.5} />
          </div>
        </div>

        {/* Compass Overlay */}
        <div className="absolute left-3 top-3 z-30 flex h-7 w-7 items-center justify-center rounded-lg bg-black/60 text-white backdrop-blur-xs shadow-sm">
          <Compass size={14} className="text-[#38BDF8]" />
        </div>

        {/* Direction Pathway Status Pill */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 shadow-xl border border-[#E5E4E0] text-xs font-black text-[#1F2937] backdrop-blur-xs whitespace-nowrap">
          <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-pulse" />
          <span>Agent on Pathway</span>
          <ArrowRight size={12} className="text-[#16A34A]" />
          <span>Arriving at {plotName}</span>
        </div>
      </div>

      {/* Bottom Route Metrics Strip */}
      <div className="flex items-center justify-between border-t border-[#E5E4E0] bg-[#FAF9F6] px-4 py-3 text-xs">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#16A34A]">
            <Radio size={14} />
          </div>
          <div>
            <p className="font-bold text-[#1F2937]">
              Live GPS Pathway: <span className="text-[#16A34A]">Optimal Village Road Route</span>
            </p>
            <p className="text-[10px] text-[#6B7280]">
              From Bhadoli Hub to {plotName} (±3m GPS precision)
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#16A34A] border border-[#86EFAC]">
          Turn-by-Turn Active
        </span>
      </div>
    </div>
  );
}
