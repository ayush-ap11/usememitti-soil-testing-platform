"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import maplibregl from "maplibre-gl";
import {
  Compass,
  Layers,
  Minus,
  Plus,
} from "lucide-react";
import { LatLng } from "@/lib/maps/live-route-service";
import {
  createMapInstance,
  switchMapStyle,
  MapStyleType,
} from "@/lib/maps/map-sdk";

export type MapLayer = "VECTOR" | "SATELLITE" | "TERRAIN";

export interface MapViewMarker {
  lat: number;
  lng: number;
  id?: string;
  element?: HTMLElement;
}

export interface MapViewProps {
  center?: LatLng;
  zoom?: number;
  interactive?: boolean;
  className?: string;
  children?: React.ReactNode;
  onMapClick?: (coords: LatLng) => void;
  onMapReady?: (map: maplibregl.Map) => void;
  showControls?: boolean;
  showLayerToggle?: boolean;
  showAttribution?: boolean;
  title?: string;
  subtitle?: string;
  badgeText?: string;
  badgeColor?: "green" | "amber" | "blue";
  routeCoordinates?: LatLng[];
  fitBoundsToRoute?: boolean;
}

export function MapView({
  center = { lat: 28.9845, lng: 77.7064 },
  zoom = 15,
  interactive = true,
  className = "h-[340px] sm:h-[400px]",
  children,
  onMapClick,
  onMapReady,
  showControls = true,
  showLayerToggle = true,
  showAttribution = false,
  title = "Live Field Navigation",
  subtitle = "High Precision Farmland Geolocation",
  badgeText = "GPS Active",
  badgeColor = "green",
  routeCoordinates,
  fitBoundsToRoute = true,
}: MapViewProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<maplibregl.Map | null>(null);
  const [layer, setLayer] = useState<MapStyleType>("VECTOR");
  const [currentZoom, setCurrentZoom] = useState(zoom);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    const initialCenter: [number, number] = [center.lng, center.lat];

    const map = createMapInstance({
      container: mapContainerRef.current,
      center: initialCenter,
      zoom: zoom,
      styleType: layer,
      interactive: interactive,
    });

    mapInstanceRef.current = map;

    map.on("zoom", () => {
      setCurrentZoom(Math.round(map.getZoom()));
    });

    // Ensure edge-to-edge tile rendering on load and resize
    map.on("load", () => {
      map.resize();
      if (routeCoordinates && routeCoordinates.length > 1) {
        addOrUpdateRoutePolyline(map, routeCoordinates, fitBoundsToRoute);
      }
    });

    // Handle immediate and delayed post-mount layout sizing
    requestAnimationFrame(() => {
      map.resize();
    });
    const t1 = setTimeout(() => map.resize(), 100);
    const t2 = setTimeout(() => map.resize(), 400);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && mapContainerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        map.resize();
      });
      resizeObserver.observe(mapContainerRef.current);
    }

    if (interactive && onMapClick) {
      map.on("click", (e) => {
        const { lng, lat } = e.lngLat;
        onMapClick({
          lat: +lat.toFixed(6),
          lng: +lng.toFixed(6),
        });
      });
    }

    if (onMapReady) {
      onMapReady(map);
    }

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []); // Run once on mount

  // Sync route coordinates changes with guaranteed immediate rendering
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const render = () => {
      if (routeCoordinates && routeCoordinates.length > 1) {
        addOrUpdateRoutePolyline(map, routeCoordinates, fitBoundsToRoute);
      }
    };

    if (map.isStyleLoaded()) {
      render();
    } else {
      map.once("load", render);
      map.once("styledata", () => {
        if (map.isStyleLoaded()) render();
      });
    }
  }, [routeCoordinates, fitBoundsToRoute]);

  // Center update sync
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const currentCenter = map.getCenter();
    if (
      Math.abs(currentCenter.lat - center.lat) > 0.0001 ||
      Math.abs(currentCenter.lng - center.lng) > 0.0001
    ) {
      map.flyTo({
        center: [center.lng, center.lat],
        essential: true,
      });
    }
  }, [center.lat, center.lng]);

  // Handle Layer Toggle (Vector / Satellite)
  const toggleLayer = useCallback(() => {
    const nextLayer: MapStyleType = layer === "SATELLITE" ? "VECTOR" : "SATELLITE";
    setLayer(nextLayer);
    if (mapInstanceRef.current) {
      switchMapStyle(mapInstanceRef.current, nextLayer);

      // Re-apply route layer after style reload if present
      mapInstanceRef.current.once("style.load", () => {
        if (routeCoordinates && routeCoordinates.length > 1 && mapInstanceRef.current) {
          addOrUpdateRoutePolyline(mapInstanceRef.current, routeCoordinates, false);
        }
      });
    }
  }, [layer, routeCoordinates]);

  const handleZoomIn = () => {
    if (mapInstanceRef.current) mapInstanceRef.current.zoomIn();
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) mapInstanceRef.current.zoomOut();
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

        {/* MOBILE ONLY Controls: Terrain/Vector toggle + Zoom controls (Hidden on Web/Desktop) */}
        <div className="flex sm:hidden items-center gap-2">
          {showLayerToggle && (
            <button
              type="button"
              onClick={toggleLayer}
              className="flex items-center gap-1 rounded-lg border border-[#E5E4E0] bg-[#FAF9F6] px-2 py-1 text-[10px] font-bold text-[#4B5563] hover:bg-[#F3F1ED] transition-colors cursor-pointer"
            >
              <Layers size={12} className="text-[#16A34A]" />
              <span className="capitalize">
                {layer === "SATELLITE" ? "Satellite" : "Vector"}
              </span>
            </button>
          )}

          {showControls && (
            <div className="flex items-center rounded-lg border border-[#E5E4E0] bg-[#FAF9F6] text-xs font-bold text-[#1F2937] overflow-hidden">
              <button
                type="button"
                onClick={handleZoomIn}
                className="px-2 py-1 hover:bg-[#E5E4E0] transition-colors cursor-pointer"
                title="Zoom In"
              >
                <Plus size={13} />
              </button>
              <span className="border-x border-[#E5E4E0] px-1.5 py-0.5 text-[10px] text-[#6B7280]">
                {currentZoom}z
              </span>
              <button
                type="button"
                onClick={handleZoomOut}
                className="px-2 py-1 hover:bg-[#E5E4E0] transition-colors cursor-pointer"
                title="Zoom Out"
              >
                <Minus size={13} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Real Map Canvas Viewport */}
      <div className="relative flex-1 w-full overflow-hidden select-none bg-[#E2E8F0]">
        <div ref={mapContainerRef} className="absolute inset-0 h-full w-full" />

        {/* Children Overlays (Custom Interactive Badges, Tooltips, React Portals) */}
        {children}

        {/* Compass Overlay Top-Left */}
        <div className="absolute left-3 top-3 z-20 flex h-7 w-7 items-center justify-center rounded-lg bg-black/60 text-white shadow-sm backdrop-blur-xs">
          <Compass size={14} className="text-[#38BDF8]" />
        </div>
      </div>
    </div>
  );
}

