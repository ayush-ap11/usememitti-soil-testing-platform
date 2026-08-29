"use client";

import { useState } from "react";
import Image from "next/image";
import { VisitPhotoItem } from "@/lib/mock/report-data";
import { Camera, MapPin, X } from "lucide-react";

interface PhotoStripProps {
  photos: VisitPhotoItem[];
}

export function PhotoStrip({ photos }: PhotoStripProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<VisitPhotoItem | null>(null);

  if (!photos || photos.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#D1D5DB] p-6 text-center text-sm text-[#9CA3AF]">
        No field visit photos recorded for this test.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {photos.map((photo) => (
          <div
            key={photo.id}
            onClick={() => setSelectedPhoto(photo)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[#E5E4E0] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative aspect-4/3 w-full overflow-hidden bg-[#F3F1ED]">
              <Image
                src={photo.url}
                alt={photo.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 300px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

              {/* Geotag badge */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                <p className="text-xs font-bold leading-tight">{photo.title}</p>
                <div className="mt-1 flex items-center gap-1 text-[10px] text-white/90">
                  <MapPin size={11} className="text-[#22C55E]" strokeWidth={2.5} />
                  <span>
                    {photo.lat.toFixed(4)}, {photo.lng.toFixed(4)}
                  </span>
                </div>
              </div>

              <div className="absolute top-2.5 right-2.5 rounded-full bg-black/50 p-1.5 text-white backdrop-blur-sm">
                <Camera size={13} strokeWidth={2.5} />
              </div>
            </div>
            <div className="p-2.5 text-center text-[11px] font-semibold text-[#6B7280]">
              {photo.capturedAt}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-lg w-full overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full bg-black">
              <Image
                src={selectedPhoto.url}
                alt={selectedPhoto.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 500px"
              />
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5">
              <h4 className="text-base font-bold text-[#1F2937]">{selectedPhoto.title}</h4>
              <div className="mt-2 flex flex-col gap-1 text-xs text-[#6B7280]">
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#22C55E]" />
                  <span className="font-semibold text-[#1F2937]">GPS Geotag:</span>
                  <span>{selectedPhoto.lat}, {selectedPhoto.lng}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#1F2937]">Timestamp:</span> {selectedPhoto.capturedAt}
                </div>
                <div>
                  <span className="font-semibold text-[#1F2937]">Stage:</span> {selectedPhoto.stepId.replace("_", " ")}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
