"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/mock/marketplace-data";
import { SourceBadge } from "./source-badge";
import { AffiliateRedirectModal } from "./affiliate-redirect-modal";
import { addToCart } from "@/lib/mock/cart-store";
import { useLanguage } from "@/lib/i18n/client";
import { Check, ExternalLink, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { t } = useLanguage();
  const [isAffiliateModalOpen, setIsAffiliateModalOpen] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const isAffiliate = product.source.type === "AFFILIATE";
  const partnerName = product.source.partnerName || product.source.sellerName;

  const handleAction = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isAffiliate) {
      setIsAffiliateModalOpen(true);
    } else {
      addToCart(product, 1);
      setAddedAnimation(true);
      setTimeout(() => setAddedAnimation(false), 1500);
    }
  };

  return (
    <>
      <Link
        href={`/marketplace/${product.id}`}
        className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#E5E4E0] bg-white shadow-md shadow-[#000000]/5 transition-all duration-200 hover:border-[#22C55E]/40 hover:shadow-xl sm:p-0"
      >
        {/* Product Image & Badges */}
        <div className="relative aspect-4/3 w-full overflow-hidden bg-[#F3F1ED]">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 300px"
          />

          {/* Rating tag top-right */}
          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-xs">
            <Star size={11} className="fill-[#F59E0B] text-[#F59E0B]" />
            <span>{product.rating}</span>
            <span className="text-[10px] text-white/70">({product.reviewCount})</span>
          </div>

          {/* Category Chip top-left */}
          <div className="absolute top-3 left-3">
            <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-[#1F2937] shadow-xs backdrop-blur-xs">
              {product.categoryLabel}
            </span>
          </div>
        </div>

        {/* Content Container */}
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          {/* Prominent Trust Source Badge */}
          <div className="mb-2.5">
            <SourceBadge source={product.source} size="small" />
          </div>

          <h3 className="line-clamp-2 text-sm font-bold text-[#1F2937] sm:text-base">
            {product.name}
          </h3>

          <p className="mt-1 line-clamp-2 text-xs text-[#6B7280]">
            {product.shortDescription}
          </p>

          {/* Price & Unit */}
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-[#1F2937]">
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#9CA3AF] line-through">
                ₹{product.originalPrice}
              </span>
            )}
            <span className="text-xs font-semibold text-[#6B7280]">
              / {product.unit}
            </span>
          </div>

          {/* Action CTA */}
          <div className="mt-4 pt-3 border-t border-[#F3F1ED]">
            {isAffiliate ? (
              <Button
                size="small"
                variant="secondary"
                fullWidth
                onClick={handleAction}
                className="bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]"
              >
                <ExternalLink size={14} className="mr-1.5" />
                <span>{t.marketplace.viewPartner} ({partnerName})</span>
              </Button>
            ) : (
              <Button
                size="small"
                fullWidth
                onClick={handleAction}
                className="bg-[#22C55E] text-white"
              >
                {addedAnimation ? (
                  <>
                    <Check size={14} className="mr-1.5" />
                    <span>{t.marketplace.addedToCart}</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart size={14} className="mr-1.5" />
                    <span>{t.marketplace.addToCart}</span>
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </Link>

      {/* Affiliate Redirect Modal */}
      {isAffiliate && (
        <AffiliateRedirectModal
          product={product}
          isOpen={isAffiliateModalOpen}
          onClose={() => setIsAffiliateModalOpen(false)}
        />
      )}
    </>
  );
}
