"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TrackingStage } from "@/lib/mock/data";

export function StageTimeline({
  stages,
  currentStageId,
}: {
  stages: TrackingStage[];
  currentStageId: string;
}) {
  const currentIndex = stages.findIndex((s) => s.id === currentStageId);

  return (
    <div className="relative">
      <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-[#E5E4E0] sm:left-[23px]" />
      <div className="space-y-0">
        {stages.map((stage, idx) => {
          const isCompleted = idx < currentIndex;
          const isCurrent = stage.id === currentStageId;
          const isUpcoming = idx > currentIndex;

          return (
            <div key={stage.id} className="relative flex items-start gap-4 py-3 sm:gap-5">
              <div
                className={cn(
                  "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 sm:h-12 sm:w-12",
                  isCompleted
                    ? "border-[#22C55E] bg-[#22C55E] text-white"
                    : isCurrent
                      ? "border-[#22C55E] bg-[#DCFCE7] text-[#16A34A] ring-4 ring-[#22C55E]/20 animate-pulse"
                      : "border-[#E5E4E0] bg-white text-[#9CA3AF]"
                )}
              >
                {isCompleted ? (
                  <Check size={20} strokeWidth={3} />
                ) : (
                  <span className="text-sm font-bold sm:text-base">{idx + 1}</span>
                )}
              </div>
              <div className="min-w-0 flex-1 pt-2">
                <p
                  className={cn(
                    "text-base font-bold sm:text-lg",
                    isUpcoming ? "text-[#9CA3AF]" : "text-[#1F2937]"
                  )}
                >
                  {stage.label}
                </p>
                {isCurrent ? (
                  <p className="text-sm font-medium text-[#22C55E]">In progress</p>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
