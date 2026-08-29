"use client";

import { Banknote, CheckCircle, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/client";
import {
  ADD_ONS,
  SERVICE_OPTIONS,
  PACKAGES,
  type PaymentMethod,
  type ServiceOption,
  type PackageType,
  formatPrice,
} from "@/lib/order-config";
import { cn } from "@/lib/utils";

export function PaymentStep({
  packageType,
  serviceOption,
  addOns,
  selectedMethod,
  onSelectMethod,
  onPay,
  isLoading,
}: {
  packageType: PackageType;
  serviceOption: ServiceOption;
  addOns: string[];
  selectedMethod?: PaymentMethod;
  onSelectMethod: (method: PaymentMethod) => void;
  onPay: () => void;
  isLoading: boolean;
}) {
  const { t } = useLanguage();

  const packagePrice = PACKAGES.find((p) => p.key === packageType)?.price ?? 0;
  const serviceFee = SERVICE_OPTIONS.find((s) => s.key === serviceOption)?.fee ?? 0;
  const addOnTotal = addOns.reduce(
    (sum, id) => sum + (ADD_ONS.find((a) => a.id === id)?.price ?? 0),
    0
  );
  const total = packagePrice + serviceFee + addOnTotal;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-[#1F2937] sm:text-2xl">
          {t.order.payment}
        </h2>
        <p className="mt-1 text-base text-[#6B7280]">Review and pay</p>
      </div>

      <div className="rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between py-2">
          <span className="text-[#6B7280]">{t.order.packagePrice}</span>
          <span className="font-semibold text-[#1F2937]">{formatPrice(packagePrice)}</span>
        </div>
        <div className="flex items-center justify-between py-2">
          <span className="text-[#6B7280]">{t.order.serviceFee}</span>
          <span className="font-semibold text-[#1F2937]">{formatPrice(serviceFee)}</span>
        </div>
        {addOns.length > 0 ? (
          <div className="flex items-center justify-between py-2">
            <span className="text-[#6B7280]">{t.order.addOns}</span>
            <span className="font-semibold text-[#1F2937]">{formatPrice(addOnTotal)}</span>
          </div>
        ) : null}
        <div className="mt-3 flex items-center justify-between border-t border-[#E5E4E0] pt-3">
          <span className="text-lg font-bold text-[#1F2937]">{t.order.total}</span>
          <span className="text-2xl font-bold text-[#22C55E]">{formatPrice(total)}</span>
        </div>
      </div>

      <div className="space-y-3">
        <button
          type="button"
          onClick={() => onSelectMethod("UPI")}
          className={cn(
            "flex w-full items-center gap-4 rounded-2xl border-2 bg-white p-5 text-left shadow-sm transition-all duration-200",
            selectedMethod === "UPI"
              ? "border-[#22C55E] ring-1 ring-[#22C55E]"
              : "border-[#E5E4E0] hover:border-[#22C55E]/50"
          )}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#22C55E]">
            <Smartphone size={24} strokeWidth={2.5} />
          </div>
          <div className="flex-1">
            <p className="font-bold text-[#1F2937]">{t.order.payNow}</p>
            <p className="text-sm text-[#6B7280]">Google Pay, PhonePe, Paytm</p>
          </div>
          {selectedMethod === "UPI" ? (
            <CheckCircle size={24} className="text-[#22C55E]" />
          ) : null}
        </button>

        <button
          type="button"
          onClick={() => onSelectMethod("CASH_ON_SERVICE")}
          className={cn(
            "flex w-full items-center gap-4 rounded-2xl border-2 bg-white p-5 text-left shadow-sm transition-all duration-200",
            selectedMethod === "CASH_ON_SERVICE"
              ? "border-[#22C55E] ring-1 ring-[#22C55E]"
              : "border-[#E5E4E0] hover:border-[#22C55E]/50"
          )}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#F59E0B]">
            <Banknote size={24} strokeWidth={2.5} />
          </div>
          <div className="flex-1">
            <p className="font-bold text-[#1F2937]">{t.order.payLater}</p>
            <p className="text-sm text-[#6B7280]">Pay when agent visits</p>
          </div>
          {selectedMethod === "CASH_ON_SERVICE" ? (
            <CheckCircle size={24} className="text-[#22C55E]" />
          ) : null}
        </button>
      </div>

      <Button
        size="large"
        fullWidth
        disabled={!selectedMethod || isLoading}
        isLoading={isLoading}
        onClick={onPay}
      >
        {selectedMethod === "CASH_ON_SERVICE" ? t.order.next : t.order.payNow}
      </Button>
    </div>
  );
}
