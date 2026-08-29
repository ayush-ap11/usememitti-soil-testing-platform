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

export function StepIndicator({ current }: { current: OrderStep }) {
  const currentIndex = STEPS.indexOf(current);

  return (
    <div className="flex items-center justify-between overflow-x-auto py-2">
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
                    ? "bg-[#22C55E] text-white shadow-md shadow-[#22C55E]/30"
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
                  "mx-1 h-1 flex-1 rounded-full transition-all duration-200 sm:mx-2",
                  idx < currentIndex ? "bg-[#22C55E]" : "bg-[#E5E4E0]"
                )}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
