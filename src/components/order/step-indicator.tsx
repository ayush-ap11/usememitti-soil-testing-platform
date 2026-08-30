"use client";

import { cn } from "@/lib/utils";

const STEPS = [
  "plot",
  "package",
  "service",
  "schedule",
  "steps",
  "photos",
  "payment",
  "confirm",
] as const;

export type OrderStep = (typeof STEPS)[number];

const STEP_LABELS: Record<OrderStep, string> = {
  plot: "Select Farmland Plot",
  package: "Choose Test Package",
  service: "Service Mode",
  schedule: "Date & Time Slot",
  steps: "Sampling Protocol",
  photos: "Field Overview Photo",
  payment: "Review & Payment",
  confirm: "Booking Confirmed",
};

export function StepIndicator({ current }: { current: OrderStep }) {
  const currentIndex = STEPS.indexOf(current);
  const progressPercent = Math.round(((currentIndex + 1) / STEPS.length) * 100);

  return (
    <div className="w-full">
      {/* Mobile View: Compact Progress Bar with Step Title (visible on < sm) */}
      <div className="block sm:hidden rounded-2xl border border-[#E5E4E0] bg-white p-3 shadow-xs">
        <div className="flex items-center justify-between text-xs mb-2">
          <div className="flex items-center gap-1.5 font-bold text-[#16A34A]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#DCFCE7] text-[10px] font-black">
              {currentIndex + 1}
            </span>
            <span className="text-[#1F2937] font-black truncate max-w-[200px]">
              {STEP_LABELS[current]}
            </span>
          </div>
          <span className="font-mono text-[11px] font-extrabold text-[#6B7280]">
            {currentIndex + 1}/{STEPS.length}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3F1ED]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#22C55E] to-[#16A34A] transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Desktop / Tablet View: Full Step Sequence (visible on >= sm) */}
      <div className="hidden sm:flex items-center justify-between overflow-x-auto py-2">
        {STEPS.map((step, idx) => {
          const isActive = idx <= currentIndex;
          const isCurrent = step === current;
          return (
            <div key={step} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-200 sm:h-9 sm:w-9 sm:text-sm",
                    isCurrent
                      ? "bg-[#22C55E] text-white shadow-md shadow-[#22C55E]/30 ring-4 ring-[#DCFCE7]"
                      : isActive
                        ? "bg-[#DCFCE7] text-[#16A34A]"
                        : "bg-[#F3F1ED] text-[#9CA3AF]"
                  )}
                >
                  {idx + 1}
                </div>
              </div>
              {idx < STEPS.length - 1 ? (
                <div
                  className={cn(
                    "mx-1.5 h-1 flex-1 rounded-full transition-all duration-200",
                    idx < currentIndex ? "bg-[#22C55E]" : "bg-[#E5E4E0]"
                  )}
                />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
