"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { FarmerHeader } from "@/components/farmer-header";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Package,
  ShoppingBag,
  Sparkles,
  Tractor,
  Truck,
} from "lucide-react";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || "ORD-AGRI-842910";
  const payment = searchParams.get("payment") || "UPI";

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-20">
      <FarmerHeader />

      <main className="mx-auto max-w-xl px-4 py-8 sm:py-12">
        <div className="rounded-3xl border border-[#E5E4E0] bg-white p-6 text-center shadow-lg shadow-[#000000]/5 sm:p-8">
          {/* Animated check badge */}
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A] ring-8 ring-[#DCFCE7]/40 shadow-inner">
            <CheckCircle2 size={44} strokeWidth={2.5} />
          </div>

          <span className="mt-6 inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-black text-[#16A34A] uppercase tracking-wider">
            <Sparkles size={13} />
            Order Placed Successfully
          </span>

          <h1 className="mt-3 text-2xl font-black text-[#1F2937] sm:text-3xl">
            Thank you for your order!
          </h1>

          <p className="mt-2 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
            Your agri-inputs order has been registered and dispatched to our regional fulfillment hub.
          </p>

          {/* Order Details Card */}
          <div className="mt-6 rounded-2xl bg-[#FAF9F6] p-4 text-left border border-[#E5E4E0] space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Order Reference:</span>
              <span className="font-mono font-bold text-[#1F2937]">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Payment Method:</span>
              <span className="font-bold text-[#16A34A]">
                {payment === "UPI" ? "Paid via UPI" : "Cash on Delivery (COD)"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Delivery Type:</span>
              <span className="font-bold text-[#1F2937]">Direct Doorstep to Plot</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Estimated Delivery:</span>
              <span className="font-bold text-[#1F2937]">Tomorrow by 05:00 PM</span>
            </div>
          </div>

          {/* Delivery Note */}
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F0FDF4] p-3 text-xs text-[#166534] border border-[#DCFCE7] text-left">
            <Truck size={18} className="text-[#22C55E] shrink-0" />
            <p>
              An SMS confirmation with delivery tracking and driver contact has been sent to your mobile.
            </p>
          </div>

          {/* Dual Action CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/marketplace" className="flex-1">
              <Button size="large" variant="secondary" fullWidth className="bg-white text-[#1F2937] border-[#E5E4E0] hover:bg-[#F3F1ED] font-bold">
                <ShoppingBag size={18} className="mr-2 text-[#16A34A]" />
                Browse More Inputs
              </Button>
            </Link>


            <Link href="/dashboard" className="flex-1">
              <Button size="large" fullWidth className="bg-[#22C55E] text-white hover:bg-[#16A34A] shadow-md shadow-[#22C55E]/20">
                <span>Go to Dashboard</span>
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
