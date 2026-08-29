"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  CartItem,
  clearCart,
  getCartItems,
  getCartTotals,
  removeFromCart,
  subscribeCart,
  updateCartQuantity,
} from "@/lib/mock/cart-store";
import { SourceBadge } from "@/components/marketplace/source-badge";
import { FarmerHeader } from "@/components/farmer-header";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/client";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Trash2,
  Truck,
} from "lucide-react";

export default function CartPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window !== "undefined") {
      return [...getCartItems()];
    }
    return [];
  });
  const [totals, setTotals] = useState(() => {
    if (typeof window !== "undefined") {
      return getCartTotals();
    }
    return { itemCount: 0, subtotal: 0, deliveryFee: 0, discount: 0, total: 0 };
  });

  const refreshCart = () => {
    setItems([...getCartItems()]);
    setTotals(getCartTotals());
  };

  useEffect(() => {
    const unsubscribe = subscribeCart(() => {
      refreshCart();
    });
    return unsubscribe;
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24">
      <FarmerHeader />

      <main className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
        {/* Navigation & Header */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/marketplace"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B7280] transition-colors hover:text-[#1F2937]"
          >
            <ArrowLeft size={16} strokeWidth={2.5} />
            <span>{t.cart.continueShopping}</span>
          </Link>

          {items.length > 0 && (
            <button
              type="button"
              onClick={() => clearCart()}
              className="text-xs font-bold text-[#EF4444] hover:underline"
            >
              {t.cart.clearCart}
            </button>
          )}
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-black text-[#1F2937] sm:text-3xl">
            {t.cart.title}
          </h1>
          <p className="text-xs text-[#6B7280] mt-1">
            {t.cart.subtitle}
          </p>
        </div>

        {items.length === 0 ? (
          /* Empty Cart State */
          <div className="rounded-3xl border border-[#E5E4E0] bg-white p-12 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#16A34A]">
              <ShoppingBag size={30} strokeWidth={2.5} />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#1F2937]">
              {t.cart.emptyTitle}
            </h2>
            <p className="mt-1 text-xs text-[#6B7280] max-w-xs mx-auto">
              {t.cart.emptyDesc}
            </p>
            <Link href="/marketplace" className="mt-6 inline-block">
              <Button size="large" className="bg-[#22C55E] text-white">
                {t.cart.browseMarketplace}
              </Button>
            </Link>
          </div>
        ) : (
          /* Cart Line Items & Price Summary */
          <div className="grid gap-6 md:grid-cols-3">
            {/* Left: Items List */}
            <div className="space-y-4 md:col-span-2">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[#E5E4E0] bg-white p-4 shadow-sm transition-all sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-xl bg-[#FAF9F6] border border-[#E5E4E0]">
                      <Image
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="72px"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <SourceBadge source={item.product.source} size="small" />
                      <h3 className="text-sm font-bold text-[#1F2937] mt-1 line-clamp-1">
                        {item.product.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#16A34A] mt-0.5">
                        ₹{item.product.price}{" "}
                        <span className="text-[10px] text-[#6B7280]">
                          / {item.product.unit}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Quantity and Delete Controls */}
                  <div className="flex items-center justify-between border-t border-[#F3F1ED] pt-3 sm:border-t-0 sm:pt-0 sm:justify-end gap-3">
                    <div className="flex items-center rounded-xl border border-[#E5E4E0] bg-white p-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.product.id, item.quantity - 1)
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FAF9F6] text-[#1F2937] hover:bg-[#E5E4E0]"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-8 text-center text-xs font-extrabold text-[#1F2937]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.product.id, item.quantity + 1)
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FAF9F6] text-[#1F2937] hover:bg-[#E5E4E0]"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <span className="text-sm font-black text-[#1F2937]">
                      ₹{item.product.price * item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-1 text-[#9CA3AF] transition-colors hover:text-[#EF4444]"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Free delivery progress */}
              <div className="rounded-2xl bg-[#DCFCE7]/60 p-4 border border-[#86EFAC]/60">
                <div className="flex items-center gap-2 text-xs font-bold text-[#15803D]">
                  <Truck size={16} />
                  <span>{t.marketplace.freeDeliveryNotice}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#166534] flex items-center gap-1">
                  {totals.subtotal >= 500 ? (
                    <>
                      <Sparkles size={12} className="inline shrink-0 text-[#16A34A]" />
                      <span>Congratulations! You have unlocked Free Doorstep Delivery.</span>
                    </>
                  ) : (
                    `Add ₹${500 - totals.subtotal} more to qualify for Free Delivery.`
                  )}
                </p>
              </div>
            </div>

            {/* Right: Order Breakdown Summary */}
            <div>
              <div className="sticky top-24 rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md shadow-[#000000]/5 sm:p-6">
                <h2 className="text-base font-black text-[#1F2937]">
                  {t.cart.orderSummary}
                </h2>

                <div className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between text-[#6B7280]">
                    <span>{t.cart.subtotal} ({totals.itemCount})</span>
                    <span className="font-semibold text-[#1F2937]">
                      ₹{totals.subtotal}
                    </span>
                  </div>

                  <div className="flex justify-between text-[#6B7280]">
                    <span>{t.cart.delivery}</span>
                    <span className="font-semibold text-[#1F2937]">
                      {totals.deliveryFee === 0 ? (
                        <strong className="text-[#16A34A]">{t.cart.freeDelivery}</strong>
                      ) : (
                        `₹${totals.deliveryFee}`
                      )}
                    </span>
                  </div>

                  {totals.discount > 0 && (
                    <div className="flex justify-between text-[#16A34A]">
                      <span>Farmer Soil Test Reward</span>
                      <span className="font-bold">-₹{totals.discount}</span>
                    </div>
                  )}

                  <div className="border-t border-[#F3F1ED] pt-3 flex justify-between text-sm font-extrabold text-[#1F2937]">
                    <span>{t.cart.totalAmount}</span>
                    <span className="text-lg text-[#16A34A]">
                      ₹{totals.total}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <Link href="/checkout">
                    <Button
                      size="large"
                      fullWidth
                      className="bg-[#22C55E] text-white shadow-md shadow-[#22C55E]/20"
                    >
                      <span>{t.cart.proceedCheckout}</span>
                      <ArrowRight size={18} className="ml-2" />
                    </Button>
                  </Link>
                </div>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#6B7280]">
                  <ShieldCheck size={14} className="text-[#22C55E]" />
                  <span>Secure Checkout & Verified Inputs</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
