// [SIMULATED ROUTE ANIMATION - SWAP WITH LIVE GPS WEBSOCKET/STREAMING IN BACKEND INTEGRATION]
// This service provides route generation and geometry calculations for live tracking.
// When connecting to a real backend, replace the local polyline generator with live WebSocket GPS coordinates.

export interface LatLng {
  lat: number;
  lng: number;
}

export interface RoutePoint extends LatLng {
  distanceFromStartKm: number;
  bearing?: number;
}

export interface RouteDetails {
  points: RoutePoint[];
  totalDistanceKm: number;
  estimatedDurationMins: number;
  origin: LatLng;
  destination: LatLng;
  waypointsSummary: string[];
}

/**
 * Calculate the great-circle distance between two coordinates in Kilometers (Haversine formula)
 */
export function calculateDistanceKm(p1: LatLng, p2: LatLng): number {
  const R = 6371; // Earth radius in km
  const dLat = ((p2.lat - p1.lat) * Math.PI) / 180;
  const dLng = ((p2.lng - p1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((p1.lat * Math.PI) / 180) *
      Math.cos((p2.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Calculate heading / bearing in degrees between two coordinates (0° is North, 90° is East)
 */
export function calculateBearing(start: LatLng, end: LatLng): number {
  const lat1 = (start.lat * Math.PI) / 180;
  const lat2 = (end.lat * Math.PI) / 180;
  const dLng = ((end.lng - start.lng) * Math.PI) / 180;

  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);

  const brng = (Math.atan2(y, x) * 180) / Math.PI;
  return (brng + 360) % 360;
}

/**
 * Generates a realistic road-following polyline between an origin hub and a destination plot.
 */
export function generateRealisticRoadRoute(
  origin: LatLng,
  destination: LatLng
): RouteDetails {
  // Define realistic intermediate road turns and village path waypoints
  const dLat = destination.lat - origin.lat;
  const dLng = destination.lng - origin.lng;

  // Road waypoints mimicking rural/agricultural grid layout
  const rawWaypoints: LatLng[] = [
    { lat: origin.lat, lng: origin.lng },
    {
      lat: origin.lat + dLat * 0.15 + 0.0004,
      lng: origin.lng + dLng * 0.05 - 0.0003,
    },
    {
      lat: origin.lat + dLat * 0.35 - 0.0002,
      lng: origin.lng + dLng * 0.28 + 0.0005,
    },
    {
      lat: origin.lat + dLat * 0.52 + 0.0006,
      lng: origin.lng + dLng * 0.5 + 0.0002,
    },
    {
      lat: origin.lat + dLat * 0.72 - 0.0003,
      lng: origin.lng + dLng * 0.78 - 0.0004,
    },
    {
      lat: origin.lat + dLat * 0.88 + 0.0002,
      lng: origin.lng + dLng * 0.92 + 0.0003,
    },
    { lat: destination.lat, lng: destination.lng },
  ];

  // Interpolate waypoints to create a smooth, dense path (60+ points) for jitter-free animation
  const densePoints: RoutePoint[] = [];
  let cumulativeDistance = 0;

  for (let i = 0; i < rawWaypoints.length - 1; i++) {
    const pA = rawWaypoints[i];
    const pB = rawWaypoints[i + 1];
    const segments = 12; // 12 subdivisions per leg

    for (let s = 0; s < segments; s++) {
      const t = s / segments;
      const lat = pA.lat + (pB.lat - pA.lat) * t;
      const lng = pA.lng + (pB.lng - pA.lng) * t;

      if (densePoints.length > 0) {
        const prev = densePoints[densePoints.length - 1];
        const stepDist = calculateDistanceKm(prev, { lat, lng });
        cumulativeDistance += stepDist;
      }

      densePoints.push({
        lat,
        lng,
        distanceFromStartKm: cumulativeDistance,
        bearing: calculateBearing(pA, pB),
      });
    }
  }

  // Append exact destination
  const lastPoint = densePoints[densePoints.length - 1];
  const finalStep = calculateDistanceKm(lastPoint, destination);
  cumulativeDistance += finalStep;
  densePoints.push({
    lat: destination.lat,
    lng: destination.lng,
    distanceFromStartKm: cumulativeDistance,
    bearing: calculateBearing(lastPoint, destination),
  });

  const totalDistanceKm = +cumulativeDistance.toFixed(2);
  // Average agent vehicle speed ~ 25-30 km/h on rural roads
  const estimatedDurationMins = Math.max(3, Math.ceil((totalDistanceKm / 26) * 60));

  return {
    points: densePoints,
    totalDistanceKm,
    estimatedDurationMins,
    origin,
    destination,
    waypointsSummary: [
      "Useme Bhadoli Hub (Origin)",
      "Meerut Bypass Rural Road",
      "Kisan Marg Junction",
      "Farmland Access Canal Road",
      "Plot Gate (Destination)",
    ],
  };
}

// In-session route cache: Key -> RouteDetails
const inSessionRouteCache = new Map<string, RouteDetails>();

let apiKeyWarningLogged = false;

/**
 * Validates and retrieves the Map API key.
 * Reads NEXT_PUBLIC_MAPS_API_KEY, NEXT_PUBLIC_MAP_API_KEY, or NEXT_PUBLIC_OLA_MAPS_API_KEY.
 * Logs a prominent console error on first access if not configured.
 */
export function getMapApiKey(): string | undefined {
  const key =
    typeof process !== "undefined"
      ? process.env?.NEXT_PUBLIC_MAPS_API_KEY ||
        process.env?.NEXT_PUBLIC_MAP_API_KEY ||
        process.env?.NEXT_PUBLIC_OLA_MAPS_API_KEY
      : undefined;

  if (!key && !apiKeyWarningLogged) {
    apiKeyWarningLogged = true;
    console.error(
      "⚠️ Map API key not configured — maps will not render correctly"
    );
  }

  return key || undefined;
}

/**
 * Decode an encoded polyline string into LatLng coordinates
 */
export function decodePolyline(encoded: string): LatLng[] {
  const points: LatLng[] = [];
  let index = 0;
  const len = encoded.length;
  let lat = 0;
  let lng = 0;

  while (index < len) {
    let b: number;
    let shift = 0;
    let result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlat = (result & 1) !== 0 ? ~(result >> 1) : result >> 1;
    lat += dlat;

    shift = 0;
    result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlng = (result & 1) !== 0 ? ~(result >> 1) : result >> 1;
    lng += dlng;

    points.push({ lat: lat / 1e5, lng: lng / 1e5 });
  }

  return points;
}

/**
 * Convert an array of LatLng coordinates into dense RoutePoint array with cumulative distances and bearings
 */
export function processRawRoutePoints(
  rawPoints: LatLng[],
  origin: LatLng,
  destination: LatLng,
  totalDistanceMeters?: number,
  totalDurationSeconds?: number
): RouteDetails {
  if (rawPoints.length === 0) {
    return generateRealisticRoadRoute(origin, destination);
  }

  const densePoints: RoutePoint[] = [];
  let cumulativeDistance = 0;

  for (let i = 0; i < rawPoints.length; i++) {
    const current = rawPoints[i];
    if (i > 0) {
      const prev = rawPoints[i - 1];
      const stepDist = calculateDistanceKm(prev, current);
      cumulativeDistance += stepDist;
      densePoints.push({
        lat: current.lat,
        lng: current.lng,
        distanceFromStartKm: +cumulativeDistance.toFixed(3),
        bearing: calculateBearing(prev, current),
      });
    } else {
      densePoints.push({
        lat: current.lat,
        lng: current.lng,
        distanceFromStartKm: 0,
        bearing: rawPoints.length > 1 ? calculateBearing(current, rawPoints[1]) : 0,
      });
    }
  }

  const calculatedDistKm = +cumulativeDistance.toFixed(2);
  const totalDistanceKm = totalDistanceMeters
    ? +(totalDistanceMeters / 1000).toFixed(2)
    : calculatedDistKm;
  const estimatedDurationMins = totalDurationSeconds
    ? Math.ceil(totalDurationSeconds / 60)
    : Math.max(3, Math.ceil((totalDistanceKm / 26) * 60));

  return {
    points: densePoints,
    totalDistanceKm,
    estimatedDurationMins,
    origin,
    destination,
    waypointsSummary: [
      "Origin Hub",
      "Connecting Highway",
      "Rural Agricultural Road",
      "Destination Plot",
    ],
  };
}

/**
 * Route provider client wrapper with in-session caching and graceful fallback.
 */
export async function fetchLiveRoute(
  origin: LatLng,
  destination: LatLng,
  apiKeyOverride?: string
): Promise<RouteDetails> {
  const cacheKey = `${origin.lat.toFixed(5)},${origin.lng.toFixed(5)}->${destination.lat.toFixed(5)},${destination.lng.toFixed(5)}`;

  // 1. Check in-session cache
  if (inSessionRouteCache.has(cacheKey)) {
    return inSessionRouteCache.get(cacheKey)!;
  }

  const key = apiKeyOverride || getMapApiKey();

  if (key) {
    try {
      const url = `https://api.olamaps.io/routing/v1/directions?origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}&api_key=${key}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.routes && data.routes.length > 0) {
          const route = data.routes[0];
          let decodedPoints: LatLng[] = [];

          if (route.overview_polyline) {
            decodedPoints = decodePolyline(route.overview_polyline);
          } else if (route.geometry?.coordinates) {
            decodedPoints = route.geometry.coordinates.map((c: [number, number]) => ({
              lat: c[1],
              lng: c[0],
            }));
          }

          if (decodedPoints.length > 0) {
            const distanceMeters = route.legs?.[0]?.distance?.value || route.distance;
            const durationSeconds = route.legs?.[0]?.duration?.value || route.duration;
            const result = processRawRoutePoints(
              decodedPoints,
              origin,
              destination,
              distanceMeters,
              durationSeconds
            );
            inSessionRouteCache.set(cacheKey, result);
            return result;
          }
        }
      }
    } catch (e) {
      console.warn("Live Routing API call encountered error:", e);
    }
  }

  // Fallback trigger: Log explicit console warning
  console.warn(
    "⚠️ Using simulated route — Directions API call failed or key missing"
  );

  const fallbackResult = generateRealisticRoadRoute(origin, destination);
  inSessionRouteCache.set(cacheKey, fallbackResult);
  return fallbackResult;
}

/**
 * Get interpolated position along the route given progress (0.0 to 1.0)
 */
export function getPositionAlongRoute(
  points: RoutePoint[],
  progress: number
): { point: RoutePoint; index: number; remainingKm: number; remainingPercent: number } {
  if (!points || points.length === 0) {
    return {
      point: { lat: 0, lng: 0, distanceFromStartKm: 0, bearing: 0 },
      index: 0,
      remainingKm: 0,
      remainingPercent: 0,
    };
  }

  const clampedProgress = Math.max(0, Math.min(1, progress));
  const totalPoints = points.length;
  const targetIndex = Math.min(
    totalPoints - 1,
    Math.floor(clampedProgress * (totalPoints - 1))
  );

  const currentPoint = points[targetIndex];
  const totalDist = points[points.length - 1].distanceFromStartKm;
  const coveredDist = currentPoint.distanceFromStartKm;
  const remainingKm = Math.max(0, +(totalDist - coveredDist).toFixed(2));
  const remainingPercent = Math.round((1 - clampedProgress) * 100);

  return {
    point: currentPoint,
    index: targetIndex,
    remainingKm,
    remainingPercent,
  };
}
