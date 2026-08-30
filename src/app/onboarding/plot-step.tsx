"use client";

import { useEffect, useState } from "react";
import { MapPinned } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPicker, DEFAULT_CENTER } from "@/components/map-picker";
import { useLanguage } from "@/lib/i18n/client";

export interface PlotData {
  name: string;
  lat: number;
  lng: number;
  sizeAcres: string;
  cropHistory: string;
}

export function PlotStep({
  initial,
  onSubmit,
  isLoading,
}: {
  initial: PlotData;
  onSubmit: (data: PlotData) => void;
  isLoading: boolean;
}) {
  const { t } = useLanguage();
  const [data, setData] = useState<PlotData>(initial);
  const [isLocating, setIsLocating] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof PlotData, string>>>({});

  useEffect(() => {
    if (typeof navigator === "undefined" || !navigator.geolocation) return;

    let active = true;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (!active) return;
        setData((prev) => ({
          ...prev,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        }));
      },
      () => {
        // ignore errors on initial load
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );

    return () => {
      active = false;
    };
  }, []);

  function validate(): boolean {
    const next: typeof errors = {};
    if (!data.name.trim()) next.name = "Plot name is required";
    if (!data.lat || !data.lng) next.name = "Location is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onSubmit(data);
  }

  function handleUseCurrentLocation() {
    if (typeof navigator === "undefined" || !navigator.geolocation) return;
    setIsLocating(true);

    const applyPosition = (pos: GeolocationPosition) => {
      setData((prev) => ({
        ...prev,
        lat: +pos.coords.latitude.toFixed(6),
        lng: +pos.coords.longitude.toFixed(6),
      }));
      setIsLocating(false);
    };

    // Attempt 1: High Accuracy GPS (6s timeout)
    navigator.geolocation.getCurrentPosition(
      applyPosition,
      (err) => {
        // Attempt 2: Standard Accuracy fallback with cached location (8s timeout)
        navigator.geolocation.getCurrentPosition(
          applyPosition,
          (fallbackErr) => {
            console.info("Using standard farm plot coordinates (GPS unavailable)");
            // Graceful fallback to default plot location
            setData((prev) => ({
              ...prev,
              lat: prev.lat || 28.9845,
              lng: prev.lng || 77.7064,
            }));
            setIsLocating(false);
          },
          { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
        );
      },
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 60000 }
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col gap-6">
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#F59E0B]">
          <MapPinned size={40} strokeWidth={2} />
        </div>
        <h1 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">
          {t.onboarding.mapTitle}
        </h1>
        <p className="mt-2 text-base text-[#6B7280]">{t.onboarding.mapSubtitle}</p>
      </div>

      <Input
        label={t.onboarding.plotNameLabel}
        placeholder={t.onboarding.plotNamePlaceholder}
        value={data.name}
        onChange={(e) => setData({ ...data, name: e.target.value })}
        error={errors.name}
      />

      <Input
        label={t.onboarding.sizeLabel}
        type="number"
        inputMode="decimal"
        placeholder={t.onboarding.sizePlaceholder}
        value={data.sizeAcres}
        onChange={(e) => setData({ ...data, sizeAcres: e.target.value })}
      />

      <Input
        label={t.onboarding.cropHistoryLabel}
        placeholder={t.onboarding.cropHistoryPlaceholder}
        value={data.cropHistory}
        onChange={(e) => setData({ ...data, cropHistory: e.target.value })}
      />

      <div className="h-[360px] sm:h-[420px] w-full">
        <MapPicker
          value={{ lat: data.lat, lng: data.lng }}
          onChange={(loc) => setData({ ...data, ...loc })}
          onUseCurrentLocation={handleUseCurrentLocation}
          isLocating={isLocating}
          className="h-full w-full"
        />
      </div>

      <Button
        type="submit"
        size="large"
        fullWidth
        isLoading={isLoading}
        className="shrink-0"
      >
        {t.nav.save}
      </Button>
    </form>
  );
}
