"use client";

import { useMemo } from "react";
import Link from "next/link";
import { NutrientItem } from "@/lib/mock/report-data";
import {
  getContextualProductsForDeficiencies,
  Product,
} from "@/lib/mock/marketplace-data";
import { ProductCard } from "@/components/marketplace/product-card";
import { ArrowRight, ShoppingBag, Sparkles, Sprout } from "lucide-react";

interface ContextualProductsProps {
  nutrients: NutrientItem[];
  plotName: string;
}

export function ContextualProducts({
  nutrients,
  plotName,
}: ContextualProductsProps) {
  // Find all low or non-optimal nutrient keys
  const deficiencies = useMemo(() => {
    const deficientKeys = nutrients
      .filter((n) => n.status === "LOW" || n.status === "HIGH")
      .map((n) => n.key.toLowerCase());

    if (deficientKeys.length === 0) {
      return ["nitrogen", "phosphorus", "organic_carbon"];
    }
    return deficientKeys;
  }, [nutrients]);

  const recommendedProducts = useMemo(() => {
    return getContextualProductsForDeficiencies(deficiencies);
  }, [deficiencies]);

  return (
    <div className="rounded-3xl border border-[#E5E4E0] bg-gradient-to-br from-white via-white to-[#FAF9F6] p-6 shadow-md shadow-[#000000]/5 sm:p-7">
      {/* Section Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#16A34A] uppercase tracking-wider">
            <Sparkles size={15} />
            <span>Prescription Matches for {plotName}</span>
          </div>
          <h2 className="mt-1 text-xl font-black text-[#1F2937] sm:text-2xl">
            Recommended Products for Your Soil
          </h2>
          <p className="mt-1 text-xs text-[#6B7280]">
            Input products matched to correct deficiencies detected in this test, available via Gramology and certified partners
          </p>
        </div>

        <Link
          href="/marketplace"
          className="inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#16A34A] hover:text-[#15803D] sm:self-auto"
        >
          <span>Explore All Inputs</span>
          <ArrowRight size={14} strokeWidth={2.5} />
        </Link>
      </div>

      {/* Product Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-3">
        {recommendedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Trust note */}
      <div className="mt-6 flex items-center justify-between rounded-2xl bg-[#F0FDF4] p-4 border border-[#DCFCE7] text-xs text-[#166534]">
        <div className="flex items-center gap-2">
          <Sprout size={16} className="text-[#16A34A] shrink-0" />
          <span>
            Soil test clients receive priority delivery and direct agronomist application support on all marketplace purchases.
          </span>
        </div>
      </div>
    </div>
  );
}
