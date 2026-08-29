"use client";

import { useState } from "react";
import Image from "next/image";
import { AdItem } from "@/lib/mock/ads-data";
import { AdDetailModal } from "./ad-detail-modal";
import { ArrowRight, Building2, ExternalLink, Info, Landmark, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SponsoredCardProps {
  ad: AdItem;
  placementName?: string;
}

export function SponsoredCard({ ad, placementName }: SponsoredCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const badgeConfig = {
    scheme: {
      bg: "bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]",
      icon: Landmark,
    },
    partner: {
      bg: "bg-[#E0F2FE] text-[#0369A1] border-[#7DD3FC]",
      icon: Building2,
    },
    sponsored: {
      bg: "bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]",
      icon: Sparkles,
    },
  }[ad.badgeType];

  const BadgeIcon = badgeConfig.icon;

  return (
    <>
      <div className="group relative overflow-hidden rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md shadow-[#000000]/5 transition-all duration-200 hover:border-[#22C55E]/40 hover:shadow-lg sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Image & Main Info */}
          <div className="flex items-start gap-4">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#F3F1ED] border border-[#E5E4E0]">
              <Image
                src={ad.imageUrl}
                alt={ad.headline}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="80px"
              />
            </div>

            <div className="min-w-0 flex-1">
              {/* Unobtrusive Honest Label */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider",
                    badgeConfig.bg
                  )}
                >
                  <BadgeIcon size={11} strokeWidth={2.5} />
                  <span>{ad.badgeLabel}</span>
                </span>

                <span className="text-[11px] font-medium text-[#9CA3AF]">
                  {ad.sponsorName}
                </span>
              </div>

              {/* Headline */}
              <h3 className="mt-1.5 text-base font-bold text-[#1F2937] sm:text-lg">
                {ad.headline}
              </h3>

              {/* One-line Description */}
              <p className="mt-1 line-clamp-2 text-xs text-[#6B7280]">
                {ad.description}
              </p>
            </div>
          </div>

          {/* Action CTA Button */}
          <div className="flex shrink-0 items-center justify-end border-t border-[#F3F1ED] pt-3 sm:border-t-0 sm:pt-0">
            <Button
              size="small"
              onClick={() => setIsModalOpen(true)}
              className="bg-[#FAF9F6] text-[#1F2937] border border-[#E5E4E0] hover:bg-[#22C55E] hover:text-white hover:border-[#22C55E] font-bold shadow-xs transition-all"
            >
              <span>{ad.ctaText}</span>
              <ArrowRight size={14} className="ml-1.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <AdDetailModal
        ad={ad}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
