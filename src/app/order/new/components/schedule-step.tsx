"use client";

import { Calendar, CheckCircle2, Clock, MapPin, Sparkles, Zap } from "lucide-react";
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

function toDateTimeLocal(d: Date): string {
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

interface SlotOption {
  key: TimeSlot;
  title: string;
  timeRange: string;
  icon: typeof Clock;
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

  const slots: SlotOption[] = [
    {
      key: "MORNING",
      title: t.order?.morning || "Morning (8-11 AM)",
      timeRange: "08:00 AM – 11:00 AM",
      icon: Clock,
    },
    {
      key: "AFTERNOON",
      title: t.order?.afternoon || "Afternoon (12-3 PM)",
      timeRange: "12:00 PM – 03:00 PM",
      icon: Sparkles,
    },
    {
      key: "EVENING",
      title: t.order?.evening || "Evening (4-6 PM)",
      timeRange: "04:00 PM – 06:00 PM",
      icon: Zap,
    },
  ];

  const currentDateValue = selectedDate || toDateTimeLocal(dates[0]).split("T")[0];
  const canContinue = !!selectedDate && !!selectedSlot;

  return (
    <div className="space-y-6 w-full min-w-0 max-w-full overflow-hidden">
      {/* Step Header */}
      <div>
        <h2 className="text-xl font-black text-[#1F2937] sm:text-2xl">
          {t.order?.schedule || "Schedule Visit & Sampling"}
        </h2>
        <p className="mt-1 text-xs text-[#6B7280] sm:text-sm">
          Select a convenient date, preferred time slot, and verify your farmland GPS location.
        </p>
      </div>

      {/* 1. Date Selection Strip */}
      <div className="rounded-3xl border border-[#E5E4E0] bg-white p-4 sm:p-5 shadow-xs w-full min-w-0 max-w-full overflow-hidden">
        <label className="mb-3 flex items-center justify-between text-sm font-black text-[#1F2937]">
          <div className="flex items-center gap-2">
            <Calendar size={18} strokeWidth={2.5} className="text-[#16A34A]" />
            <span>{t.order?.selectDate || "Select Sampling Date"}</span>
          </div>
          <span className="text-[11px] font-bold text-[#6B7280]">14 Days Available</span>
        </label>

        <div className="flex gap-2.5 overflow-x-auto pb-2 pt-1 w-full max-w-full scrollbar-none no-scrollbar snap-x touch-pan-x">
          {dates.map((d) => {
            const value = toDateTimeLocal(d).split("T")[0];
            const selected = (selectedDate || dates[0].toISOString().split("T")[0]) === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => onChange(value, selectedSlot ?? "MORNING")}
                className={cn(
                  "flex min-w-[72px] sm:min-w-[80px] flex-col items-center rounded-2xl border-2 p-2.5 sm:p-3 transition-all duration-200 snap-start shrink-0 cursor-pointer",
                  selected
                    ? "border-[#22C55E] bg-[#DCFCE7] text-[#166534] shadow-sm shadow-[#22C55E]/20 scale-[1.02]"
                    : "border-[#E5E4E0] bg-[#FAF9F6] text-[#4B5563] hover:border-[#22C55E]/40 hover:bg-white"
                )}
              >
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider">
                  {d.toLocaleDateString("en-IN", { weekday: "short" })}
                </span>
                <span className="text-base sm:text-lg font-black my-0.5 text-[#1F2937]">
                  {d.getDate()}
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-[#6B7280]">
                  {d.toLocaleDateString("en-IN", { month: "short" })}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Time Slot Selection */}
      <div className="rounded-3xl border border-[#E5E4E0] bg-white p-4 sm:p-5 shadow-xs w-full min-w-0 max-w-full">
        <label className="mb-3 flex items-center justify-between text-sm font-black text-[#1F2937]">
          <div className="flex items-center gap-2">
            <Clock size={18} strokeWidth={2.5} className="text-[#F59E0B]" />
            <span>{t.order?.selectSlot || "Select Time Slot"}</span>
          </div>
          <span className="text-[11px] font-bold text-[#16A34A]">Agent Guaranteed</span>
        </label>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {slots.map((slot) => {
            const selected = selectedSlot === slot.key;
            const Icon = slot.icon;
            return (
              <button
                key={slot.key}
                type="button"
                onClick={() => onChange(currentDateValue, slot.key)}
                className={cn(
                  "flex items-center sm:flex-col sm:items-start justify-between rounded-2xl border-2 p-3 sm:p-4 text-left transition-all duration-200 cursor-pointer",
                  selected
                    ? "border-[#22C55E] bg-[#DCFCE7] text-[#166534] shadow-sm shadow-[#22C55E]/20"
                    : "border-[#E5E4E0] bg-[#FAF9F6] text-[#1F2937] hover:border-[#22C55E]/40 hover:bg-white"
                )}
              >
                <div className="flex items-center gap-3 sm:gap-2">
                  <div
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                      selected
                        ? "bg-[#22C55E] text-white"
                        : "bg-white text-[#F59E0B] border border-[#E5E4E0]"
                    )}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-black text-[#1F2937]">
                      {slot.title}
                    </p>
                    <p className="text-[11px] font-bold text-[#6B7280] mt-0.5">
                      {slot.timeRange}
                    </p>
                  </div>
                </div>

                <div className="sm:hidden">
                  <div
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all",
                      selected
                        ? "border-[#16A34A] bg-[#16A34A] text-white"
                        : "border-[#D1D5DB] bg-white"
                    )}
                  >
                    {selected && <CheckCircle2 size={14} strokeWidth={3} />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Confirm Plot Location Map */}
      <div className="rounded-3xl border border-[#E5E4E0] bg-white p-4 sm:p-5 shadow-xs space-y-3">
        <label className="flex items-center justify-between text-sm font-black text-[#1F2937]">
          <div className="flex items-center gap-2">
            <MapPin size={18} strokeWidth={2.5} className="text-[#EF4444]" />
            <span>{t.order?.confirmLocation || "Confirm Farmland Location"}</span>
          </div>
          <span className="text-[11px] font-mono font-bold text-[#16A34A]">
            {plot.name}
          </span>
        </label>

        <div className="h-[340px] sm:h-[420px] md:h-[460px] overflow-hidden rounded-2xl border-2 border-[#E5E4E0] shadow-inner">
          <MapPicker
            value={{ lat: Number(plot.lat) || 28.9845, lng: Number(plot.lng) || 77.7064 }}
            onChange={() => {}}
            className="h-full min-h-[340px] sm:min-h-[420px] md:min-h-[460px]"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-[#6B7280] pt-1">
          <p className="font-semibold text-[#1F2937]">
            Plot: <span className="text-[#16A34A] font-bold">{plot.name}</span> ({plot.sizeAcres || "2.5"} Acres)
          </p>
          <p className="font-mono text-[11px]">
            {Number(plot.lat || 28.9845).toFixed(5)}° N, {Number(plot.lng || 77.7064).toFixed(5)}° E
          </p>
        </div>
      </div>

      {/* Continue CTA */}
      <Button
        size="large"
        fullWidth
        disabled={!canContinue}
        onClick={onNext}
        className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-black text-base shadow-lg shadow-[#22C55E]/25 transition-all hover:scale-[1.01]"
      >
        {t.order?.next || "Continue to Sampling Protocol"}
      </Button>
    </div>
  );
}
