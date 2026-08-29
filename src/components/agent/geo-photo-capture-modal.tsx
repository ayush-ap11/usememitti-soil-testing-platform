"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AgentJobStep } from "@/lib/mock/agent-store";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Crosshair,
  Locate,
  MapPin,
  RefreshCw,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface GeoPhotoCaptureModalProps {
  step: AgentJobStep;
  plotLat: number;
  plotLng: number;
  plotName: string;
  isOpen: boolean;
  onClose: () => void;
  onConfirmPhoto: (photoUrl: string, lat: number, lng: number) => void;
}

const SAMPLE_FIELD_PHOTOS = [
  "/images/fields/soil_core_sampling.jpg",
  "/images/fields/digital_probe_testing.jpg",
  "/images/fields/farm_field_overview.jpg",
  "/images/fields/sample_bag_barcode.jpg",
];


export function GeoPhotoCaptureModal({
  step,
  plotLat,
  plotLng,
  plotName,
  isOpen,
  onClose,
  onConfirmPhoto,
}: GeoPhotoCaptureModalProps) {
  const [selectedPhoto, setSelectedPhoto] = useState(SAMPLE_FIELD_PHOTOS[0]);
  const [capturedLat, setCapturedLat] = useState<number>(plotLat);
  const [capturedLng, setCapturedLng] = useState<number>(plotLng);
  const [isLocating, setIsLocating] = useState(false);
  const [geoSource, setGeoSource] = useState<"LIVE_GPS" | "SIMULATED_PLOT" | "SIMULATED_FAR">("SIMULATED_PLOT");

  // Calculate distance
  const R = 6371e3;
  const φ1 = (capturedLat * Math.PI) / 180;
  const φ2 = (plotLat * Math.PI) / 180;
  const Δφ = ((plotLat - capturedLat) * Math.PI) / 180;
  const Δλ = ((plotLng - capturedLng) * Math.PI) / 180;
  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distanceMeters = Math.round(R * c);
  const isVerified = distanceMeters <= 250;

  // Real browser geolocation trigger
  const requestLiveGps = () => {
    if (typeof navigator !== "undefined" && navigator.geolocation) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCapturedLat(Number(pos.coords.latitude.toFixed(6)));
          setCapturedLng(Number(pos.coords.longitude.toFixed(6)));
          setGeoSource("LIVE_GPS");
          setIsLocating(false);
        },
        () => {
          // Fallback to plot coordinates
          setCapturedLat(plotLat);
          setCapturedLng(plotLng);
          setGeoSource("SIMULATED_PLOT");
          setIsLocating(false);
        },
        { enableHighAccuracy: true, timeout: 6000 }
      );
    }
  };

  const handleSimulateFar = () => {
    // Offset by ~600m
    setCapturedLat(plotLat + 0.005);
    setCapturedLng(plotLng + 0.005);
    setGeoSource("SIMULATED_FAR");
  };

  const handleSimulateAtPlot = () => {
    setCapturedLat(plotLat + 0.0001);
    setCapturedLng(plotLng + 0.0001);
    setGeoSource("SIMULATED_PLOT");
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] max-w-lg w-full overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl transition-all sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F1ED] text-[#6B7280] transition-colors hover:bg-[#E5E4E0] hover:text-[#1F2937]"
        >
          <X size={18} />
        </button>

        {/* Title */}
        <div className="flex items-center gap-2 text-xs font-bold text-[#16A34A] uppercase tracking-wider">
          <Camera size={15} />
          <span>Capture Geo-Verified Step Photo</span>
        </div>

        <h2 className="mt-1 text-lg font-black text-[#1F2937] sm:text-xl">
          {step.label}
        </h2>
        <p className="mt-0.5 text-xs text-[#6B7280]">{step.description}</p>

        {/* Photo Viewport */}
        <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-inner">
          <Image
            src={selectedPhoto}
            alt={step.label}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 500px"
          />

          {/* Live Geotag Stamp in viewport corner */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5 rounded-xl bg-black/70 p-2 text-white backdrop-blur-xs text-[10px]">
            <div className="flex items-center justify-between">
              <span className="font-bold flex items-center gap-1">
                <MapPin size={11} className="text-[#22C55E]" />
                {capturedLat.toFixed(5)}, {capturedLng.toFixed(5)}
              </span>
              <span className="text-white/80">
                {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          </div>
        </div>

        {/* Photo Selection Strip */}
        <div className="mt-3">
          <p className="text-[11px] font-bold text-[#6B7280] mb-1.5">
            Select / Take Field Shot:
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {SAMPLE_FIELD_PHOTOS.map((img, i) => (
              <div
                key={i}
                onClick={() => setSelectedPhoto(img)}
                className={`relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                  selectedPhoto === img
                    ? "border-[#22C55E] scale-105"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt="Sample"
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
            ))}
          </div>
        </div>

        {/* --- GEOLOCATION VERIFICATION STATUS CARD --- */}
        <div
          className={`mt-4 rounded-2xl p-4 border transition-all ${
            isVerified
              ? "bg-[#F0FDF4] border-[#86EFAC] text-[#15803D]"
              : "bg-[#FEF3C7] border-[#FCD34D] text-[#92400E]"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2">
              {isVerified ? (
                <CheckCircle2 size={18} className="text-[#16A34A] shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle size={18} className="text-[#D97706] shrink-0 mt-0.5" />
              )}
              <div>
                <p className="text-xs font-black">
                  {isVerified
                    ? "Location Verified (Within Plot Bounds)"
                    : "Warning: Location Far From Plot"}
                </p>

                <p className="text-[11px] mt-0.5 leading-tight">
                  {isVerified
                    ? `Captured photo is ${distanceMeters}m from ${plotName} center. Meets certification protocol.`
                    : `Captured photo is ${distanceMeters}m away from ${plotName}. Protocol requires < 250m.`}
                </p>
              </div>
            </div>

            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/80 shrink-0">
              {distanceMeters}m away
            </span>
          </div>

          {/* GPS Simulation / Real GPS Controls */}
          <div className="mt-3 pt-2.5 border-t border-black/10 flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
            <span className="font-semibold">GPS Source:</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={handleSimulateAtPlot}
                className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                  geoSource === "SIMULATED_PLOT"
                    ? "bg-[#16A34A] text-white"
                    : "bg-white/80 hover:bg-white"
                }`}
              >
                At Plot
              </button>
              <button
                type="button"
                onClick={handleSimulateFar}
                className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                  geoSource === "SIMULATED_FAR"
                    ? "bg-[#D97706] text-white"
                    : "bg-white/80 hover:bg-white"
                }`}
              >
                Far Away
              </button>
              <button
                type="button"
                onClick={requestLiveGps}
                className="px-2 py-0.5 rounded-md bg-white/80 hover:bg-white font-bold flex items-center gap-1"
              >
                <Crosshair size={11} className={isLocating ? "animate-spin" : ""} />
                Live GPS
              </button>
            </div>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="mt-6 flex flex-col gap-2">
          <Button
            size="large"
            fullWidth
            onClick={() => {
              onConfirmPhoto(selectedPhoto, capturedLat, capturedLng);
              onClose();
            }}
            className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-bold shadow-md shadow-[#22C55E]/20"
          >
            <CheckCircle2 size={18} className="mr-2" />
            Confirm Geotagged Photo & Complete Step
          </Button>

          <button
            type="button"
            onClick={onClose}
            className="py-1.5 text-xs font-bold text-[#6B7280] hover:text-[#1F2937]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
