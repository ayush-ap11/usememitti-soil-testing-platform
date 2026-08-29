"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  getProductById,
  MOCK_PRODUCTS,
  Product,
} from "@/lib/mock/marketplace-data";
import { SourceBadge } from "@/components/marketplace/source-badge";
import { AffiliateRedirectModal } from "@/components/marketplace/affiliate-redirect-modal";
import { addToCart, getCartTotals, subscribeCart } from "@/lib/mock/cart-store";
import { FarmerHeader } from "@/components/farmer-header";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Droplets,
  ExternalLink,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Sprout,
  Star,
  Store,
  Truck,
  Zap,
} from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isAffiliateModalOpen, setIsAffiliateModalOpen] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [cartCount, setCartCount] = useState<number>(0);

  useEffect(() => {
    setCartCount(getCartTotals().itemCount);
    const unsubscribe = subscribeCart(() => {
      setCartCount(getCartTotals().itemCount);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (productId) {
      const p = getProductById(productId);
      if (p) {
        setProduct(p);
      } else {
        // fallback to first product
        setProduct(MOCK_PRODUCTS[0]);
      }
    }
  }, [productId]);

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4">
        <div className="text-center">
          <p className="text-lg font-bold text-[#1F2937]">Loading Product...</p>
        </div>
      </div>
    );
  }

  const isAffiliate = product.source.type === "AFFILIATE";
  const partnerName = product.source.partnerName || product.source.sellerName;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push("/cart");
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24">
      <FarmerHeader />

      <main className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
        {/* Breadcrumb & Navigation */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/marketplace"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B7280] transition-colors hover:text-[#1F2937]"
          >
            <ArrowLeft size={16} strokeWidth={2.5} />
            <span>Back to Marketplace</span>
          </Link>

          <Link href="/cart">
            <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-[#1F2937] border border-[#E5E4E0] shadow-xs">
              <ShoppingCart size={15} />
              <span>Cart ({cartCount})</span>
            </div>
          </Link>
        </div>

        {/* --- MAIN PRODUCT GRID --- */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Left Column: Big Product Image & Badges */}
          <div>
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-[#E5E4E0] bg-white shadow-md">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
              />

              <div className="absolute top-4 left-4">
                <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-black text-[#1F2937] shadow-sm">
                  {product.categoryLabel}
                </span>
              </div>
            </div>

            {/* Seller Trust Box below image */}
            <div className="mt-4 rounded-2xl border border-[#E5E4E0] bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-medium text-[#9CA3AF]">Seller & Sourcing</p>
                  <p className="text-sm font-bold text-[#1F2937] mt-0.5">
                    {product.source.sellerName}
                  </p>
                </div>
                <SourceBadge source={product.source} size="medium" />
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-[#F3F1ED] pt-3 text-xs text-[#6B7280]">
                <Truck size={15} className="text-[#22C55E]" />
                <span>Estimated Delivery: <strong className="text-[#1F2937]">{product.source.deliveryEstimate}</strong></span>
              </div>
            </div>
          </div>

          {/* Right Column: Details, Pricing, & Actions */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Repeated Source Badge (prominently at top of details) */}
              <div className="mb-3">
                <SourceBadge source={product.source} size="medium" />
              </div>

              <h1 className="text-2xl font-black text-[#1F2937] sm:text-3xl">
                {product.name}
              </h1>

              {/* Rating & Reviews */}
              <div className="mt-2.5 flex items-center gap-3">
                <div className="flex items-center gap-1 rounded-md bg-[#FEF3C7] px-2 py-0.5 text-xs font-extrabold text-[#D97706]">
                  <Star size={13} className="fill-[#D97706] text-[#D97706]" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-xs text-[#6B7280]">
                  ({product.reviewCount} farmer reviews)
                </span>
                <span className="text-xs font-bold text-[#22C55E]">
                  • In Stock
                </span>
              </div>

              {/* Price Box */}
              <div className="mt-5 rounded-2xl bg-white p-4 border border-[#E5E4E0] shadow-xs">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-[#1F2937]">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-base text-[#9CA3AF] line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                  <span className="text-sm font-bold text-[#6B7280]">
                    / {product.unit}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#16A34A] font-semibold">
                  Inclusive of all taxes & local subsidy validation
                </p>
              </div>

              {/* Target Agronomic Match */}
              <div className="mt-4 rounded-xl bg-[#F0FDF4] p-3 border border-[#DCFCE7] text-xs text-[#166534]">
                <div className="flex items-center gap-1.5 font-bold">
                  <Sparkles size={14} className="text-[#22C55E]" />
                  <span>Soil Prescription Match:</span>
                </div>
                <p className="mt-0.5 text-[#15803D]">
                  {product.targetDeficiency}
                </p>
              </div>

              {/* Short & Full Description */}
              <div className="mt-5 space-y-2">
                <h3 className="text-sm font-bold text-[#1F2937]">About this Input</h3>
                <p className="text-xs leading-relaxed text-[#4B5563]">
                  {product.fullDescription}
                </p>
              </div>

              {/* Key Benefits Bullet points */}
              <div className="mt-5">
                <h3 className="text-sm font-bold text-[#1F2937] mb-2">Key Agronomic Benefits</h3>
                <div className="space-y-1.5">
                  {product.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#4B5563]">
                      <CheckCircle2 size={14} className="text-[#22C55E] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dosage Guideline */}
              <div className="mt-5 rounded-xl bg-[#FAF9F6] p-3.5 border border-[#E5E4E0]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1F2937]">
                  <Droplets size={14} className="text-[#22C55E]" />
                  <span>Application & Dosage Guide</span>
                </div>
                <p className="mt-1 text-xs text-[#6B7280]">
                  {product.applicationDosage}
                </p>
              </div>
            </div>

            {/* --- ACTION BAR AT BOTTOM --- */}
            <div className="mt-8 border-t border-[#E5E4E0] pt-6">
              {isAffiliate ? (
                /* Affiliate Action Button */
                <div>
                  <Button
                    size="large"
                    fullWidth
                    onClick={() => setIsAffiliateModalOpen(true)}
                    className="bg-[#D97706] text-white hover:bg-[#B45309] shadow-lg shadow-[#D97706]/20 font-bold"
                  >
                    <ExternalLink size={18} className="mr-2" />
                    View on {partnerName}
                  </Button>
                  <p className="mt-2 text-center text-[11px] text-[#6B7280]">
                    Opens partner portal in a secure external window.
                  </p>
                </div>
              ) : (
                /* Useme & Third-Party Actions with Quantity Selector */
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-[#1F2937]">Quantity:</span>
                    <div className="flex items-center rounded-xl border border-[#E5E4E0] bg-white p-1">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF9F6] text-[#1F2937] hover:bg-[#E5E4E0]"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center text-sm font-extrabold text-[#1F2937]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF9F6] text-[#1F2937] hover:bg-[#E5E4E0]"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="text-xs text-[#6B7280]">
                      Total: <strong className="text-[#1F2937]">₹{product.price * quantity}</strong>
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      size="large"
                      variant="secondary"
                      fullWidth
                      onClick={handleAddToCart}
                      className={
                        addedAnimation
                          ? "bg-[#DCFCE7] text-[#16A34A] border-[#86EFAC]"
                          : "bg-white border-[#E5E4E0] hover:bg-[#F3F1ED]"
                      }
                    >
                      {addedAnimation ? (
                        <>
                          <Check size={18} className="mr-2 text-[#16A34A]" />
                          Added to Cart!
                        </>
                      ) : (
                        <>
                          <ShoppingCart size={18} className="mr-2" />
                          Add to Cart
                        </>
                      )}
                    </Button>

                    <Button
                      size="large"
                      fullWidth
                      onClick={handleBuyNow}
                      className="bg-[#22C55E] text-white hover:bg-[#16A34A] shadow-md shadow-[#22C55E]/20"
                    >
                      Buy Now
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Affiliate Redirect Modal */}
      {isAffiliate && (
        <AffiliateRedirectModal
          product={product}
          isOpen={isAffiliateModalOpen}
          onClose={() => setIsAffiliateModalOpen(false)}
        />
      )}
    </div>
  );
}
