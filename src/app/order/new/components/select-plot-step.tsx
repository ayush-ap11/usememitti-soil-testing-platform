"use client";

import { MapPin, Tractor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import { useLanguage } from "@/lib/i18n/client";
import type { Plot } from "@/db/schema";
import { cn } from "@/lib/utils";

export function SelectPlotStep({
  plots,
  selectedId,
  onSelect,
  onNext,
}: {
  plots: Plot[];
  selectedId?: number;
  onSelect: (plotId: number) => void;
  onNext: () => void;
}) {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-[#1F2937] sm:text-2xl">
          {t.order.selectPlot}
        </h2>
        <p className="mt-1 text-base text-[#6B7280]">
          Choose the plot for this soil test
        </p>
      </div>

      {plots.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title={t.dashboard.noPlots}
          description="Add a plot first to book a test."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {plots.map((plot) => {
            const selected = selectedId === plot.id;
            return (
              <button
                key={plot.id}
                type="button"
                onClick={() => onSelect(plot.id)}
                className={cn(
                  "flex items-start gap-4 rounded-2xl border-2 bg-white p-5 text-left shadow-md shadow-[#000000]/5 transition-all duration-200",
                  selected
                    ? "border-[#22C55E] ring-1 ring-[#22C55E]"
                    : "border-[#E5E4E0] hover:border-[#22C55E]/50 hover:-translate-y-0.5"
                )}
              >
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
                    selected ? "bg-[#22C55E] text-white" : "bg-[#FEF3C7] text-[#F59E0B]"
                  )}
                >
                  <Tractor size={24} strokeWidth={2.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-bold text-[#1F2937]">
                    {plot.name}
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    {plot.sizeAcres ? `${plot.sizeAcres} ${t.dashboard.acres}` : ""}
                  </p>
                  <p className="mt-1 truncate text-xs text-[#9CA3AF]">
                    {Number(plot.lat).toFixed(5)}, {Number(plot.lng).toFixed(5)}
                  </p>
                </div>
                {selected ? (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                ) : null}
              </button>
            );
          })}
        </div>
      )}

      <Button
        size="large"
        fullWidth
        disabled={!selectedId || plots.length === 0}
        onClick={onNext}
      >
        {t.order.next}
      </Button>
    </div>
  );
}
