"use client";

import { Clock, Home, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/client";
import { SERVICE_OPTIONS, type ServiceOption, formatPrice } from "@/lib/order-config";
import { cn } from "@/lib/utils";

export function SelectServiceStep({
  selected,
  packagePrice,
  onSelect,
  onNext,
}: {
  selected?: ServiceOption;
  packagePrice: number;
  onSelect: (option: ServiceOption) => void;
  onNext: () => void;
}) {
  const { t } = useLanguage();

  const titleMap: Record<ServiceOption, string> = {
    ON_SITE: t.order.onSite,
    PICKUP: t.order.pickup,
  };

  const descMap: Record<ServiceOption, string> = {
    ON_SITE: t.order.onSiteDesc,
    PICKUP: t.order.pickupDesc,
  };

  const turnaroundMap: Record<ServiceOption, string> = {
    ON_SITE: t.order.onSiteTurnaround,
    PICKUP: t.order.pickupTurnaround,
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-[#1F2937] sm:text-2xl">
          {t.order.selectService}
        </h2>
        <p className="mt-1 text-base text-[#6B7280]">
          Choose how the test will be done
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {SERVICE_OPTIONS.map((option) => {
          const isSelected = selected === option.key;
          const Icon = option.key === "ON_SITE" ? Home : Truck;
          const total = packagePrice + option.fee;
          return (
            <button
              key={option.key}
              type="button"
              onClick={() => onSelect(option.key)}
              className={cn(
                "relative flex flex-col rounded-2xl border-2 bg-white p-6 text-left shadow-md shadow-[#000000]/5 transition-all duration-200",
                isSelected
                  ? "border-[#22C55E] ring-1 ring-[#22C55E]"
                  : "border-[#E5E4E0] hover:border-[#22C55E]/50 hover:-translate-y-0.5"
              )}
            >
              <div className="mb-4 flex items-start justify-between">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl",
                    isSelected ? "bg-[#22C55E] text-white" : "bg-[#FEF3C7] text-[#F59E0B]"
                  )}
                >
                  <Icon size={24} strokeWidth={2.5} />
                </div>
                <span className="text-2xl font-bold text-[#22C55E]">
                  {formatPrice(total)}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#1F2937]">
                {titleMap[option.key]}
              </h3>
              <p className="mt-1 text-sm text-[#6B7280]">{descMap[option.key]}</p>
              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#F59E0B]">
                <Clock size={18} strokeWidth={2.5} />
                {turnaroundMap[option.key]}
              </div>
              {option.fee > 0 ? (
                <p className="mt-2 text-xs font-medium text-[#6B7280]">
                  +{formatPrice(option.fee)} service fee
                </p>
              ) : (
                <p className="mt-2 text-xs font-medium text-[#22C55E]">
                  No extra service fee
                </p>
              )}
            </button>
          );
        })}
      </div>

      <Button size="large" fullWidth disabled={!selected} onClick={onNext}>
        {t.order.next}
      </Button>
    </div>
  );
}
