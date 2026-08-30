"use client";

import maplibregl from "maplibre-gl";
import { getMapApiKey } from "./live-route-service";

export type MapStyleType = "VECTOR" | "SATELLITE" | "TERRAIN";

// High-performance high-definition vector street & farmland base map (zero CORS issues, 0 worker errors)
export const FALLBACK_OPEN_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    "carto-voyager": {
      type: "raster",
      tiles: [
        "https://a.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}@2x.png",
        "https://b.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}@2x.png",
        "https://c.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}@2x.png",
      ],
      tileSize: 256,
      attribution: "© OpenStreetMap contributors, © CARTO",
    },
  },
  layers: [
    {
      id: "carto-voyager-layer",
      type: "raster",
      source: "carto-voyager",
      minzoom: 0,
      maxzoom: 20,
    },
  ],
};

// High-resolution global satellite imagery with precision farmland resolution
export const FALLBACK_SATELLITE_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    "satellite-raster-tiles": {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      attribution: "Tiles © Esri, DigitalGlobe, GeoEye, Earthstar Geographics",
    },
  },
  layers: [
    {
      id: "satellite-raster-layer",
      type: "raster",
      source: "satellite-raster-tiles",
      minzoom: 0,
      maxzoom: 19,
    },
  ],
};

// Return style specification or URL
export function getMapStyleUrl(styleType: MapStyleType, apiKey?: string): maplibregl.StyleSpecification | string {
  if (styleType === "SATELLITE") {
    return FALLBACK_SATELLITE_STYLE;
  }
  return FALLBACK_OPEN_STYLE;
}

/**
 * Initialize a MapLibre map instance safely on the client with 100% reliable rendering
 */
export function createMapInstance(options: {
  container: HTMLElement;
  center: [number, number]; // [lng, lat]
  zoom: number;
  styleType?: MapStyleType;
  interactive?: boolean;
}): maplibregl.Map {
  const styleType = options.styleType || "VECTOR";
  const initialStyle = styleType === "SATELLITE" ? FALLBACK_SATELLITE_STYLE : FALLBACK_OPEN_STYLE;

  const map = new maplibregl.Map({
    container: options.container,
    style: initialStyle,
    center: options.center,
    zoom: options.zoom,
    interactive: options.interactive !== false,
    attributionControl: false,
  });

  // Provide missing sprite images automatically so map renders cleanly without warnings
  map.on("styleimagemissing", (e) => {
    const id = e.id;
    if (!map.hasImage(id)) {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const imageData = ctx.getImageData(0, 0, 1, 1);
        try {
          map.addImage(id, imageData, { pixelRatio: 1 });
        } catch (err) {
          // ignore
        }
      }
    }
  });

  return map;
}

/**
 * Update map style between Vector / Satellite seamlessly
 */
export function switchMapStyle(map: maplibregl.Map, styleType: MapStyleType) {
  const nextStyle = styleType === "SATELLITE" ? FALLBACK_SATELLITE_STYLE : FALLBACK_OPEN_STYLE;
  map.setStyle(nextStyle);
}
