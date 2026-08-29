"use client";

import { Calendar, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MapPicker } from "@/components/map-picker";
import { useLanguage } from "@/lib/i18n/client";
import type { TimeSlot } from "@/lib/order-config";
import type { Plot } from "@/db/schema";
import { cn } from "@/lib/utils";

function generateDates(count = 14): Date[] {
  const dates: Date[] = [];
  const today = new Date();
  for (let i = 1; i <= count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d);
  }
  return dates;
}

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function toDateTimeLocal(d: Date): string {
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

export function ScheduleStep({
  plot,
  selectedDate,
  selectedSlot,
  onChange,
  onNext,
}: {
  plot: Plot;
  selectedDate?: string;
  selectedSlot?: TimeSlot;
  onChange: (date: string, slot: TimeSlot) => void;
  onNext: () => void;
}) {
  const { t } = useLanguage();
  const dates = generateDates();

  const slots: { key: TimeSlot; label: string }[] = [
    { key: "MORNING", label: t.order.morning },
    { key: "AFTERNOON", label: t.order.afternoon },
    { key: "EVENING", label: t.order.evening },
  ];

  const canContinue = selectedDate && selectedSlot;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-[#1F2937] sm:text-2xl">
          {t.order.schedule}
        </h2>
        <p className="mt-1 text-base text-[#6B7280]">
          Pick a convenient date and time slot
        </p>
      </div>

      <div>
        <label className="mb-3 flex items-center gap-2 text-base font-semibold text-[#1F2937]">
          <Calendar size={20} strokeWidth={2.5} className="text-[#22C55E]" />
          {t.order.selectDate}
        </label>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {dates.map((d) => {
            const value = toDateTimeLocal(d).split("T")[0];
            const selected = selectedDate === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => onChange(value, selectedSlot ?? "MORNING")}
                className={cn(
                  "flex min-w-[80px] flex-col items-center rounded-2xl border-2 p-3 transition-all duration-200",
                  selected
                    ? "border-[#22C55E] bg-[#DCFCE7] text-[#166534]"
                    : "border-[#E5E4E0] bg-white text-[#1F2937] hover:border-[#22C55E]/50"
                )}
              >
                <span className="text-xs font-semibold uppercase">
                  {d.toLocaleDateString("en-IN", { weekday: "short" })}
                </span>
                <span className="text-lg font-bold">{d.getDate()}</span>
                <span className="text-xs">{d.toLocaleDateString("en-IN", { month: "short" })}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="mb-3 flex items-center gap-2 text-base font-semibold text-[#1F2937]">
          <Clock size={20} strokeWidth={2.5} className="text-[#F59E0B]" />
          {t.order.selectSlot}
        </label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {slots.map((slot) => {
            const selected = selectedSlot === slot.key;
            return (
              <button
                key={slot.key}
                type="button"
                onClick={() => onChange(selectedDate ?? dates[0].toISOString().split("T")[0], slot.key)}
                className={cn(
                  "rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-all duration-200",
                  selected
                    ? "border-[#22C55E] bg-[#DCFCE7] text-[#166534]"
                    : "border-[#E5E4E0] bg-white text-[#1F2937] hover:border-[#22C55E]/50"
                )}
              >
                {slot.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="mb-3 flex items-center gap-2 text-base font-semibold text-[#1F2937]">
          <MapPin size={20} strokeWidth={2.5} className="text-[#EF4444]" />
          {t.order.confirmLocation}
        </label>
        <div className="h-[220px] overflow-hidden rounded-2xl border-2 border-[#E5E4E0]">
          <MapPicker
            value={{ lat: Number(plot.lat), lng: Number(plot.lng) }}
            onChange={() => {}}
            className="h-[220px]"
          />
        </div>
        <p className="mt-2 text-sm text-[#6B7280]">
          {plot.name} · {Number(plot.lat).toFixed(5)}, {Number(plot.lng).toFixed(5)}
        </p>
      </div>

      <Button size="large" fullWidth disabled={!canContinue} onClick={onNext}>
        {t.order.next}
      </Button>
    </div>
  );
}
