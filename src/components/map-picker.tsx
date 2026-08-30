"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import { Crosshair, Radio } from "lucide-react";
import { MapView } from "@/components/maps/map-view";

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
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);
  const [locatingInternal, setLocatingInternal] = useState(false);

  const currentLat = Number(value?.lat) || DEFAULT_CENTER.lat;
  const currentLng = Number(value?.lng) || DEFAULT_CENTER.lng;

  // Setup Map Marker on Real Map (exact same style as live-tracking-map)
  const handleMapReady = (map: maplibregl.Map) => {
    mapRef.current = map;

    // Destination Farm Plot Pin
    const destEl = document.createElement("div");
    destEl.className = "flex flex-col items-center pointer-events-none";
    destEl.innerHTML = `
      <div class="mb-1 rounded-xl bg-white px-2.5 py-1 text-center shadow-lg border border-[#86EFAC] whitespace-nowrap text-[#1F2937]">
        <div class="flex items-center gap-1 text-[10px] font-black text-[#16A34A]">
          <span>Selected Farm Plot</span>
        </div>
      </div>
      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-xl shadow-[#16A34A]/40 border-2 border-white animate-bounce">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      </div>
    `;

    const marker = new maplibregl.Marker({
      element: destEl,
      anchor: "bottom",
    })
      .setLngLat([currentLng, currentLat])
      .addTo(map);

    markerRef.current = marker;
  };

  // Handle Map Click to reposition pin
  const handleMapClick = (coords: { lat: number; lng: number }) => {
    if (markerRef.current) {
      markerRef.current.setLngLat([coords.lng, coords.lat]);
    }
    onChange(coords);
  };

  // Sync external coordinate changes to marker and pan map
  useEffect(() => {
    if (!markerRef.current || !mapRef.current) return;
    const currentMarkerLngLat = markerRef.current.getLngLat();
    const isDifferent =
      Math.abs(currentMarkerLngLat.lat - currentLat) > 0.00001 ||
      Math.abs(currentMarkerLngLat.lng - currentLng) > 0.00001;

    if (isDifferent) {
      markerRef.current.setLngLat([currentLng, currentLat]);
      mapRef.current.flyTo({
        center: [currentLng, currentLat],
        essential: true,
      });
    }
  }, [currentLat, currentLng]);

  // High-accuracy live GPS location detection with automatic fallback
  const handleCurrentLocationClick = () => {
    if (typeof navigator !== "undefined" && navigator.geolocation) {
      setLocatingInternal(true);

      const applyPosition = (pos: GeolocationPosition) => {
        setLocatingInternal(false);
        const liveCoords = {
          lat: +pos.coords.latitude.toFixed(6),
          lng: +pos.coords.longitude.toFixed(6),
        };

        onChange(liveCoords);

        if (markerRef.current) {
          markerRef.current.setLngLat([liveCoords.lng, liveCoords.lat]);
        }
        if (mapRef.current) {
          mapRef.current.flyTo({
            center: [liveCoords.lng, liveCoords.lat],
            zoom: 17,
            essential: true,
          });
        }

        if (onUseCurrentLocation) {
          onUseCurrentLocation();
        }
      };

      navigator.geolocation.getCurrentPosition(
        applyPosition,
        () => {
          navigator.geolocation.getCurrentPosition(
            applyPosition,
            () => {
              setLocatingInternal(false);
              if (onUseCurrentLocation) onUseCurrentLocation();
            },
            { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
          );
        },
        { enableHighAccuracy: true, timeout: 6000, maximumAge: 60000 }
      );
    } else if (onUseCurrentLocation) {
      onUseCurrentLocation();
    }
  };

  const isLocatingActive = isLocating || locatingInternal;

  return (
    <MapView
      title="Pin Your Plot Location"
      subtitle="Farmland GPS Location"
      badgeText="Live GPS"
      badgeColor="green"
      className={className || "h-[360px] sm:h-[420px]"}
      center={{ lat: currentLat, lng: currentLng }}
      zoom={16}
      interactive={true}
      onMapReady={handleMapReady}
      onMapClick={handleMapClick}
    >
      {/* GPS Quick Location Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleCurrentLocationClick();
        }}
        disabled={isLocatingActive}
        className="absolute right-3.5 bottom-16 z-30 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#16A34A] shadow-xl border border-[#E5E4E0] transition-all hover:bg-[#F0FDF4] active:scale-95 cursor-pointer"
        title="Detect My Live GPS Location"
      >
        {isLocatingActive ? (
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#16A34A] border-t-transparent" />
        ) : (
          <Crosshair size={20} strokeWidth={2.5} />
        )}
      </button>

      {/* Bottom Coordinates & Confirmation Bar */}
      <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2 rounded-2xl bg-white/95 px-3.5 py-2.5 shadow-xl border border-[#E5E4E0] text-xs font-bold text-[#1F2937] backdrop-blur-md">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#16A34A]">
            <Radio size={14} />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[#1F2937]">
              GPS: <span className="font-mono text-[#16A34A]">{currentLat.toFixed(5)}° N, {currentLng.toFixed(5)}° E</span>
            </p>
            <p className="text-[10px] text-[#6B7280] truncate">
              Click anywhere on map to reposition pin
            </p>
          </div>
        </div>

        {confirmLabel && onConfirm && (
          <button
            type="button"
            onClick={onConfirm}
            className="shrink-0 rounded-xl bg-[#22C55E] px-3.5 py-1.5 text-xs font-black text-white shadow-sm hover:bg-[#16A34A] transition-colors cursor-pointer"
          >
            {confirmLabel}
          </button>
        )}
      </div>
    </MapView>
  );
}
