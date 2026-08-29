"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  Calendar,
  ChevronRight,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Layers,
  MapPin,
  Plus,
  Radio,
  ShoppingBag,
  Sparkles,
  Sprout,
  Tractor,
} from "lucide-react";
import { FarmerHeader } from "@/components/farmer-header";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import { SponsoredCard } from "@/components/ads/sponsored-card";
import { getStoredSession } from "@/lib/auth";
import { useLanguage } from "@/lib/i18n/client";
import { getHomeFeedAd } from "@/lib/mock/ads-data";
import {
  getOrders,
  getPlots,
  getReports,
  getUser,
  SoilReport,
} from "@/lib/mock/store";
import { Order, Plot } from "@/db/schema";
import { generateSoilReportPdf } from "@/lib/pdf/generate-report-pdf";

export default function DashboardPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [user] = useState(() => getUser());
  const [plots] = useState<Plot[]>(() => getPlots());
  const [orders] = useState<Order[]>(() => getOrders());
  const [reports] = useState<SoilReport[]>(() => getReports());
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const homeFeedAd = getHomeFeedAd();

  useEffect(() => {
    if (!getStoredSession()) {
      router.replace("/auth/login");
    }
  }, [router]);

  const firstName = user?.name?.split(" ")[0] ?? "";
  const activeOrders = orders.filter((o) => o.status !== "REPORT_GENERATED");

  const handleDownloadPdf = async (report: SoilReport) => {
    setDownloadingId(report.id);
    try {
      await generateSoilReportPdf(report);
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setDownloadingId(null), 1500);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24">
      <FarmerHeader />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Welcome Banner with Farmer Avatar */}
        <section className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#16A34A] via-[#15803D] to-[#14532D] p-6 text-white shadow-xl shadow-[#16A34A]/20 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4 max-w-xl">
              <div className="relative hidden h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-white/40 shadow-md sm:block">
                <Image
                  src="/images/indian_farmer_portrait.jpg"
                  alt="Farmer Profile"
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div>
                <p className="text-xs font-bold text-[#DCFCE7] uppercase tracking-wider">
                  {t.dashboard.greeting}
                </p>
                <h1 className="mt-0.5 text-2xl font-black sm:text-3xl">
                  {t.dashboard.welcome}
                  {firstName ? `, ${firstName}` : ""}
                </h1>
                <p className="mt-1 text-xs leading-relaxed text-[#DCFCE7] sm:text-sm">
                  {t.dashboard.subhead}
                </p>
              </div>
            </div>

            {/* Quick Action CTAs */}
            <div className="flex flex-col gap-3 sm:flex-row shrink-0">
              <Link href="/order/new">
                <Button
                  size="large"
                  className="bg-white text-[#16A34A] hover:bg-[#F0FDF4] font-black shadow-lg shadow-black/10 transition-all hover:scale-[1.02]"
                >
                  <Sprout className="mr-2" size={20} strokeWidth={2.5} />
                  <span>{t.dashboard.bookTest}</span>
                </Button>
              </Link>
              <Link href="/onboarding">
                <Button
                  size="large"
                  className="bg-white/15 text-white hover:bg-white hover:text-[#16A34A] border-2 border-white/80 font-black shadow-md backdrop-blur-xs transition-all"
                >
                  <Plus className="mr-2" size={20} strokeWidth={2.5} />
                  <span>{t.dashboard.addPlot}</span>
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* My Plots Section (Responsive 3-column grid on desktop) */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-[#1F2937] sm:text-xl">
                {t.dashboard.plots}
              </h2>
              <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-[#16A34A]">
                {plots.length}
              </span>
            </div>
            <Link
              href="/onboarding"
              className="text-xs font-bold text-[#16A34A] hover:underline"
            >
              {t.dashboard.addNewPlot}
            </Link>
          </div>

          {plots.length === 0 ? (
            <EmptyState
              icon={MapPin}
              title={t.dashboard.noPlots}
              description="Add your first plot to book a soil test."
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {plots.map((plot) => (
                <div
                  key={plot.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md shadow-[#000000]/5 transition-all duration-200 sm:p-6"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#F59E0B]">
                        <Tractor size={24} strokeWidth={2.5} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-base font-bold text-[#1F2937]">
                          {plot.name}
                        </h3>
                        <p className="text-xs text-[#6B7280]">
                          {plot.sizeAcres ? `${plot.sizeAcres} ${t.dashboard.acres}` : `2.5 ${t.dashboard.acres}`}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#FAF9F6] px-2.5 py-1 text-[#4B5563] border border-[#E5E4E0]">
                        <MapPin size={13} className="text-[#16A34A]" />
                        Meerut District
                      </span>
                      {plot.cropHistory && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#FAF9F6] px-2.5 py-1 text-[#4B5563] border border-[#E5E4E0]">
                          <Sprout size={13} className="text-[#22C55E]" />
                          {plot.cropHistory}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[#F3F1ED] pt-3 flex justify-end">
                    <Link href={`/order/new?plotId=${plot.id}`}>
                      <Button size="small" className="bg-[#22C55E] text-white">
                        <span>{t.dashboard.bookTest}</span>
                        <ArrowRight size={14} className="ml-1.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Active Soil Test Orders */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-black text-[#1F2937] sm:text-xl">
              {t.dashboard.activeOrders}
            </h2>
            <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-[#16A34A]">
              {activeOrders.length}
            </span>
          </div>

          {activeOrders.length === 0 ? (
            <div className="rounded-3xl border border-[#E5E4E0] bg-white p-8 text-center shadow-xs">
              <p className="text-sm font-semibold text-[#6B7280]">
                {t.dashboard.noActiveOrders}
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {activeOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md shadow-[#000000]/5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#B45309]">
                      {(order.status ?? "CONFIRMED").replace("_", " ")}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#6B7280]">
                      #{order.id}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-black text-[#1F2937]">
                    {order.packageType}
                  </h3>

                  <p className="mt-1 text-xs text-[#6B7280]">
                    Scheduled: {order.scheduledSlot ? String(order.scheduledSlot) : "Today, 10:00 AM"}
                  </p>

                  <div className="mt-4 border-t border-[#F3F1ED] pt-3 flex justify-end">
                    <Link href={`/track/${order.id}`}>
                      <Button size="small" className="bg-[#22C55E] text-white">
                        <span>{t.dashboard.trackOrder}</span>
                        <ArrowRight size={14} className="ml-1.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Verified Soil Health Reports */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-[#1F2937] sm:text-xl">
                {t.dashboard.pastReports}
              </h2>
              <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-[#16A34A]">
                {reports.length}
              </span>
            </div>
            <Link
              href="/reports"
              className="text-xs font-bold text-[#16A34A] hover:underline"
            >
              {t.dashboard.viewAllReports}
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md shadow-[#000000]/5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-bold text-[#16A34A] border border-[#86EFAC]">
                      {t.dashboard.healthScore}: {rep.overallScore}/100
                    </span>
                    <span className="text-xs font-mono text-[#6B7280]">
                      #{rep.id}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-[#1F2937]">
                    {rep.plotName}
                  </h3>
                  <p className="text-xs text-[#6B7280]">
                    {rep.packageName} • {rep.reportDate}
                  </p>
                </div>

                <div className="mt-5 flex gap-2 border-t border-[#F3F1ED] pt-3">
                  <Link href={`/reports/${rep.id}`} className="flex-1">
                    <Button size="small" fullWidth className="bg-[#22C55E] text-white">
                      <Eye size={14} className="mr-1.5" />
                      <span>{t.dashboard.viewReport}</span>
                    </Button>
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(rep)}
                    disabled={downloadingId === rep.id}
                    className="flex items-center justify-center rounded-xl bg-[#DCFCE7] px-3 py-2 text-xs font-bold text-[#16A34A] border border-[#86EFAC]"
                    title="Download Certificate PDF"
                  >
                    <Download size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Native Cross-Promotion / Scheme Ad Unit */}
        {homeFeedAd && (
          <section className="mt-8">
            <SponsoredCard ad={homeFeedAd} placementName="Home Feed" />
          </section>
        )}
      </main>
    </div>
  );
}
