"use client";

import { useEffect, useRef, useState } from "react";
import {
  Compass,
  Crosshair,
  Layers,
  MapPin,
  Navigation,
  Plus,
  Radio,
  ShieldCheck,
  Sparkles,
  Tractor,
} from "lucide-react";

export interface MapPickerProps {
  value: { lat: number; lng: number };
  onChange: (value: { lat: number; lng: number }) => void;
  onUseCurrentLocation?: () => void;
  isLocating?: boolean;
  confirmLabel?: string;
  onConfirm?: () => void;
  className?: string;
}

export const DEFAULT_CENTER = { lat: 28.9845, lng: 77.7064 }; // Meerut Agricultural Belt

export function MapPicker({
  value = DEFAULT_CENTER,
  onChange,
  onUseCurrentLocation,
  isLocating = false,
  confirmLabel,
  onConfirm,
  className = "",
}: MapPickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoomLevel, setZoomLevel] = useState(16);
  const [mapMode, setMapMode] = useState<"SATELLITE" | "TERRAIN">("SATELLITE");

  // Derived pin position from coordinates
  const latOffset = (value.lat - 28.98) * 1000;
  const lngOffset = (value.lng - 77.70) * 1000;
  const pinPosition = {
    x: Math.max(15, Math.min(85, 50 + lngOffset * 3)),
    y: Math.max(15, Math.min(85, 50 - latOffset * 3)),
  };

  const handleMapClick = (coords: { lat: number; lng: number }) => {
    onChange(coords);
  };

  const handleDirectClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    const newLat = +(28.9845 + (50 - clickY) * 0.0004).toFixed(6);
    const newLng = +(77.7064 + (clickX - 50) * 0.0004).toFixed(6);

    onChange({ lat: newLat, lng: newLng });
  };

  const handleCurrentLocationClick = () => {
    if (onUseCurrentLocation) {
      onUseCurrentLocation();
    } else {
      if (typeof navigator !== "undefined" && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            onChange({
              lat: +pos.coords.latitude.toFixed(6),
              lng: +pos.coords.longitude.toFixed(6),
            });
          },
          () => {
            onChange({ lat: 28.9845, lng: 77.7064 });
          },
          { enableHighAccuracy: true }
        );
      }
    }
  };

  return (
    <div className={`relative flex flex-col overflow-hidden rounded-3xl border-2 border-[#E5E4E0] bg-[#FAF9F6] shadow-sm ${className}`}>
      {/* Top Map Control Bar */}
      <div className="flex items-center justify-between border-b border-[#E5E4E0] bg-white px-4 py-2.5 z-10 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 rounded-full bg-[#22C55E] animate-pulse" />
          <span className="font-extrabold text-[#1F2937]">Farmland GPS Grid</span>
          <span className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-black text-[#16A34A] border border-[#86EFAC]">
            GPS Precision Active
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMapMode(mapMode === "SATELLITE" ? "TERRAIN" : "SATELLITE")}
            className="flex items-center gap-1 rounded-lg border border-[#E5E4E0] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-bold text-[#4B5563] hover:bg-[#F3F1ED]"
          >
            <Layers size={13} className="text-[#16A34A]" />
            <span>{mapMode === "SATELLITE" ? "Satellite" : "Terrain"}</span>
          </button>

          <div className="flex items-center rounded-lg border border-[#E5E4E0] bg-[#FAF9F6] text-xs font-bold text-[#1F2937]">
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(19, z + 1))}
              className="px-2 py-1 hover:bg-[#E5E4E0]"
              title="Zoom in"
            >
              +
            </button>
            <span className="px-1 text-[10px] text-[#6B7280]">{zoomLevel}x</span>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(13, z - 1))}
              className="px-2 py-1 hover:bg-[#E5E4E0]"
              title="Zoom out"
            >
              -
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Map Canvas Container */}
      <div
        ref={containerRef}
        onClick={handleDirectClick}
        className="relative h-72 sm:h-80 w-full cursor-crosshair overflow-hidden select-none bg-[#1E293B]"
      >
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover">
          <defs>
            <pattern id="cropPattern1" width="30" height="30" patternUnits="userSpaceOnUse">
              <rect width="30" height="30" fill={mapMode === "SATELLITE" ? "#1E3A2F" : "#DCFCE7"} />
              <path d="M 0 15 L 30 15 M 15 0 L 15 30" stroke={mapMode === "SATELLITE" ? "#2D5A47" : "#BBF7D0"} strokeWidth="1" />
              <circle cx="15" cy="15" r="2" fill={mapMode === "SATELLITE" ? "#4ADE80" : "#22C55E"} opacity="0.6" />
            </pattern>
            <pattern id="cropPattern2" width="25" height="25" patternUnits="userSpaceOnUse">
              <rect width="25" height="25" fill={mapMode === "SATELLITE" ? "#2B261D" : "#FEF3C7"} />
              <path d="M 0 0 L 25 25 M 25 0 L 0 25" stroke={mapMode === "SATELLITE" ? "#423B2D" : "#FDE68A"} strokeWidth="0.8" />
            </pattern>
          </defs>

          {/* Farmland Parcels */}
          <rect x="10" y="10" width="240" height="180" fill="url(#cropPattern1)" rx="8" stroke="#4ADE80" strokeWidth="1.5" />
          <rect x="270" y="10" width="300" height="150" fill="url(#cropPattern2)" rx="8" stroke="#FBBF24" strokeWidth="1.5" />
          <rect x="590" y="10" width="200" height="220" fill="url(#cropPattern1)" rx="8" stroke="#34D399" strokeWidth="1.5" />
          <rect x="10" y="210" width="320" height="280" fill="url(#cropPattern2)" rx="8" stroke="#FBBF24" strokeWidth="1.5" />
          <rect x="350" y="180" width="220" height="310" fill="url(#cropPattern1)" rx="8" stroke="#4ADE80" strokeWidth="1.5" />
          <rect x="590" y="250" width="200" height="240" fill="url(#cropPattern1)" rx="8" stroke="#4ADE80" strokeWidth="1.5" />

          {/* Irrigation Stream */}
          <path d="M 0 200 Q 250 190 450 200 T 800 170" fill="none" stroke="#38BDF8" strokeWidth="10" strokeLinecap="round" opacity="0.85" />
          <path d="M 0 200 Q 250 190 450 200 T 800 170" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeDasharray="8 6" />

          {/* Village Farm Roads */}
          <path d="M 255 0 L 255 500" stroke="#CBD5E1" strokeWidth="14" fill="none" />
          <path d="M 255 0 L 255 500" stroke="#94A3B8" strokeWidth="10" fill="none" strokeDasharray="16 8" />
          <path d="M 0 350 L 800 350" stroke="#CBD5E1" strokeWidth="14" fill="none" />
          <path d="M 0 350 L 800 350" stroke="#94A3B8" strokeWidth="10" fill="none" strokeDasharray="16 8" />
        </svg>

        {/* --- EXACT PLOT LOCATION PIN (INTERACTIVE) --- */}
        <div
          className="absolute -translate-x-1/2 -translate-y-full pointer-events-none transition-all duration-150 ease-out z-20"
          style={{ left: `${pinPosition.x}%`, top: `${pinPosition.y}%` }}
        >
          {/* Pulsing GPS Radar Ring */}
          <div className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2">
            <span className="absolute -left-6 -top-6 h-12 w-12 rounded-full bg-[#22C55E]/30 animate-ping" />
            <span className="absolute -left-4 -top-4 h-8 w-8 rounded-full bg-[#22C55E]/50" />
            <span className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full bg-[#16A34A] border-2 border-white" />
          </div>

          {/* Floating Location Tooltip Card */}
          <div className="mb-2 flex flex-col items-center whitespace-nowrap">
            <div className="rounded-2xl bg-white px-3.5 py-1.5 text-center shadow-xl border border-[#E5E4E0] text-[#1F2937]">
              <div className="flex items-center gap-1 text-[11px] font-black text-[#16A34A]">
                <MapPin size={12} className="fill-[#16A34A]" />
                <span>Selected Farmland Plot Pin</span>
              </div>
              <p className="font-mono text-[10px] font-bold text-[#4B5563] mt-0.5">
                {value.lat.toFixed(4)}° N, {value.lng.toFixed(4)}° E
              </p>
            </div>
            <div className="h-2 w-2 rotate-45 bg-white border-r border-b border-[#E5E4E0] -mt-1" />
          </div>

          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-xl shadow-[#22C55E]/40 border-2 border-white animate-bounce">
            <MapPin size={20} strokeWidth={2.5} />
          </div>
        </div>

        {/* GPS Quick Location Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleCurrentLocationClick();
          }}
          disabled={isLocating}
          className="absolute right-4 bottom-4 z-30 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#16A34A] shadow-xl border border-[#E5E4E0] transition-all hover:bg-[#F0FDF4] active:scale-95"
          title="Detect My Farmland GPS Location"
        >
          {isLocating ? (
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#16A34A] border-t-transparent" />
          ) : (
            <Crosshair size={20} strokeWidth={2.5} />
          )}
        </button>

        {/* Compass Indicator */}
        <div className="absolute left-4 top-4 z-30 flex h-8 w-8 items-center justify-center rounded-xl bg-black/60 text-white backdrop-blur-xs text-[10px] font-black shadow-md">
          <Compass size={16} className="text-[#38BDF8]" />
        </div>

        {/* Navigation Grid Watermark */}
        <div className="absolute left-4 bottom-4 z-30 flex items-center gap-1.5 rounded-lg bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-xs shadow-md">
          <span className="text-[#86EFAC]">GPS Farmland Grid</span>
          <span>• Tap to reposition</span>
        </div>
      </div>

      {/* Bottom Coordinates & Location Details Strip */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between border-t border-[#E5E4E0] bg-white p-3.5 text-xs">
        <div className="flex items-center gap-2 text-[#374151]">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#16A34A]">
            <Radio size={14} />
          </div>
          <div>
            <p className="font-bold text-[#1F2937]">
              GPS Coordinates: <span className="font-mono text-[#16A34A]">{value.lat.toFixed(5)}° N, {value.lng.toFixed(5)}° E</span>
            </p>
            <p className="text-[10px] text-[#6B7280]">Accuracy: ±2.5m • Zone: Meerut Agricultural Cluster</p>
          </div>
        </div>

        {confirmLabel && onConfirm && (
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-[#22C55E] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#16A34A]"
          >
            {confirmLabel}
          </button>
        )}
      </div>
    </div>
  );
}
