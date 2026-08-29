"use client";

import { useState, useRef } from "react";
import { Camera, MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

interface PendingPhoto {
  id: string;
  dataUrl: string;
  lat: number | null;
  lng: number | null;
  confirmed: boolean;
}

export function PhotosStep({
  photos,
  onAdd,
  onRemove,
  onSkip,
  onNext,
}: {
  photos: PendingPhoto[];
  onAdd: (photo: PendingPhoto) => void;
  onRemove: (id: string) => void;
  onSkip: () => void;
  onNext: () => void;
}) {
  const { t } = useLanguage();
  const [capturing, setCapturing] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function startCapture() {
    setLocation(null);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        () => setLocation(null),
        { enableHighAccuracy: true, timeout: 10000 }
      );
    }
    fileInputRef.current?.click();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const id = Math.random().toString(36).slice(2);
      setCapturing(id);
      onAdd({
        id,
        dataUrl: reader.result as string,
        lat: location?.lat ?? null,
        lng: location?.lng ?? null,
        confirmed: false,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function confirmPhoto(id: string) {
    const updated = photos.map((p) => (p.id === id ? { ...p, confirmed: true } : p));
    // Notify parent of confirmation by re-adding with confirmed=true
    const photo = updated.find((p) => p.id === id);
    if (photo) {
      onRemove(id);
      onAdd(photo);
    }
    setCapturing(null);
  }

  const unconfirmed = photos.filter((p) => !p.confirmed)[0];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-[#1F2937] sm:text-2xl">
          {t.order.photos}
        </h2>
        <p className="mt-1 text-base text-[#6B7280]">{t.order.optionalPhotos}</p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
      />

      {unconfirmed ? (
        <div className="rounded-2xl border-2 border-[#F59E0B] bg-[#FEF3C7]/30 p-5">
          <h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-[#1F2937]">
            <MapPin size={22} className="text-[#F59E0B]" />
            {t.order.photoGeotagTitle}
          </h3>
          <p className="mb-4 text-sm text-[#6B7280]">{t.order.photoGeotagDesc}</p>
          <div className="mb-4 overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={unconfirmed.dataUrl}
              alt="Preview"
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="mb-4 rounded-xl bg-white p-3 text-sm">
            {unconfirmed.lat && unconfirmed.lng ? (
              <p className="font-mono font-semibold text-[#1F2937]">
                {unconfirmed.lat.toFixed(5)}, {unconfirmed.lng.toFixed(5)}
              </p>
            ) : (
              <p className="text-[#6B7280]">Location not available</p>
            )}
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              fullWidth
              onClick={() => {
                onRemove(unconfirmed.id);
                setCapturing(null);
              }}
            >
              {t.order.retake}
            </Button>
            <Button fullWidth onClick={() => confirmPhoto(unconfirmed.id)}>
              {t.order.acceptPhoto}
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={startCapture}
          className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#22C55E] bg-[#DCFCE7]/20 p-8 text-[#22C55E] transition-all hover:bg-[#DCFCE7]/40"
        >
          <Camera size={40} strokeWidth={2} />
          <span className="text-base font-bold">{t.order.capturePhoto}</span>
        </button>
      )}

      {photos.filter((p) => p.confirmed).length > 0 ? (
        <div className="grid grid-cols-3 gap-3">
          {photos
            .filter((p) => p.confirmed)
            .map((photo) => (
              <div key={photo.id} className="relative overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.dataUrl}
                  alt="Uploaded"
                  className="aspect-square w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onRemove(photo.id)}
                  className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#EF4444] text-white shadow-sm"
                >
                  <X size={14} strokeWidth={3} />
                </button>
              </div>
            ))}
        </div>
      ) : null}

      <div className="flex flex-col gap-3">
        <Button size="large" fullWidth onClick={onNext}>
          {photos.length > 0 ? t.order.next : t.order.next}
        </Button>
        <button
          type="button"
          onClick={onSkip}
          className="text-center text-sm font-semibold text-[#6B7280] hover:text-[#1F2937]"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
