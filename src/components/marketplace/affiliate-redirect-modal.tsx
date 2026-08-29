"use client";

import { useEffect, useState } from "react";
import { Product } from "@/lib/mock/marketplace-data";
import { CheckCircle2, ExternalLink, Globe, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AffiliateRedirectModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function AffiliateRedirectModal({
  product,
  isOpen,
  onClose,
}: AffiliateRedirectModalProps) {
  const [progress, setProgress] = useState(0);
  const [isSimulatedRedirect, setIsSimulatedRedirect] = useState(false);

  const partnerName = product.source.partnerName || product.source.sellerName;

  useEffect(() => {
    if (isOpen) {
      setProgress(0);
      setIsSimulatedRedirect(false);

      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsSimulatedRedirect(true);
            return 100;
          }
          return prev + 25;
        });
      }, 300);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-md w-full overflow-hidden rounded-3xl bg-white p-6 shadow-2xl transition-all sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F1ED] text-[#6B7280] transition-colors hover:bg-[#E5E4E0] hover:text-[#1F2937]"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#D97706] ring-1 ring-[#FDE68A]">
            <Globe size={24} strokeWidth={2.5} />
          </div>
          <div>
            <div className="flex items-center gap-1 text-xs font-bold text-[#D97706] uppercase tracking-wider">
              <ExternalLink size={13} strokeWidth={2.5} />
              <span>Partner Affiliate Link</span>
            </div>
            <h3 className="text-lg font-black text-[#1F2937]">
              Opening {partnerName}...
            </h3>
          </div>
        </div>

        {/* Product Snapshot in Modal */}
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#FAF9F6] p-3.5 border border-[#E5E4E0]">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-14 w-14 rounded-xl object-cover"
          />
          <div className="min-w-0 flex-1">
            <h4 className="truncate text-xs font-bold text-[#1F2937]">
              {product.name}
            </h4>
            <p className="text-xs font-semibold text-[#16A34A]">
              ₹{product.price}{" "}
              <span className="text-[10px] text-[#6B7280]">/ {product.unit}</span>
            </p>
            <p className="text-[10px] font-medium text-[#9CA3AF]">
              Affiliate Partner: {partnerName}
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs text-[#6B7280] mb-1.5">
            <span>Connecting to verified partner store</span>
            <span className="font-bold text-[#1F2937]">{progress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3F1ED]">
            <div
              className="h-full rounded-full bg-[#F59E0B] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Trust disclaimer */}
        <div className="mt-4 rounded-xl bg-[#F0FDF4] p-3 border border-[#DCFCE7] text-xs text-[#166534]">
          <div className="flex items-start gap-2">
            <ShieldCheck size={16} className="text-[#16A34A] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">UsemeMitti Quality Guarantee</p>
              <p className="text-[11px] leading-relaxed text-[#15803D]">
                You are purchasing directly from our certified partner {partnerName}. Soil report discounts & partner coupons will be automatically applied.
              </p>
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="mt-6 flex flex-col gap-2">
          {isSimulatedRedirect ? (
            <Button
              size="large"
              fullWidth
              className="bg-[#22C55E] text-white hover:bg-[#16A34A]"
              onClick={() => {
                window.open(product.source.partnerUrl || "https://bighaat.com", "_blank");
                onClose();
              }}
            >
              <ExternalLink size={18} className="mr-2" />
              Continue to {partnerName}
            </Button>
          ) : (
            <Button size="large" fullWidth disabled className="opacity-70">
              Connecting...
            </Button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-bold text-[#6B7280] hover:text-[#1F2937] py-2"
          >
            Stay on UsemeMitti
          </button>
        </div>
      </div>
    </div>
  );
}
