"use client";

// [SIMULATED ROUTE ANIMATION - SWAP WITH LIVE GPS WEBSOCKET/STREAMING IN BACKEND INTEGRATION]
// This component simulates the live vehicle marker moving smoothly along the calculated road route.
// In a production backend, replace the local animation loop with WebSocket/GPS streaming coordinates.

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import maplibregl from "maplibre-gl";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
  Navigation,
  Phone,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Tractor,
  Truck,
  Zap,
} from "lucide-react";
import { MapView } from "@/components/maps/map-view";
import {
  fetchLiveRoute,
  generateRealisticRoadRoute,
  getPositionAlongRoute,
  RouteDetails,
} from "@/lib/maps/live-route-service";
import {
  getOrCreateLiveTrackingSession,
  LiveTrackingSession,
  updateLiveTrackingSession,
} from "@/lib/mock/tracking-store";
import { Button } from "@/components/ui/button";

export interface LiveTrackingMapProps {
  orderId: number;
  onArrivalHandoff?: () => void;
  className?: string;
}

export function LiveTrackingMap({
  orderId,
  onArrivalHandoff,
  className = "",
}: LiveTrackingMapProps) {
  const [session, setSession] = useState<LiveTrackingSession>(() =>
    getOrCreateLiveTrackingSession(orderId)
  );

  // Initialize immediately with realistic road route so green path is visible from the start
  const [routeDetails, setRouteDetails] = useState<RouteDetails | null>(() =>
    generateRealisticRoadRoute(
      session?.origin || { lat: 28.972, lng: 77.6954, name: "Village Hub" },
      session?.destination || { lat: 28.9845, lng: 77.7064, name: "Plot" }
    )
  );
  const [loadingRoute, setLoadingRoute] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  // MapLibre references
  const mapRef = useRef<maplibregl.Map | null>(null);
  const originMarkerRef = useRef<maplibregl.Marker | null>(null);
  const destMarkerRef = useRef<maplibregl.Marker | null>(null);
  const vehicleMarkerRef = useRef<maplibregl.Marker | null>(null);

  // Animation frame ref
  const animFrameRef = useRef<number | null>(null);
  const lastTickTimeRef = useRef<number>(Date.now());

  // 1. Fetch Route on mount / initialization
  useEffect(() => {
    let isMounted = true;
    async function loadRoute() {
      setLoadingRoute(true);
      try {
        const fetched = await fetchLiveRoute(
          session.origin,
          session.destination
        );
        if (isMounted) {
          setRouteDetails(fetched);
        }
      } catch (err) {
        console.error("Failed to load navigation route:", err);
      } finally {
        if (isMounted) setLoadingRoute(false);
      }
    }
    loadRoute();
    return () => {
      isMounted = false;
    };
  }, [session.origin.lat, session.origin.lng, session.destination.lat, session.destination.lng]);

  // 2. Continuous Simulation Animation Loop
  useEffect(() => {
    if (!routeDetails || session.stage !== "en_route") return;

    // Total base duration = 180 seconds (3 minutes of simulated road travel)
    const baseDurationMs = 180000;
    let localProgress = session.progress;
    let lastStateUpdateTime = Date.now();

    const tick = () => {
      const now = Date.now();
      const deltaMs = now - lastTickTimeRef.current;
      lastTickTimeRef.current = now;

      // Calculate step advancement
      const progressDelta = (deltaMs / baseDurationMs) * speedMultiplier;
      localProgress = Math.min(1.0, localProgress + progressDelta);

      // Smoothly update marker on every frame directly
      if (vehicleMarkerRef.current && routeDetails && routeDetails.points.length) {
        const { point } = getPositionAlongRoute(routeDetails.points, localProgress);
        vehicleMarkerRef.current.setLngLat([point.lng, point.lat]);
        const navIcon = document.getElementById("vehicle-icon-circle");
        if (navIcon && point.bearing !== undefined) {
          navIcon.style.transform = `rotate(${point.bearing}deg)`;
        }
      }

      // Throttle React state update to every 250ms or when complete
      if (now - lastStateUpdateTime > 250 || localProgress >= 1.0) {
        lastStateUpdateTime = now;
        setSession((prev) => {
          const updated = updateLiveTrackingSession(orderId, {
            progress: localProgress,
            speedMultiplier,
          });

          if (localProgress >= 1.0 && prev.stage === "en_route") {
            updateLiveTrackingSession(orderId, { stage: "arrived" });
            if (onArrivalHandoff) {
              setTimeout(() => {
                onArrivalHandoff();
              }, 800);
            }
          }

          return updated;
        });
      }

      if (localProgress < 1.0) {
        animFrameRef.current = requestAnimationFrame(tick);
      }
    };

    lastTickTimeRef.current = Date.now();
    animFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [routeDetails, session.stage, speedMultiplier, orderId, onArrivalHandoff]);

  // Derived current position and metrics along route
  const currentMetrics = useMemo(() => {
    if (!routeDetails || !routeDetails.points.length) {
      return {
        point: { lat: session.origin.lat, lng: session.origin.lng, bearing: 45, distanceFromStartKm: 0 },
        remainingKm: 1.8,
        remainingMinutes: 6,
        progressPercent: Math.round(session.progress * 100),
      };
    }

    const { point, remainingKm, remainingPercent } = getPositionAlongRoute(
      routeDetails.points,
      session.progress
    );

    const remainingMinutes = Math.max(1, Math.ceil((remainingKm / 24) * 60));
    const progressPercent = Math.min(100, Math.round(session.progress * 100));

    return {
      point,
      remainingKm,
      remainingMinutes,
      progressPercent,
    };
  }, [routeDetails, session.progress, session.origin.lat, session.origin.lng]);

  // Setup Map Markers on Real Map
  const handleMapReady = (map: maplibregl.Map) => {
    mapRef.current = map;

    // Origin Marker (Hub)
    const originEl = document.createElement("div");
    originEl.className = "flex flex-col items-center pointer-events-none -translate-y-1/2";
    originEl.innerHTML = `
      <div class="mb-1 rounded-lg bg-white/95 px-2 py-0.5 text-[9px] font-black text-[#475569] shadow-md border border-[#E2E8F0] whitespace-nowrap">
        Start: ${session.origin.name}
      </div>
      <div class="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E293B] text-white shadow-md border-2 border-white">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
      </div>
    `;

    originMarkerRef.current = new maplibregl.Marker({
      element: originEl,
      anchor: "center",
    })
      .setLngLat([session.origin.lng, session.origin.lat])
      .addTo(map);

    // Destination Marker (Farm Plot)
    const destEl = document.createElement("div");
    destEl.className = "flex flex-col items-center pointer-events-none -translate-y-1/2";
    destEl.innerHTML = `
      <div class="mb-1 rounded-xl bg-white px-2.5 py-1 text-center shadow-lg border border-[#86EFAC] whitespace-nowrap">
        <div class="flex items-center gap-1 text-[10px] font-black text-[#16A34A]">
          <span>${session.destination.name}</span>
        </div>
        <p class="text-[9px] font-bold text-[#6B7280]">Destination Plot</p>
      </div>
      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-xl shadow-[#16A34A]/40 border-2 border-white animate-bounce">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      </div>
    `;

    destMarkerRef.current = new maplibregl.Marker({
      element: destEl,
      anchor: "bottom",
    })
      .setLngLat([session.destination.lng, session.destination.lat])
      .addTo(map);

    // Live Vehicle Marker
    const vehicleEl = document.createElement("div");
    vehicleEl.className = "flex flex-col items-center pointer-events-none -translate-y-1/2 transition-transform duration-100";
    vehicleEl.innerHTML = `
      <div class="mb-1 rounded-xl bg-[#1E293B] px-2 py-0.5 text-center shadow-2xl border border-[#F59E0B] whitespace-nowrap text-white">
        <div class="flex items-center gap-1 text-[9px] font-black text-[#FCD34D]">
          <span>${session.agent.name}</span>
        </div>
      </div>
      <div id="vehicle-icon-circle" class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#D97706] to-[#F59E0B] text-white shadow-2xl shadow-[#F59E0B]/60 border-2 border-white">
        <svg id="vehicle-nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
      </div>
    `;

    vehicleMarkerRef.current = new maplibregl.Marker({
      element: vehicleEl,
      anchor: "center",
    })
      .setLngLat([session.origin.lng, session.origin.lat])
      .addTo(map);
  };

  // Update Vehicle Marker Position on each tick
  useEffect(() => {
    if (vehicleMarkerRef.current && currentMetrics.point) {
      vehicleMarkerRef.current.setLngLat([
        currentMetrics.point.lng,
        currentMetrics.point.lat,
      ]);

      const navIcon = document.getElementById("vehicle-icon-circle");
      if (navIcon && currentMetrics.point.bearing !== undefined) {
        navIcon.style.transform = `rotate(${currentMetrics.point.bearing}deg)`;
      }
    }
  }, [currentMetrics.point]);


  return (
    <div className={`space-y-4 ${className}`}>
      {/* ── 1. LIVE COUNTDOWN TOP BANNER ── */}
      <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#14532D] via-[#166534] to-[#15803D] p-4 text-white shadow-xl shadow-emerald-950/15 border border-emerald-500/30">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#22C55E] to-[#16A34A] text-white shadow-lg shadow-[#22C55E]/30">
              <Truck size={24} strokeWidth={2.5} className="animate-pulse" />
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#86EFAC] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#22C55E] border-2 border-white"></span>
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#86EFAC]">
                  {session.serviceOption === "PICKUP"
                    ? "Sample Collection En Route"
                    : "Field Testing Visit"}
                </span>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-[#DCFCE7] border border-white/20">
                  Live Real-Time GPS
                </span>
              </div>

              <h2 className="text-lg font-black text-white sm:text-xl tracking-tight">
                {currentMetrics.progressPercent >= 100 ? (
                  <span className="text-[#4ADE80]">Agent has arrived at plot!</span>
                ) : (
                  <>
                    Arriving in{" "}
                    <span className="text-[#FEF08A] underline decoration-[#F59E0B] decoration-2 underline-offset-4">
                      {currentMetrics.remainingMinutes} {currentMetrics.remainingMinutes === 1 ? "min" : "mins"}
                    </span>
                  </>
                )}
              </h2>
            </div>
          </div>

          {/* Right Metrics Pill */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="rounded-2xl bg-white/10 px-3.5 py-2 backdrop-blur-md border border-white/15 text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#DCFCE7]/80">
                Distance Remaining
              </p>
              <p className="text-sm font-black text-[#FEF08A]">
                {currentMetrics.remainingKm} km away
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsMinimized((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/15 cursor-pointer"
              title={isMinimized ? "Expand Map View" : "Minimize Map"}
            >
              <ChevronRight
                size={18}
                className={`transition-transform duration-200 ${
                  isMinimized ? "rotate-90" : "-rotate-90"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Thin Animated Route Progress Bar */}
        <div className="mt-3.5">
          <div className="flex justify-between text-[10px] font-bold text-[#DCFCE7]/80 mb-1">
            <span>Bhadoli Village Hub</span>
            <span className="text-[#FEF08A]">{currentMetrics.progressPercent}% Completed</span>
            <span>{session.destination.name}</span>
          </div>
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-black/25 border border-white/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] via-[#22C55E] to-[#10B981] transition-all duration-300 ease-out"
              style={{ width: `${Math.max(5, currentMetrics.progressPercent)}%` }}
            />
          </div>
        </div>
      </div>

      {/* ── 2. LIVE ROUTE MAP CANVAS (COLLAPSIBLE) ── */}
      {!isMinimized && (
        <div className="space-y-3">
          <MapView
            title="Live Route Tracking"
            subtitle="Turn-by-turn road route navigation"
            badgeText={loadingRoute ? "Routing..." : "Live Route Active"}
            badgeColor="green"
            className="h-[360px] sm:h-[420px]"
            routeCoordinates={routeDetails?.points || []}
            center={session.origin}
            onMapReady={handleMapReady}
          >
            {/* Bottom Status Pill on Map */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 shadow-xl border border-[#E5E4E0] text-xs font-black text-[#1F2937] backdrop-blur-md whitespace-nowrap">
              <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E] animate-ping" />
              <span>Agent on road navigation route</span>
              <ArrowRight size={13} className="text-[#16A34A]" />
              <span className="text-[#16A34A]">{currentMetrics.remainingKm} km to go</span>
            </div>
          </MapView>
        </div>
      )}

      {/* ── 3. AGENT PROFILE CARD ── */}
      <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {/* Agent Photo */}
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-[#86EFAC] shadow-md bg-[#DCFCE7]">
              <Image
                src={session.agent.photoUrl}
                alt={session.agent.name}
                fill
                className="object-cover"
                sizes="64px"
              />
              <div className="absolute bottom-0 right-0 rounded-tl-lg bg-[#16A34A] p-0.5 text-white">
                <CheckCircle2 size={12} />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-[#1F2937] sm:text-lg">
                  {session.agent.name}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2 py-0.5 text-xs font-black text-[#B45309] border border-[#FDE68A]">
                  ★ {session.agent.rating}
                </span>
              </div>

              <p className="mt-0.5 text-xs font-semibold text-[#6B7280]">
                {session.agent.vehicleName} •{" "}
                <span className="font-mono text-[#1F2937]">
                  {session.agent.vehicleNumber}
                </span>
              </p>

              <div className="mt-1 flex items-center gap-1.5 text-[11px] font-bold text-[#16A34A]">
                <ShieldCheck size={14} />
                <span>NABL & Useme Certified Field Agent</span>
              </div>
            </div>
          </div>

          {/* Quick Communication CTAs */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${session.agent.phone}`}
              className="flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-xl bg-[#22C55E] px-4 py-2.5 text-xs font-black text-white hover:bg-[#16A34A] shadow-md shadow-[#22C55E]/20 transition-all"
            >
              <Phone size={14} />
              <span>Call Agent</span>
            </a>
            <a
              href={`https://wa.me/${session.agent.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-2.5 text-xs font-bold text-[#1F2937] hover:bg-[#F3F1ED] transition-all"
            >
              <Smartphone size={14} className="text-[#16A34A]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* ── 4. SAFETY & TRUST LINE ── */}
        <div className="mt-4 border-t border-[#F3F1ED] pt-3.5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowVerificationModal(true)}
              className="flex items-center gap-2 text-xs font-bold text-[#166534] hover:underline cursor-pointer"
            >
              <ShieldCheck size={14} className="text-[#22C55E]" />
              <span>Learn about Useme agent verification & protocol safety</span>
            </button>
            <span className="text-[10px] text-[#9CA3AF]">
              Order #{orderId}
            </span>
          </div>
        </div>
      </div>

      {/* Safety & Verification Modal */}
      {showVerificationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A]">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h4 className="font-black text-[#1F2937]">Agent Verification Standard</h4>
                  <p className="text-xs text-[#6B7280]">Useme 5-Tier Partner Safety</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowVerificationModal(false)}
                className="rounded-lg p-1 text-[#9CA3AF] hover:bg-[#F3F1ED] hover:text-[#1F2937] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-[#4B5563]">
              <div className="rounded-xl bg-[#FAF9F6] p-3 border border-[#E5E4E0]">
                <p className="font-bold text-[#1F2937]">1. Police & Background Verification</p>
                <p className="mt-0.5 text-[#6B7280]">All agents undergo 100% Aadhaar KYC and local police verification before field deployment.</p>
              </div>

              <div className="rounded-xl bg-[#FAF9F6] p-3 border border-[#E5E4E0]">
                <p className="font-bold text-[#1F2937]">2. ICAR Soil Protocol Certification</p>
                <p className="mt-0.5 text-[#6B7280]">Trained in geo-tagged sampling, 6-inch auger depth marking, and contamination-proof bagging.</p>
              </div>

              <div className="rounded-xl bg-[#FAF9F6] p-3 border border-[#E5E4E0]">
                <p className="font-bold text-[#1F2937]">3. Real-Time Geofence Check-In</p>
                <p className="mt-0.5 text-[#6B7280]">Agent cannot start sampling until GPS location is verified within 250m of your registered plot.</p>
              </div>
            </div>

            <div className="mt-5">
              <Button
                fullWidth
                size="large"
                onClick={() => setShowVerificationModal(false)}
                className="bg-[#16A34A] text-white font-bold"
              >
                Understood & Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
