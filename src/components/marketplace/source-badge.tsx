"use client";

import { ProductSource } from "@/lib/mock/marketplace-data";
import { Building2, CheckCircle2, ExternalLink, ShieldCheck, Sparkles, Store } from "lucide-react";
import { cn } from "@/lib/utils";

interface SourceBadgeProps {
  source: ProductSource;
  size?: "small" | "medium" | "large";
  showVerified?: boolean;
}

export function SourceBadge({
  source,
  size = "small",
  showVerified = true,
}: SourceBadgeProps) {
  if (source.type === "USEME_OWN") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 font-bold rounded-lg border transition-all",
          "bg-[#DCFCE7] text-[#15803D] border-[#86EFAC] shadow-xs",
          size === "small" && "px-2 py-0.5 text-[11px]",
          size === "medium" && "px-2.5 py-1 text-xs",
          size === "large" && "px-3.5 py-1.5 text-sm"
        )}
      >
        <ShieldCheck
          size={size === "large" ? 17 : size === "medium" ? 14 : 12}
          strokeWidth={2.5}
          className="text-[#16A34A] shrink-0"
        />
        <span>Sold by Gramology</span>
        {showVerified && (
          <span className="ml-0.5 rounded-full bg-[#16A34A] px-1 py-0.2 text-[8px] font-black tracking-wider text-white uppercase">
            DIRECT
          </span>
        )}
      </span>
    );
  }

  if (source.type === "THIRD_PARTY") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 font-bold rounded-lg border transition-all",
          "bg-[#E0F2FE] text-[#0369A1] border-[#7DD3FC] shadow-xs",
          size === "small" && "px-2 py-0.5 text-[11px]",
          size === "medium" && "px-2.5 py-1 text-xs",
          size === "large" && "px-3.5 py-1.5 text-sm"
        )}
      >
        <Store
          size={size === "large" ? 17 : size === "medium" ? 14 : 12}
          strokeWidth={2.5}
          className="text-[#0284C7] shrink-0"
        />
        <span>{source.badgeLabel}</span>
      </span>
    );
  }

  // Affiliate Partner
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-bold rounded-lg border transition-all",
        "bg-[#FEF3C7] text-[#B45309] border-[#FCD34D] shadow-xs",
        size === "small" && "px-2 py-0.5 text-[11px]",
        size === "medium" && "px-2.5 py-1 text-xs",
        size === "large" && "px-3.5 py-1.5 text-sm"
      )}
    >
      <ExternalLink
        size={size === "large" ? 16 : size === "medium" ? 13 : 11}
        strokeWidth={2.5}
        className="text-[#D97706] shrink-0"
      />
      <span>{source.badgeLabel}</span>
    </span>
  );
}
