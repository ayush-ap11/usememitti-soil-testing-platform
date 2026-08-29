"use client";

import { RecommendationItem } from "@/lib/mock/report-data";
import { CheckCircle, Clock, Droplets, Sparkles, Sprout, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface RecommendationCardProps {
  rec: RecommendationItem;
  index: number;
}

export function RecommendationCard({ rec, index }: RecommendationCardProps) {
  const categoryConfig = {
    FERTILIZER: {
      tag: "Mineral Fertilizer",
      icon: Zap,
      badgeClass: "bg-[#DCFCE7] text-[#16A34A] border-[#BBF7D0]",
      accentBorder: "border-l-4 border-l-[#22C55E]",
    },
    ORGANIC: {
      tag: "Organic / Bio-Fertilizer",
      icon: Sprout,
      badgeClass: "bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]",
      accentBorder: "border-l-4 border-l-[#F59E0B]",
    },
    AMENDMENT: {
      tag: "Soil Conditioner",
      icon: Droplets,
      badgeClass: "bg-[#EDE9FE] text-[#7C3AED] border-[#DDD6FE]",
      accentBorder: "border-l-4 border-l-[#8B5CF6]",
    },
  }[rec.category];

  const CategoryIcon = categoryConfig.icon;

  return (
    <div
      className={cn(
        "rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm transition-all hover:shadow-md",
        categoryConfig.accentBorder
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1F2937] text-xs font-bold text-white">
            {index + 1}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 text-xs font-semibold",
              categoryConfig.badgeClass
            )}
          >
            <CategoryIcon size={13} strokeWidth={2.5} />
            {categoryConfig.tag}
          </span>
        </div>

        {rec.priority === "HIGH" && (
          <span className="rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-[11px] font-bold text-[#DC2626]">
            Priority Correction
          </span>
        )}
      </div>

      <h3 className="mt-3 text-base font-bold text-[#1F2937]">{rec.title}</h3>
      <p className="text-xs font-medium text-[#6B7280]">
        Targeted for: <span className="font-semibold text-[#1F2937]">{rec.targetNutrient}</span>
      </p>

      {/* Grid of Dosage & Timing */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-[#FAF9F6] p-3 border border-[#F3F1ED]">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1F2937]">
            <Droplets size={14} className="text-[#22C55E]" strokeWidth={2.5} />
            <span>Prescribed Dosage</span>
          </div>
          <p className="mt-1 text-sm font-extrabold text-[#16A34A]">{rec.dosage}</p>
        </div>

        <div className="rounded-xl bg-[#FAF9F6] p-3 border border-[#F3F1ED]">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1F2937]">
            <Clock size={14} className="text-[#F59E0B]" strokeWidth={2.5} />
            <span>Application Timing</span>
          </div>
          <p className="mt-1 text-xs font-semibold text-[#4B5563]">{rec.timing}</p>
        </div>
      </div>

      {/* Benefits / Agronomic impact */}
      <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-[#F0FDF4] p-3 text-xs text-[#166534] border border-[#DCFCE7]/60">
        <Sparkles size={16} className="shrink-0 text-[#22C55E] mt-0.5" strokeWidth={2.5} />
        <div>
          <span className="font-bold">Expected Benefit: </span>
          <span>{rec.benefits}</span>
        </div>
      </div>
    </div>
  );
}
