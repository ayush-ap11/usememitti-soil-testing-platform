"use client";

// [SIMULATED ROUTE ANIMATION - SWAP WITH LIVE GPS WEBSOCKET/STREAMING IN BACKEND INTEGRATION]
// This component simulates the live vehicle marker moving smoothly along the calculated road route.
// In a production backend, replace the local animation loop with WebSocket/GPS streaming coordinates.

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Info,
  MapPin,
  Navigation,
  Phone,
  Play,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tractor,
  Truck,
  Zap,
} from "lucide-react";
import { MapView } from "@/components/maps/map-view";
import {
  fetchLiveRoute,
  getPositionAlongRoute,
  RouteDetails,
  RoutePoint,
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

  const [routeDetails, setRouteDetails] = useState<RouteDetails | null>(null);
  const [loadingRoute, setLoadingRoute] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);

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

    const tick = () => {
      const now = Date.now();
      const deltaMs = now - lastTickTimeRef.current;
      lastTickTimeRef.current = now;

      // Calculate step advancement
      const progressDelta = (deltaMs / baseDurationMs) * speedMultiplier;

      setSession((prev) => {
        const nextProgress = Math.min(1.0, prev.progress + progressDelta);
        const updated = updateLiveTrackingSession(orderId, {
          progress: nextProgress,
          speedMultiplier,
        });

        // Trigger arrival when reaching 100%
        if (nextProgress >= 1.0 && prev.stage === "en_route") {
          updateLiveTrackingSession(orderId, { stage: "arrived" });
          if (onArrivalHandoff) {
            setTimeout(() => {
              onArrivalHandoff();
            }, 800);
          }
        }

        return updated;
      });

      if (session.progress < 1.0) {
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

    // Dynamic countdown minutes calculated from remaining distance
    const remainingMinutes = Math.max(1, Math.ceil((remainingKm / 24) * 60));
    const progressPercent = Math.min(100, Math.round(session.progress * 100));

    return {
      point,
      remainingKm,
      remainingMinutes,
      progressPercent,
    };
  }, [routeDetails, session.progress, session.origin.lat, session.origin.lng]);

  // Convert GPS coordinate to SVG Canvas percentage (0-100%)
  const getCanvasCoords = (lat: number, lng: number) => {
    const minLat = Math.min(session.origin.lat, session.destination.lat) - 0.003;
    const maxLat = Math.max(session.origin.lat, session.destination.lat) + 0.003;
    const minLng = Math.min(session.origin.lng, session.destination.lng) - 0.003;
    const maxLng = Math.max(session.origin.lng, session.destination.lng) + 0.003;

    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 100;

    return {
      x: Math.max(10, Math.min(90, x)),
      y: Math.max(12, Math.min(88, y)),
    };
  };

  // Generate SVG Path data for the route line
  const svgPathData = useMemo(() => {
    if (!routeDetails || routeDetails.points.length < 2) {
      return "M 15 80 Q 45 45 85 20";
    }

    return routeDetails.points.reduce((acc, pt, idx) => {
      const { x, y } = getCanvasCoords(pt.lat, pt.lng);
      const px = (x / 100) * 800;
      const py = (y / 100) * 450;
      return idx === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
    }, "");
  }, [routeDetails]);

  const originCanvas = getCanvasCoords(session.origin.lat, session.origin.lng);
  const destCanvas = getCanvasCoords(session.destination.lat, session.destination.lng);
  const currentCanvas = getCanvasCoords(
    currentMetrics.point.lat,
    currentMetrics.point.lng
  );

  const handleFastForward = (multiplier: number) => {
    setSpeedMultiplier(multiplier);
  };

  const handleInstantArrive = () => {
    updateLiveTrackingSession(orderId, {
      progress: 1.0,
      stage: "arrived",
    });
    setSession((prev) => ({
      ...prev,
      progress: 1.0,
      stage: "arrived",
    }));
    if (onArrivalHandoff) onArrivalHandoff();
  };

  const handleResetDemo = () => {
    const fresh = updateLiveTrackingSession(orderId, {
      progress: 0.05,
      stage: "en_route",
    });
    setSession(fresh);
    setSpeedMultiplier(1);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* ── 1. LIVE COUNTDOWN TOP BANNER ── */}
      <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] p-4 text-white shadow-xl shadow-black/10 border border-slate-700">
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
                  Live GPS Route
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
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                Distance Remaining
              </p>
              <p className="text-sm font-black text-[#4ADE80]">
                {currentMetrics.remainingKm} km away
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsMinimized((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/15"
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
          <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
            <span>Bhadoli Village Hub</span>
            <span className="text-[#86EFAC]">{currentMetrics.progressPercent}% Completed</span>
            <span>{session.destination.name}</span>
          </div>
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-800 border border-slate-700">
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
          >
            {/* SVG Path Route Layer */}
            <svg
              viewBox="0 0 800 450"
              className="pointer-events-none absolute inset-0 h-full w-full z-10"
            >
              <defs>
                <filter id="routePathGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>

                <linearGradient id="livePathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="40%" stopColor="#22C55E" />
                  <stop offset="100%" stopColor="#16A34A" />
                </linearGradient>
              </defs>

              {/* Path Underglow */}
              <path
                d={svgPathData}
                fill="none"
                stroke="#22C55E"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.35"
                filter="url(#routePathGlow)"
              />

              {/* Solid Base Route Line */}
              <path
                d={svgPathData}
                fill="none"
                stroke="url(#livePathGradient)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Dashed Animated Direction Path */}
              <path
                d={svgPathData}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeDasharray="10 8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-pulse"
              />
            </svg>

            {/* ── PIN 1: START POINT (HUB / ORIGIN) ── */}
            <div
              className="absolute z-20 flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${originCanvas.x}%`, top: `${originCanvas.y}%` }}
            >
              <div className="mb-1 rounded-lg bg-white/95 px-2 py-0.5 text-[9px] font-black text-[#475569] shadow-md border border-[#E2E8F0] whitespace-nowrap">
                Start: {session.origin.name}
              </div>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E293B] text-white shadow-md border-2 border-white">
                <Compass size={13} />
              </div>
            </div>

            {/* ── PIN 2: DESTINATION (FARM / PLOT) ── */}
            <div
              className="absolute z-20 flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${destCanvas.x}%`, top: `${destCanvas.y}%` }}
            >
              {/* Pulsing Radar Ring */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <span className="absolute -left-6 -top-6 h-12 w-12 rounded-full bg-[#22C55E]/35 animate-ping" />
                <span className="absolute -left-4 -top-4 h-8 w-8 rounded-full bg-[#22C55E]/50" />
              </div>

              {/* Farmland Tag */}
              <div className="mb-1 rounded-xl bg-white px-2.5 py-1 text-center shadow-lg border border-[#86EFAC] whitespace-nowrap">
                <div className="flex items-center gap-1 text-[10px] font-black text-[#16A34A]">
                  <Tractor size={12} />
                  <span>{session.destination.name}</span>
                </div>
                <p className="text-[9px] font-bold text-[#6B7280]">Destination Plot</p>
              </div>

              {/* Destination Farm Pin Icon */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-xl shadow-[#16A34A]/40 border-2 border-white animate-bounce">
                <MapPin size={20} strokeWidth={2.5} />
              </div>
            </div>

            {/* ── PIN 3: ANIMATED LIVE AGENT / VEHICLE MARKER ── */}
            <div
              className="absolute z-30 flex flex-col items-center -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ease-linear pointer-events-none"
              style={{
                left: `${currentCanvas.x}%`,
                top: `${currentCanvas.y}%`,
              }}
            >
              {/* Agent Radar Aura */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="absolute -left-5 -top-5 h-10 w-10 rounded-full bg-[#F59E0B]/40 animate-ping" />
                <span className="absolute -left-3.5 -top-3.5 h-7 w-7 rounded-full bg-[#F59E0B]/60" />
              </div>

              {/* Live Info Pill floating above vehicle */}
              <div className="mb-1.5 rounded-xl bg-[#1E293B] px-2.5 py-1 text-center shadow-2xl border border-[#F59E0B] whitespace-nowrap text-white">
                <div className="flex items-center gap-1.5 text-[10px] font-black text-[#FCD34D]">
                  <Navigation size={11} className="fill-[#F59E0B] text-[#F59E0B]" />
                  <span>{session.agent.name}</span>
                  <span className="text-[9px] text-slate-300 font-normal">
                    ({session.agent.rating} ★)
                  </span>
                </div>
                <p className="text-[9px] font-semibold text-slate-300">
                  Speed: {speedMultiplier > 1 ? `${28 * speedMultiplier} km/h (Fast)` : "28 km/h"}
                </p>
              </div>

              {/* Vehicle Icon Marker with Orientation Bearing */}
              <div
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-[#D97706] to-[#F59E0B] text-white shadow-2xl shadow-[#F59E0B]/60 border-2 border-white transition-transform duration-200"
                style={{
                  transform: `rotate(${currentMetrics.point.bearing || 45}deg)`,
                }}
              >
                <Navigation size={20} strokeWidth={2.5} className="fill-white" />
              </div>
            </div>

            {/* Bottom Status Pill on Map */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 shadow-xl border border-[#E5E4E0] text-xs font-black text-[#1F2937] backdrop-blur-md whitespace-nowrap">
              <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E] animate-ping" />
              <span>Agent on optimal rural road path</span>
              <ArrowRight size={13} className="text-[#16A34A]" />
              <span className="text-[#16A34A]">{currentMetrics.remainingKm} km to go</span>
            </div>
          </MapView>

          {/* ── SPEED & DEMO CONTROLS STRIP ── */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E5E4E0] bg-white p-3 shadow-xs text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#6B7280]">Simulation Controls:</span>
              <div className="flex items-center rounded-lg bg-[#F3F1ED] p-0.5">
                {[1, 2, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleFastForward(s)}
                    className={`rounded-md px-2.5 py-1 text-xs font-black transition-all ${
                      speedMultiplier === s
                        ? "bg-[#22C55E] text-white shadow-xs"
                        : "text-[#4B5563] hover:text-[#1F2937]"
                    }`}
                  >
                    {s}x Speed
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="small"
                variant="secondary"
                onClick={handleResetDemo}
                className="text-xs font-bold text-[#4B5563]"
              >
                <RotateCcw size={13} className="mr-1" />
                Restart Route
              </Button>
              <Button
                size="small"
                onClick={handleInstantArrive}
                className="bg-[#16A34A] text-white font-bold hover:bg-[#15803D] text-xs"
              >
                <Zap size={13} className="mr-1" />
                Instant Arrive
              </Button>
            </div>
          </div>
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
              className="flex items-center gap-2 text-xs font-bold text-[#166534] hover:underline"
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
                className="rounded-lg p-1 text-[#9CA3AF] hover:bg-[#F3F1ED] hover:text-[#1F2937]"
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
