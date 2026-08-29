"use client";

import Link from "next/link";
import { CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/client";
import type { Order } from "@/db/schema";

export function ConfirmStep({ order }: { order: Order }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center py-8 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#DCFCE7] text-[#22C55E]">
        <CheckCircle size={48} strokeWidth={2} />
      </div>
      <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">
        {t.order.confirmed}
      </h2>
      <p className="mt-2 text-base text-[#6B7280]">
        {t.order.bookingId}: #{order.id}
      </p>

      <div className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FEF3C7]/50 p-4 text-[#92400E]">
        <Loader2 size={20} className="animate-spin" />
        <span className="font-semibold">{t.order.findingAgent}</span>
      </div>

      <Link href="/dashboard" className="mt-8 w-full">
        <Button size="large" fullWidth>
          {t.order.viewDashboard}
        </Button>
      </Link>
    </div>
  );
}
