"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import maplibregl from "maplibre-gl";
import {
  Compass,
  Crosshair,
  Layers,
  Plus,
  Radio,
} from "lucide-react";
import { createMapInstance, switchMapStyle, MapStyleType } from "@/lib/maps/map-sdk";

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
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);
  const [zoomLevel, setZoomLevel] = useState(16);
  const [mapMode, setMapMode] = useState<MapStyleType>("VECTOR");
  const [locatingInternal, setLocatingInternal] = useState(false);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    const initialCenter: [number, number] = [
      value.lng || DEFAULT_CENTER.lng,
      value.lat || DEFAULT_CENTER.lat,
    ];

    const map = createMapInstance({
      container: mapContainerRef.current,
      center: initialCenter,
      zoom: 16,
      styleType: mapMode,
      interactive: true,
    });

    mapInstanceRef.current = map;

    // Track zoom level changes
    map.on("zoom", () => {
      setZoomLevel(Math.round(map.getZoom()));
    });

    // Ensure map tiles resize and fill 100% on load and container change
    map.on("load", () => {
      map.resize();
    });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && mapContainerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        map.resize();
      });
      resizeObserver.observe(mapContainerRef.current);
    }

    // Custom Marker Element
    const el = document.createElement("div");
    el.className = "flex flex-col items-center pointer-events-none -translate-y-1/2";
    el.innerHTML = `
      <div class="mb-1 rounded-xl bg-white px-2.5 py-1 text-center shadow-xl border border-[#86EFAC] whitespace-nowrap text-[#1F2937]">
        <div class="flex items-center gap-1 text-[10px] font-black text-[#16A34A]">
          <span>Selected Farmland Plot Pin</span>
        </div>
      </div>
      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-xl shadow-[#22C55E]/40 border-2 border-white animate-bounce">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      </div>
    `;

    const marker = new maplibregl.Marker({
      element: el,
      draggable: true,
      anchor: "bottom",
    })
      .setLngLat(initialCenter)
      .addTo(map);

    markerRef.current = marker;

    // Handle Marker Drag
    marker.on("dragend", () => {
      const lngLat = marker.getLngLat();
      onChange({
        lat: +lngLat.lat.toFixed(6),
        lng: +lngLat.lng.toFixed(6),
      });
    });

    // Handle Map Click to reposition pin
    map.on("click", (e) => {
      const { lng, lat } = e.lngLat;
      marker.setLngLat([lng, lat]);
      onChange({
        lat: +lat.toFixed(6),
        lng: +lng.toFixed(6),
      });
    });

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      marker.remove();
      map.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
    };
  }, []); // Run once on mount

  // Sync external value coordinate changes to marker & map
  useEffect(() => {
    if (!mapInstanceRef.current || !markerRef.current) return;
    const currentMarkerLngLat = markerRef.current.getLngLat();
    const isDifferent =
      Math.abs(currentMarkerLngLat.lat - value.lat) > 0.00001 ||
      Math.abs(currentMarkerLngLat.lng - value.lng) > 0.00001;

    if (isDifferent) {
      markerRef.current.setLngLat([value.lng, value.lat]);
      mapInstanceRef.current.flyTo({
        center: [value.lng, value.lat],
        essential: true,
      });
    }
  }, [value.lat, value.lng]);

  // Handle Layer Toggle (Vector / Satellite)
  const toggleMapMode = useCallback(() => {
    const nextMode: MapStyleType = mapMode === "SATELLITE" ? "VECTOR" : "SATELLITE";
    setMapMode(nextMode);
    if (mapInstanceRef.current) {
      switchMapStyle(mapInstanceRef.current, nextMode);
    }
  }, [mapMode]);

  // Zoom In / Out Handlers
  const handleZoomIn = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomOut();
    }
  };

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

        // Immediately update parent form state
        onChange(liveCoords);

        // Update marker and pan map
        if (markerRef.current) {
          markerRef.current.setLngLat([liveCoords.lng, liveCoords.lat]);
        }
        if (mapInstanceRef.current) {
          mapInstanceRef.current.flyTo({
            center: [liveCoords.lng, liveCoords.lat],
            zoom: 17,
            essential: true,
          });
        }

        if (onUseCurrentLocation) {
          onUseCurrentLocation();
        }
      };

      // Attempt 1: High Accuracy GPS (6s timeout)
      navigator.geolocation.getCurrentPosition(
        applyPosition,
        (err) => {
          // Attempt 2: Standard Accuracy fallback with cached location (8s timeout)
          navigator.geolocation.getCurrentPosition(
            applyPosition,
            (fallbackErr) => {
              setLocatingInternal(false);
              console.info("Using standard farm plot coordinates (GPS unavailable)");
              if (onUseCurrentLocation) {
                onUseCurrentLocation();
              }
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
    <div
      className={`relative flex flex-col overflow-hidden rounded-3xl border-2 border-[#E5E4E0] bg-[#FAF9F6] shadow-sm ${className}`}
    >
      {/* Top Map Control Bar */}
      <div className="flex items-center justify-between gap-1.5 border-b border-[#E5E4E0] bg-white px-3 sm:px-4 py-2 sm:py-2.5 z-10 text-xs">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="flex h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#22C55E] animate-pulse shrink-0" />
          <span className="font-extrabold text-[#1F2937] text-[11px] sm:text-xs truncate">Farmland GPS</span>
          <span className="hidden xs:inline-block rounded-md bg-[#DCFCE7] px-1.5 py-0.5 text-[9px] sm:text-[10px] font-black text-[#16A34A] border border-[#86EFAC] shrink-0">
            Live
          </span>
        </div>

        {/* MOBILE ONLY Controls: Terrain/Vector toggle + Zoom buttons (Hidden on Web/Desktop) */}
        <div className="flex sm:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleMapMode}
            className="flex items-center gap-1 rounded-lg border border-[#E5E4E0] bg-[#FAF9F6] px-1.5 py-1 text-[10px] font-bold text-[#4B5563] hover:bg-[#F3F1ED] transition-colors cursor-pointer"
          >
            <Layers size={11} className="text-[#16A34A]" />
            <span>{mapMode === "SATELLITE" ? "Satellite" : "Vector"}</span>
          </button>

          <div className="flex items-center rounded-lg border border-[#E5E4E0] bg-[#FAF9F6] text-xs font-bold text-[#1F2937] overflow-hidden">
            <button
              type="button"
              onClick={handleZoomIn}
              className="px-1.5 py-0.5 hover:bg-[#E5E4E0] transition-colors cursor-pointer"
              title="Zoom in"
            >
              +
            </button>
            <span className="px-1 text-[9px] text-[#6B7280]">{zoomLevel}z</span>
            <button
              type="button"
              onClick={handleZoomOut}
              className="px-1.5 py-0.5 hover:bg-[#E5E4E0] transition-colors cursor-pointer"
              title="Zoom out"
            >
              −
            </button>
          </div>
        </div>
      </div>

      {/* Real Interactive Map Container */}
      <div className="relative flex-1 min-h-[300px] w-full overflow-hidden select-none bg-[#E2E8F0]">
        <div ref={mapContainerRef} className="absolute inset-0 h-full w-full" />

        {/* GPS Quick Location Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleCurrentLocationClick();
          }}
          disabled={isLocatingActive}
          className="absolute right-4 bottom-4 z-30 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#16A34A] shadow-xl border border-[#E5E4E0] transition-all hover:bg-[#F0FDF4] active:scale-95 cursor-pointer"
          title="Detect My Live GPS Location"
        >
          {isLocatingActive ? (
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#16A34A] border-t-transparent" />
          ) : (
            <Crosshair size={20} strokeWidth={2.5} />
          )}
        </button>

        {/* Compass Indicator */}
        <div className="absolute left-4 top-4 z-30 flex h-8 w-8 items-center justify-center rounded-xl bg-black/60 text-white backdrop-blur-xs text-[10px] font-black shadow-md">
          <Compass size={16} className="text-[#38BDF8]" />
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
              GPS Coordinates:{" "}
              <span className="font-mono text-[#16A34A]">
                {value.lat.toFixed(5)}° N, {value.lng.toFixed(5)}° E
              </span>
            </p>
            <p className="text-[10px] text-[#6B7280]">
              Accuracy: Live GPS Precision • High Accuracy
            </p>
          </div>
        </div>

        {confirmLabel && onConfirm && (
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-[#22C55E] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#16A34A] transition-colors cursor-pointer"
          >
            {confirmLabel}
          </button>
        )}
      </div>
    </div>
  );
}
