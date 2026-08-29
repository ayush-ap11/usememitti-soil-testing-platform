"use client";

import { AdItem } from "@/lib/mock/ads-data";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileCheck,
  Globe,
  Info,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface AdDetailModalProps {
  ad: AdItem;
  isOpen: boolean;
  onClose: () => void;
}

export function AdDetailModal({ ad, isOpen, onClose }: AdDetailModalProps) {
  if (!isOpen) return null;

  const { details } = ad;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] max-w-lg w-full overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl transition-all sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F1ED] text-[#6B7280] transition-colors hover:bg-[#E5E4E0] hover:text-[#1F2937]"
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        {/* Header with Badge */}
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-bold text-[#6B7280] ring-1 ring-[#E5E4E0] uppercase tracking-wider">
            {ad.badgeLabel}
          </span>
          <span className="text-xs text-[#9CA3AF]">•</span>
          <span className="text-xs font-semibold text-[#16A34A]">{ad.tag}</span>
        </div>

        <h2 className="mt-3 text-lg font-black text-[#1F2937] sm:text-xl leading-snug">
          {details.fullTitle}
        </h2>

        <p className="mt-1 text-xs font-semibold text-[#6B7280]">
          Issued / Provided by: <strong className="text-[#1F2937]">{details.authorityOrPartner}</strong>
        </p>

        {/* Overview */}
        <div className="mt-4 rounded-2xl bg-[#FAF9F6] p-4 border border-[#E5E4E0] text-xs leading-relaxed text-[#4B5563]">
          {details.overview}
        </div>

        {/* Key Benefits */}
        <div className="mt-5">
          <h3 className="text-sm font-bold text-[#1F2937] mb-2.5">
            Key Scheme & Program Benefits
          </h3>
          <div className="space-y-2">
            {details.keyBenefits.map((b, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-[#374151]">
                <CheckCircle2 size={15} className="text-[#22C55E] shrink-0 mt-0.5" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Eligibility Criteria */}
        {details.eligibilityCriteria.length > 0 && (
          <div className="mt-5">
            <h3 className="text-sm font-bold text-[#1F2937] mb-2.5">
              Eligibility & Farmer Requirements
            </h3>
            <div className="space-y-1.5 rounded-2xl bg-[#F0FDF4] p-3.5 border border-[#DCFCE7] text-xs text-[#166534]">
              {details.eligibilityCriteria.map((c, idx) => (
                <div key={idx} className="flex items-start gap-1.5">
                  <span className="font-bold">•</span>
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Required Documents */}
        {details.requiredDocuments.length > 0 && (
          <div className="mt-5">
            <h3 className="text-sm font-bold text-[#1F2937] mb-2">
              Documents Needed
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {details.requiredDocuments.map((doc, idx) => (
                <span
                  key={idx}
                  className="rounded-lg bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-semibold text-[#4B5563] border border-[#E5E4E0]"
                >
                  {doc}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Helpline */}
        {details.helpline && (
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#FEF3C7]/60 p-3 border border-[#FCD34D]/60 text-xs text-[#B45309]">
            <Phone size={15} className="shrink-0 text-[#D97706]" />
            <span className="font-semibold">{details.helpline}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col gap-2">
          <Button
            size="large"
            fullWidth
            onClick={() => {
              window.open(details.portalUrl, "_blank");
              onClose();
            }}
            className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-bold shadow-md shadow-[#22C55E]/20"
          >
            <ExternalLink size={17} className="mr-2" />
            {details.portalButtonText}
          </Button>

          <button
            type="button"
            onClick={onClose}
            className="py-2 text-xs font-bold text-[#6B7280] hover:text-[#1F2937]"
          >
            Back to App
          </button>
        </div>
      </div>
    </div>
  );
}
