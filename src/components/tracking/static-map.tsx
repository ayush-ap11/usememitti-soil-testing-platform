"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import { ArrowRight, MapPin, Navigation } from "lucide-react";
import { MapView } from "@/components/maps/map-view";

export function StaticMap({
  plotName = "My Farmland Plot",
  agentName = "Agent Vikram Sharma",
  origin = { lat: 28.9800, lng: 77.7000 },
  destination = { lat: 28.9890, lng: 77.7120 },
}: {
  plotName?: string;
  agentName?: string;
  origin?: { lat: number; lng: number };
  destination?: { lat: number; lng: number };
}) {
  const mapRef = useRef<maplibregl.Map | null>(null);

  const handleMapReady = (map: maplibregl.Map) => {
    mapRef.current = map;

    // Agent Marker
    const agentEl = document.createElement("div");
    agentEl.className = "flex flex-col items-center pointer-events-none -translate-y-1/2";
    agentEl.innerHTML = `
      <div class="mb-1 rounded-xl bg-white px-2 py-0.5 text-center shadow-lg border border-[#FDE68A] whitespace-nowrap">
        <div class="flex items-center gap-1 text-[9px] font-black text-[#B45309]">
          <span>${agentName}</span>
        </div>
      </div>
      <div class="flex h-9 w-9 items-center justify-center rounded-full bg-[#F59E0B] text-white shadow-xl shadow-[#F59E0B]/40 border-2 border-white">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
      </div>
    `;

    new maplibregl.Marker({ element: agentEl, anchor: "center" })
      .setLngLat([origin.lng, origin.lat])
      .addTo(map);

    // Plot Pin
    const plotEl = document.createElement("div");
    plotEl.className = "flex flex-col items-center pointer-events-none -translate-y-1/2";
    plotEl.innerHTML = `
      <div class="mb-1 rounded-xl bg-white px-2 py-0.5 text-center shadow-lg border border-[#86EFAC] whitespace-nowrap">
        <div class="flex items-center gap-1 text-[9px] font-black text-[#16A34A]">
          <span>${plotName}</span>
        </div>
      </div>
      <div class="flex h-9 w-9 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-xl shadow-[#22C55E]/40 border-2 border-white animate-bounce">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      </div>
    `;

    new maplibregl.Marker({ element: plotEl, anchor: "bottom" })
      .setLngLat([destination.lng, destination.lat])
      .addTo(map);
  };

  return (
    <MapView
      title="Live Field Navigation"
      subtitle="Turn-by-turn road route"
      badgeText="Live Route Active"
      badgeColor="green"
      className="h-64 sm:h-72"
      center={origin}
      onMapReady={handleMapReady}
      routeCoordinates={[
        origin,
        { lat: (origin.lat + destination.lat) / 2 + 0.002, lng: (origin.lng + destination.lng) / 2 - 0.001 },
        destination,
      ]}
    >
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