/**
 * Helper to add or update a GeoJSON line polyline on the MapLibre map
 */
function addOrUpdateRoutePolyline(
  map: maplibregl.Map,
  coords: LatLng[],
  fitBounds: boolean
) {
  if (!map || !coords || coords.length <= 1) return;
  if (!map.isStyleLoaded()) return;

  const lineCoordinates = coords.map((c) => [c.lng, c.lat]);
  const geojson: GeoJSON.Feature<GeoJSON.LineString> = {
    type: "Feature",
    properties: {},
    geometry: {
      type: "LineString",
      coordinates: lineCoordinates,
    },
  };

  const sourceId = "live-route-source";
  const glowLayerId = "live-route-glow";
  const mainLayerId = "live-route-main";

  try {
    const existingSource = map.getSource(sourceId) as maplibregl.GeoJSONSource | undefined;
    if (existingSource) {
      existingSource.setData(geojson);
    } else {
      map.addSource(sourceId, {
        type: "geojson",
        data: geojson,
      });
    }

    if (!map.getLayer(glowLayerId)) {
      map.addLayer({
        id: glowLayerId,
        type: "line",
        source: sourceId,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": "#22C55E",
          "line-width": 8,
          "line-opacity": 0.5,
        },
      });
    }

    if (!map.getLayer(mainLayerId)) {
      map.addLayer({
        id: mainLayerId,
        type: "line",
        source: sourceId,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": "#16A34A",
          "line-width": 4.5,
        },
      });
    }
  } catch (err) {
    console.warn("Failed to render route polyline:", err);
  }

  if (fitBounds && lineCoordinates.length > 0) {
    try {
      const bounds = new maplibregl.LngLatBounds(
        lineCoordinates[0] as [number, number],
        lineCoordinates[0] as [number, number]
      );
      for (const coord of lineCoordinates) {
        bounds.extend(coord as [number, number]);
      }
      map.fitBounds(bounds, { padding: 40, maxZoom: 16 });
    } catch (e) {
      // ignore
    }
  }
}

// Neutral alias export
export const LiveMapCanvas = MapView;
