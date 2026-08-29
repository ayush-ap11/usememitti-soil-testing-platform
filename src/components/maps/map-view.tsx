"use client";

import React, { useState } from "react";
import {
  Compass,
  Layers,
  MapPin,
  Minus,
  Navigation,
  Plus,
  Radio,
  Sparkles,
  Tractor,
} from "lucide-react";
import { LatLng } from "@/lib/maps/live-route-service";

export type MapLayer = "VECTOR" | "SATELLITE" | "TERRAIN";

export interface MapViewProps {
  center?: LatLng;
  zoom?: number;
  interactive?: boolean;
  className?: string;
  children?: React.ReactNode;
  onMapClick?: (coords: LatLng) => void;
  showControls?: boolean;
  showLayerToggle?: boolean;
  showAttribution?: boolean;
  title?: string;
  subtitle?: string;
  badgeText?: string;
  badgeColor?: "green" | "amber" | "blue";
}

export function MapView({
  center = { lat: 28.9845, lng: 77.7064 },
  zoom = 15,
  interactive = true,
  className = "h-[340px] sm:h-[400px]",
  children,
  onMapClick,
  showControls = true,
  showLayerToggle = true,
  showAttribution = true,
  title = "Live Navigation Map",
  subtitle = "High Precision Farmland Geolocation",
  badgeText = "GPS Active",
  badgeColor = "green",
}: MapViewProps) {
  const [layer, setLayer] = useState<MapLayer>("VECTOR");
  const [currentZoom, setCurrentZoom] = useState(zoom);

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !onMapClick) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    // Derived GPS delta
    const latDelta = (50 - clickY) * 0.0003;
    const lngDelta = (clickX - 50) * 0.0003;
    onMapClick({
      lat: +(center.lat + latDelta).toFixed(6),
      lng: +(center.lng + lngDelta).toFixed(6),
    });
  };

  const getBadgeClasses = () => {
    switch (badgeColor) {
      case "amber":
        return "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]";
      case "blue":
        return "bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]";
      case "green":
      default:
        return "bg-[#DCFCE7] text-[#166534] border-[#86EFAC]";
    }
  };

  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-3xl border-2 border-[#E5E4E0] bg-[#F8FAFC] shadow-md transition-all ${className}`}
    >
      {/* Top Header Bar */}
      <div className="z-10 flex items-center justify-between border-b border-[#E5E4E0] bg-white/95 px-4 py-2.5 backdrop-blur-md text-xs">
        <div className="flex items-center gap-2">
          <span
            className={`flex h-2.5 w-2.5 rounded-full ${
              badgeColor === "amber"
                ? "bg-[#F59E0B]"
                : badgeColor === "blue"
                ? "bg-[#0284C7]"
                : "bg-[#22C55E]"
            } animate-pulse`}
          />
          <span className="font-extrabold text-[#1F2937] tracking-tight">
            {title}
          </span>
          <span
            className={`rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-wider border ${getBadgeClasses()}`}
          >
            {badgeText}
          </span>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-2">
          {showLayerToggle && (
            <button
              type="button"
              onClick={() => {
                setLayer((prev) =>
                  prev === "VECTOR"
                    ? "SATELLITE"
                    : prev === "SATELLITE"
                    ? "TERRAIN"
                    : "VECTOR"
                );
              }}
              className="flex items-center gap-1 rounded-lg border border-[#E5E4E0] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-bold text-[#4B5563] hover:bg-[#F3F1ED] transition-colors"
            >
              <Layers size={13} className="text-[#16A34A]" />
              <span className="capitalize">{layer.toLowerCase()}</span>
            </button>
          )}

          {showControls && (
            <div className="flex items-center rounded-lg border border-[#E5E4E0] bg-[#FAF9F6] text-xs font-bold text-[#1F2937] overflow-hidden">
              <button
                type="button"
                onClick={() => setCurrentZoom((z) => Math.min(19, z + 1))}
                className="px-2 py-1 hover:bg-[#E5E4E0] transition-colors"
                title="Zoom In"
              >
                <Plus size={13} />
              </button>
              <span className="border-x border-[#E5E4E0] px-1.5 py-0.5 text-[10px] text-[#6B7280]">
                {currentZoom}z
              </span>
              <button
                type="button"
                onClick={() => setCurrentZoom((z) => Math.max(12, z - 1))}
                className="px-2 py-1 hover:bg-[#E5E4E0] transition-colors"
                title="Zoom Out"
              >
                <Minus size={13} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Map Canvas Viewport */}
      <div
        className="relative flex-1 w-full overflow-hidden select-none cursor-crosshair"
        onClick={handleContainerClick}
      >
        {/* Background Visual Layer */}
        <svg viewBox="0 0 800 450" className="h-full w-full object-cover">
          <defs>
            {/* Farmland Grid Patterns */}
            <pattern
              id="mapFarmlandLight"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <rect
                width="40"
                height="40"
                fill={
                  layer === "SATELLITE"
                    ? "#132E22"
                    : layer === "TERRAIN"
                    ? "#FEF3C7"
                    : "#F1F5F9"
                }
              />
              <path
                d="M 0 20 L 40 20 M 20 0 L 20 40"
                stroke={
                  layer === "SATELLITE"
                    ? "#1E4634"
                    : layer === "TERRAIN"
                    ? "#FDE68A"
                    : "#E2E8F0"
                }
                strokeWidth="0.8"
              />
            </pattern>

            <pattern
              id="mapCropPattern"
              width="30"
              height="30"
              patternUnits="userSpaceOnUse"
            >
              <rect
                width="30"
                height="30"
                fill={
                  layer === "SATELLITE"
                    ? "#1E3A2F"
                    : layer === "TERRAIN"
                    ? "#E8E0CE"
                    : "#ECFDF5"
                }
              />
              <circle
                cx="15"
                cy="15"
                r="1.5"
                fill={
                  layer === "SATELLITE"
                    ? "#4ADE80"
                    : layer === "TERRAIN"
                    ? "#B45309"
                    : "#16A34A"
                }
                opacity="0.4"
              />
            </pattern>
          </defs>

          {/* Canvas Background */}
          <rect
            width="800"
            height="450"
            fill={
              layer === "SATELLITE"
                ? "#0B1912"
                : layer === "TERRAIN"
                ? "#FAF5E9"
                : "#F8FAFC"
            }
          />

          {/* Farmland Parcels / Zones */}
          <rect
            x="30"
            y="25"
            width="220"
            height="160"
            rx="12"
            fill="url(#mapCropPattern)"
            stroke={layer === "SATELLITE" ? "#2D5A47" : "#CBD5E1"}
            strokeWidth="1"
          />
          <rect
            x="290"
            y="25"
            width="480"
            height="140"
            rx="12"
            fill="url(#mapFarmlandLight)"
            stroke={layer === "SATELLITE" ? "#2D5A47" : "#CBD5E1"}
            strokeWidth="1"
          />
          <rect
            x="30"
            y="225"
            width="340"
            height="195"
            rx="12"
            fill="url(#mapFarmlandLight)"
            stroke={layer === "SATELLITE" ? "#2D5A47" : "#CBD5E1"}
            strokeWidth="1"
          />
          <rect
            x="410"
            y="200"
            width="360"
            height="220"
            rx="12"
            fill="url(#mapCropPattern)"
            stroke={layer === "SATELLITE" ? "#2D5A47" : "#CBD5E1"}
            strokeWidth="1"
          />

          {/* Irrigation Canal Stream */}
          <path
            d="M 0 205 Q 260 190 480 215 T 800 180"
            fill="none"
            stroke={layer === "SATELLITE" ? "#0369A1" : "#38BDF8"}
            strokeWidth={layer === "SATELLITE" ? "7" : "6"}
            opacity={layer === "SATELLITE" ? "0.85" : "0.5"}
          />

          {/* Major Roads Grid */}
          <path
            d="M 270 0 L 270 450"
            stroke={layer === "SATELLITE" ? "#334155" : "#E2E8F0"}
            strokeWidth="20"
            fill="none"
          />
          <path
            d="M 270 0 L 270 450"
            stroke={layer === "SATELLITE" ? "#475569" : "#CBD5E1"}
            strokeWidth="14"
            fill="none"
          />
          <path
            d="M 270 0 L 270 450"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="8 6"
          />

          <path
            d="M 0 320 L 800 320"
            stroke={layer === "SATELLITE" ? "#334155" : "#E2E8F0"}
            strokeWidth="18"
            fill="none"
          />
          <path
            d="M 0 320 L 800 320"
            stroke={layer === "SATELLITE" ? "#475569" : "#CBD5E1"}
            strokeWidth="12"
            fill="none"
          />

          {/* Rural village connecting road */}
          <path
            d="M 120 450 Q 200 320 270 210 T 520 120 T 700 70"
            stroke={layer === "SATELLITE" ? "#475569" : "#CBD5E1"}
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 120 450 Q 200 320 270 210 T 520 120 T 700 70"
            stroke={layer === "SATELLITE" ? "#64748B" : "#F8FAFC"}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />

          {/* Village Sector Badges */}
          <g transform="translate(45, 45)">
            <rect
              width="100"
              height="22"
              rx="6"
              fill={layer === "SATELLITE" ? "#000000" : "#FFFFFF"}
              fillOpacity={layer === "SATELLITE" ? "0.75" : "0.9"}
              stroke="#CBD5E1"
              strokeWidth="0.5"
            />
            <text
              x="50"
              y="15"
              fill={layer === "SATELLITE" ? "#F8FAFC" : "#334155"}
              fontSize="9"
              fontWeight="bold"
              textAnchor="middle"
            >
              Bhadoli Sector 4
            </text>
          </g>

          <g transform="translate(630, 370)">
            <rect
              width="115"
              height="22"
              rx="6"
              fill={layer === "SATELLITE" ? "#000000" : "#FFFFFF"}
              fillOpacity={layer === "SATELLITE" ? "0.75" : "0.9"}
              stroke="#CBD5E1"
              strokeWidth="0.5"
            />
            <text
              x="57"
              y="15"
              fill={layer === "SATELLITE" ? "#F8FAFC" : "#334155"}
              fontSize="9"
              fontWeight="bold"
              textAnchor="middle"
            >
              Meerut Agro Zone
            </text>
          </g>
        </svg>

        {/* Children Overlays (Markers, Polylines, Tooltips) */}
        {children}

        {/* Compass Overlay Top-Left */}
        <div className="absolute left-3 top-3 z-20 flex h-7 w-7 items-center justify-center rounded-lg bg-black/60 text-white shadow-sm backdrop-blur-xs">
          <Compass size={14} className="text-[#38BDF8]" />
        </div>

        {/* Navigation Grid Watermark Bottom-Left */}
        {showAttribution && (
          <div className="absolute bottom-2 left-2 z-20 flex items-center gap-1.5 rounded-md bg-white/90 px-2 py-0.5 text-[9px] font-bold text-[#475569] shadow-xs backdrop-blur-xs border border-[#E2E8F0]">
            <div className="flex h-3 w-3 items-center justify-center rounded-full bg-[#16A34A] text-white text-[7px] font-black">
              ✓
            </div>
            <span>Live GPS Navigation</span>
            <span className="text-[#94A3B8]">•</span>
            <span className="text-[#64748B]">Precision Farmland Grid</span>
          </div>
        )}
      </div>
    </div>
  );
}

// Neutral alias export
export const LiveMapCanvas = MapView;
