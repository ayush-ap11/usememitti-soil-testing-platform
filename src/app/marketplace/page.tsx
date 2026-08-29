"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CATEGORY_TABS,
  MOCK_PRODUCTS,
  Product,
  ProductCategory,
} from "@/lib/mock/marketplace-data";
import { ProductCard } from "@/components/marketplace/product-card";
import { FarmerHeader } from "@/components/farmer-header";
import { useLanguage } from "@/lib/i18n/client";
import {
  CheckCircle2,
  Filter,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MarketplacePage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState<"ALL" | "USEME_OWN" | "THIRD_PARTY" | "AFFILIATE">("ALL");

  const categoryTabLabels: Record<string, string> = {
    ALL: t.marketplace.allCategory,
    FERTILIZERS: t.marketplace.fertilizers,
    SOIL_AMENDMENTS: t.marketplace.amendments,
    SEEDS: t.marketplace.seeds,
    EQUIPMENT: t.marketplace.equipment,
  };

  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "ALL" || product.category === selectedCategory;

    const matchesSource =
      sourceFilter === "ALL" || product.source.type === sourceFilter;

    const matchesSearch =
      searchQuery.trim() === "" ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.source.sellerName.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSource && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24">
      <FarmerHeader />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Marketplace Hero Banner */}
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#16A34A] to-[#15803D] p-6 text-white shadow-xl shadow-[#16A34A]/20 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-xs font-bold text-[#DCFCE7] uppercase tracking-wider">
                <Store size={15} />
                <span>{t.app.name} {t.nav.marketplace}</span>
              </div>
              <h1 className="mt-1.5 text-2xl font-black sm:text-4xl">
                {t.marketplace.title}
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-[#DCFCE7] sm:text-sm">
                {t.marketplace.subtitle}
              </p>
            </div>

            {/* Sourcing Trust Strip */}
            <div className="flex flex-wrap gap-2 rounded-2xl bg-white/10 p-3.5 backdrop-blur-xs border border-white/15 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#DCFCE7]">
                <ShieldCheck size={16} />
                <span>100% Certified Sourcing</span>
              </div>
              <span className="text-white/40">•</span>
              <div className="flex items-center gap-1.5 font-bold text-[#DCFCE7]">
                <Truck size={16} />
                <span>{t.marketplace.freeDeliveryNotice}</span>
              </div>
            </div>
          </div>
        </div>

        {/* --- SEARCH & CATEGORY FILTER BAR --- */}
        <div className="mb-6 space-y-4">
          {/* Search Bar */}
          <div className="relative w-full">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.marketplace.searchPlaceholder}
              className="h-12 w-full rounded-2xl border border-[#E5E4E0] bg-white pl-11 pr-4 text-sm font-semibold text-[#1F2937] placeholder-[#9CA3AF] shadow-xs outline-none focus:border-[#22C55E]"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORY_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              const label = categoryTabLabels[tab.id] || tab.label;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id as ProductCategory)}
                  className={`shrink-0 rounded-2xl px-4 py-2.5 text-xs font-bold transition-all ${
                    active
                      ? "bg-[#22C55E] text-white shadow-sm"
                      : "bg-white text-[#4B5563] border border-[#E5E4E0] hover:bg-[#FAF9F6]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {filteredProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </main>
    </div>
  );
}
