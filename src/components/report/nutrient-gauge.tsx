"use client";

import { NutrientItem } from "@/lib/mock/report-data";
import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface NutrientGaugeProps {
  nutrient: NutrientItem;
}

export function NutrientGauge({ nutrient }: NutrientGaugeProps) {
  const isLow = nutrient.status === "LOW";
  const isOptimal = nutrient.status === "OPTIMAL";
  const isHigh = nutrient.status === "HIGH";

  const statusConfig = {
    LOW: {
      badgeBg: "bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]",
      barColor: "bg-[#F59E0B]",
      dotColor: "bg-[#D97706]",
      label: "Low Deficiency",
      icon: AlertTriangle,
    },
    OPTIMAL: {
      badgeBg: "bg-[#DCFCE7] text-[#16A34A] border-[#BBF7D0]",
      barColor: "bg-[#22C55E]",
      dotColor: "bg-[#16A34A]",
      label: "Optimal Level",
      icon: CheckCircle2,
    },
    HIGH: {
      badgeBg: "bg-[#EDE9FE] text-[#7C3AED] border-[#DDD6FE]",
      barColor: "bg-[#8B5CF6]",
      dotColor: "bg-[#7C3AED]",
      label: "High / Excessive",
      icon: Info,
    },
  }[nutrient.status];

  const StatusIcon = statusConfig.icon;

  return (
    <div className="group rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FAF9F6] text-xs font-black text-[#1F2937] ring-1 ring-[#E5E4E0]">
              {nutrient.symbol}
            </span>
            <h3 className="text-base font-bold text-[#1F2937]">{nutrient.name}</h3>
          </div>
          <span className="mt-1 inline-block text-xs font-semibold text-[#6B7280]">
            {nutrient.impactTag}
          </span>
        </div>

        <div className="text-right">
          <div className="flex items-baseline justify-end gap-1">
            <span className="text-xl font-extrabold text-[#1F2937]">
              {nutrient.value}
            </span>
            <span className="text-xs font-bold text-[#6B7280]">{nutrient.unit}</span>
          </div>
          <span
            className={cn(
              "mt-1 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold",
              statusConfig.badgeBg
            )}
          >
            <StatusIcon size={12} strokeWidth={2.5} />
            {statusConfig.label}
          </span>
        </div>
      </div>

      {/* 3-Zone Visual Gauge Bar */}
      <div className="mt-4">
        <div className="relative mb-1 flex items-center justify-between text-[11px] font-bold text-[#9CA3AF]">
          <span className={cn(isLow && "font-black text-[#D97706]")}>Low</span>
          <span className={cn(isOptimal && "font-black text-[#16A34A]")}>Optimal</span>
          <span className={cn(isHigh && "font-black text-[#7C3AED]")}>High</span>
        </div>

        {/* Triple segmented track */}
        <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#F3F1ED] p-0.5">
          <div className="grid h-full w-full grid-cols-3 gap-0.5">
            <div className="rounded-l-full bg-[#FEF3C7] opacity-70" />
            <div className="bg-[#DCFCE7] opacity-70" />
            <div className="rounded-r-full bg-[#EDE9FE] opacity-70" />
          </div>

          {/* Active indicator bar */}
          <div
            className={cn(
              "absolute top-0 bottom-0 left-0 rounded-full transition-all duration-700 ease-out",
              statusConfig.barColor
            )}
            style={{ width: `${Math.min(Math.max(nutrient.gaugePercent, 8), 100)}%` }}
          />

          {/* Pointer pin */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-white bg-[#1F2937] shadow-sm transition-all duration-700"
            style={{
              left: `${Math.min(Math.max(nutrient.gaugePercent, 6), 94)}%`,
              width: "12px",
              height: "12px",
            }}
          />
        </div>

        <div className="mt-1 flex items-center justify-between text-[11px] text-[#6B7280]">
          <span>Ideal Range:</span>
          <span className="font-semibold text-[#1F2937]">
            {nutrient.minNormal} - {nutrient.maxNormal} {nutrient.unit}
          </span>
        </div>
      </div>

      {/* Plain Language Interpretation */}
      <div
        className={cn(
          "mt-3.5 rounded-xl p-3 text-xs leading-relaxed font-medium transition-colors",
          isLow
            ? "bg-[#FFFBEB] text-[#92400E] border border-[#FEF3C7]"
            : isOptimal
              ? "bg-[#F0FDF4] text-[#166534] border border-[#DCFCE7]"
              : "bg-[#F5F3FF] text-[#5B21B6] border border-[#EDE9FE]"
        )}
      >
        <p className="flex items-start gap-1.5">
          <span className="font-bold shrink-0">Farmer Advice:</span>
          <span>{nutrient.interpretation}</span>
        </p>
      </div>
    </div>
  );
}
