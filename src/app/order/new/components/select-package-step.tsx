"use client";

import { Beaker, ClipboardCheck, Leaf, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/client";
import { PACKAGES, type PackageType, formatPrice } from "@/lib/order-config";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
  Beaker,
  ClipboardCheck,
  Leaf,
  Sprout,
};

export function SelectPackageStep({
  selected,
  onSelect,
  onNext,
}: {
  selected?: PackageType;
  onSelect: (pkg: PackageType) => void;
  onNext: () => void;
}) {
  const { t } = useLanguage();

  const titleMap: Record<PackageType, string> = {
    BASIC: t.order.packageBasic,
    COMPREHENSIVE: t.order.packageComprehensive,
    PH_MICRO: t.order.packagePhMicro,
    CUSTOM: t.order.packageCustom,
  };

  const descMap: Record<PackageType, string> = {
    BASIC: t.order.packageBasicDesc,
    COMPREHENSIVE: t.order.packageComprehensiveDesc,
    PH_MICRO: t.order.packagePhMicroDesc,
    CUSTOM: t.order.packageCustomDesc,
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-[#1F2937] sm:text-2xl">
          {t.order.selectPackage}
        </h2>
        <p className="mt-1 text-base text-[#6B7280]">
          Pick the tests you need
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {PACKAGES.map((pkg) => {
          const Icon = ICONS[pkg.iconName];
          const isSelected = selected === pkg.key;
          return (
            <button
              key={pkg.key}
              type="button"
              onClick={() => onSelect(pkg.key)}
              className={cn(
                "flex flex-col rounded-2xl border-2 bg-white p-6 text-left shadow-md shadow-[#000000]/5 transition-all duration-200",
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
                  {formatPrice(pkg.price)}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#1F2937]">
                {titleMap[pkg.key]}
              </h3>
              <p className="mt-1 text-sm text-[#6B7280]">{descMap[pkg.key]}</p>
              <ul className="mt-4 space-y-2 text-sm text-[#4B5563]">
                {pkg.parameters.map((param) => (
                  <li key={param} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                    {param}
                  </li>
                ))}
              </ul>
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
