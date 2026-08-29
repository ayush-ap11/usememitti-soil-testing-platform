"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CartItem,
  clearCart,
  getCartItems,
  getCartTotals,
} from "@/lib/mock/cart-store";
import { getUser } from "@/lib/mock/store";
import { FarmerHeader } from "@/components/farmer-header";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  Clock,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const [items] = useState<CartItem[]>(() => {
    if (typeof window !== "undefined") {
      return getCartItems();
    }
    return [];
  });
  const [totals] = useState(() => {
    if (typeof window !== "undefined") {
      return getCartTotals();
    }
    return { itemCount: 0, subtotal: 0, deliveryFee: 0, discount: 0, total: 0 };
  });
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "COD">("UPI");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const user = getUser();

  useEffect(() => {
    if (getCartItems().length === 0) {
      router.replace("/cart");
    }
  }, [router]);

  const handlePlaceOrder = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      clearCart();
      const randomOrderId = "ORD-AGRI-" + Math.floor(100000 + Math.random() * 900000);
      router.push(`/checkout/success?orderId=${randomOrderId}&payment=${paymentMethod}`);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24">
      <FarmerHeader />

      <main className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B7280] transition-colors hover:text-[#1F2937]"
          >
            <ArrowLeft size={16} strokeWidth={2.5} />
            <span>Back to Cart</span>
          </Link>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-black text-[#1F2937] sm:text-3xl">
            Checkout & Delivery
          </h1>
          <p className="text-xs text-[#6B7280] mt-1">
            Confirm your delivery location and payment preference
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Left: Address and Payment Method */}
          <div className="space-y-6 md:col-span-2">
            {/* 1. Delivery Address Card */}
            <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1F2937]">
                  <MapPin size={18} className="text-[#22C55E]" strokeWidth={2.5} />
                  <span>Delivery Address</span>
                </div>
                <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-bold text-[#16A34A]">
                  Default Farmer Plot
                </span>
              </div>

              <div className="rounded-2xl bg-[#FAF9F6] p-4 border border-[#E5E4E0]">
                <p className="text-sm font-bold text-[#1F2937]">{user?.name || "Ram Singh"}</p>
                <p className="text-xs text-[#6B7280] mt-1">
                  Village: {user?.village || "Bhadoli"}, Dist: {user?.district || "Meerut"} ({user?.state || "Uttar Pradesh"})
                </p>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Mobile Contact: <strong className="text-[#1F2937]">{user?.phone || "+91 98765 43210"}</strong>
                </p>
              </div>

              <div className="mt-3.5 flex items-center gap-2 text-xs text-[#16A34A]">
                <Truck size={15} />
                <span>Express Doorstep Delivery in 1-2 Business Days</span>
              </div>
            </div>

            {/* 2. Payment Method Selector (Reusing Phase 2 pattern) */}
            <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1F2937] mb-4">
                <CreditCard size={18} className="text-[#22C55E]" strokeWidth={2.5} />
                <span>Select Payment Option</span>
              </div>

              <div className="space-y-3">
                {/* UPI Option */}
                <label
                  onClick={() => setPaymentMethod("UPI")}
                  className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-all ${
                    paymentMethod === "UPI"
                      ? "border-[#22C55E] bg-[#F0FDF4] shadow-xs"
                      : "border-[#E5E4E0] bg-white hover:bg-[#FAF9F6]"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "UPI"}
                    onChange={() => setPaymentMethod("UPI")}
                    className="mt-1 accent-[#22C55E]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-[#1F2937]">Pay with UPI</p>
                      <span className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-extrabold text-[#16A34A]">
                        FASTEST
                      </span>
                    </div>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      Google Pay, PhonePe, Paytm, BHIM, or Net Banking
                    </p>
                  </div>
                </label>

                {/* Cash on Delivery Option */}
                <label
                  onClick={() => setPaymentMethod("COD")}
                  className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-all ${
                    paymentMethod === "COD"
                      ? "border-[#22C55E] bg-[#F0FDF4] shadow-xs"
                      : "border-[#E5E4E0] bg-white hover:bg-[#FAF9F6]"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "COD"}
                    onChange={() => setPaymentMethod("COD")}
                    className="mt-1 accent-[#22C55E]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-[#1F2937]">
                        Cash on Delivery (COD)
                      </p>
                      <span className="rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-extrabold text-[#D97706]">
                        PAY AT DOORSTEP
                      </span>
                    </div>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      Pay cash when products are delivered to your field/home
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right: Items and Final Place Order CTA */}
          <div>
            <div className="sticky top-24 rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md sm:p-6">
              <h2 className="text-base font-black text-[#1F2937] mb-3">
                Order Review ({items.length} items)
              </h2>

              <div className="divide-y divide-[#F3F1ED] max-h-48 overflow-y-auto mb-4 pr-1">
                {items.map((item) => (
                  <div key={item.product.id} className="py-2 flex items-center justify-between text-xs">
                    <div className="min-w-0 flex-1 pr-2">
                      <p className="truncate font-bold text-[#1F2937]">{item.product.name}</p>
                      <p className="text-[11px] text-[#6B7280]">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-semibold text-[#1F2937]">₹{item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#F3F1ED] pt-3 space-y-2 text-xs">
                <div className="flex justify-between text-[#6B7280]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1F2937]">₹{totals.subtotal}</span>
                </div>
                <div className="flex justify-between text-[#6B7280]">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-[#16A34A]">{totals.deliveryFee === 0 ? "FREE" : `₹${totals.deliveryFee}`}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-[#16A34A]">
                    <span>Discount</span>
                    <span className="font-bold">-₹{totals.discount}</span>
                  </div>
                )}
                <div className="border-t border-[#F3F1ED] pt-3 flex justify-between text-sm font-black text-[#1F2937]">
                  <span>Total Payable</span>
                  <span className="text-xl text-[#16A34A]">₹{totals.total}</span>
                </div>
              </div>

              <div className="mt-6">
                <Button
                  size="large"
                  fullWidth
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className="bg-[#22C55E] text-white hover:bg-[#16A34A] shadow-md shadow-[#22C55E]/20 font-bold"
                >
                  {isSubmitting ? (
                    "Processing Order..."
                  ) : paymentMethod === "UPI" ? (
                    "Pay & Confirm Order"
                  ) : (
                    "Confirm Cash Order"
                  )}
                </Button>
              </div>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#6B7280]">
                <ShieldCheck size={14} className="text-[#22C55E]" />
                <span>100% Certified Agritech Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
