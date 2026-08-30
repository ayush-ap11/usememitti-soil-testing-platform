"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Layers,
  MapPin,
  Plus,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Tractor,
  TrendingUp,
  Truck,
  Zap,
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
    <div className="min-h-screen bg-[#FAF9F6] pb-24 text-[#1F2937]">
      <FarmerHeader />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 space-y-8">
        {/* 1. HERO / WELCOME BANNER (Premium Green Glassmorphism Theme) */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#14532D] via-[#15803D] to-[#166534] p-6 text-white shadow-2xl shadow-[#15803D]/25 border border-white/25 sm:p-8 backdrop-blur-xl">
          {/* Glassmorphism ambient lighting effects */}
          <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-[#86EFAC]/25 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-white/[0.03] backdrop-blur-[2px]" />

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Farmer Profile Info with Frosted Glass Ring */}
            <div className="flex items-center gap-4 sm:gap-5 max-w-xl">
              <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-2xl border-2 border-white/60 shadow-xl ring-4 ring-white/15 bg-white/10 backdrop-blur-md sm:h-20 sm:w-20">
                <Image
                  src="/images/indian_farmer_portrait.jpg"
                  alt="Farmer Profile"
                  fill
                  className="object-cover"
                  sizes="80px"
                  priority
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-black text-white border border-white/30 tracking-wide uppercase backdrop-blur-md shadow-xs">
                    <ShieldCheck size={12} className="text-[#86EFAC]" />
                    ICAR Registered Farmer
                  </span>
                </div>
                <h1 className="mt-1.5 text-2xl font-black text-white sm:text-3xl tracking-tight drop-shadow-xs">
                  {t.dashboard.welcome}
                  {firstName ? (
                    <span className="text-[#FEF08A]">, {firstName}</span>
                  ) : (
                    ""
                  )}
                </h1>
                <p className="mt-1 text-xs leading-relaxed text-[#DCFCE7] sm:text-sm font-medium">
                  {t.dashboard.subhead}
                </p>
              </div>
            </div>

            {/* Quick Action Buttons (High Contrast on Green Glass) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link href="/order/new">
                <Button
                  size="large"
                  className="w-full sm:w-auto bg-white text-[#15803D] hover:bg-[#F0FDF4] font-black shadow-xl shadow-black/20 border border-white transition-all hover:scale-[1.02]"
                >
                  <Sprout className="mr-2 text-[#16A34A]" size={20} strokeWidth={2.5} />
                  <span>{t.dashboard.bookTest}</span>
                </Button>
              </Link>
              <Link href="/onboarding">
                <Button
                  size="large"
                  className="w-full sm:w-auto bg-white/15 hover:bg-white/25 text-white border border-white/40 font-black backdrop-blur-md transition-all hover:scale-[1.02] shadow-sm"
                >
                  <Plus className="mr-2" size={20} strokeWidth={2.5} />
                  <span>{t.dashboard.addPlot}</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Quick Metrics Bar (3 Responsive Frosted Glass Stat Cards) */}
          <div className="relative z-10 mt-6 grid grid-cols-3 gap-2 sm:gap-3 border-t border-white/20 pt-5 sm:pt-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1.5 sm:gap-3 rounded-2xl bg-white/10 hover:bg-white/15 p-2 sm:p-3 backdrop-blur-md border border-white/20 transition-colors shadow-inner min-w-0">
              <div className="flex h-7 w-7 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-[#FEF08A] shadow-xs">
                <Tractor size={15} className="sm:hidden" />
                <Tractor size={20} className="hidden sm:block" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-[#DCFCE7]/90 leading-tight">
                  Plots
                </p>
                <p className="text-xs sm:text-base font-black text-white leading-tight mt-0.5 break-words">
                  <span className="text-sm sm:text-base font-black">{plots.length}</span>{" "}
                  <span className="text-[10px] sm:text-xs font-semibold opacity-90">Registered</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1.5 sm:gap-3 rounded-2xl bg-white/10 hover:bg-white/15 p-2 sm:p-3 backdrop-blur-md border border-white/20 transition-colors shadow-inner min-w-0">
              <div className="flex h-7 w-7 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-[#93C5FD] shadow-xs">
                <Truck size={15} className="sm:hidden" />
                <Truck size={20} className="hidden sm:block" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-[#DCFCE7]/90 leading-tight">
                  In Progress
                </p>
                <p className="text-xs sm:text-base font-black text-white leading-tight mt-0.5 break-words">
                  <span className="text-sm sm:text-base font-black">{activeOrders.length}</span>{" "}
                  <span className="text-[10px] sm:text-xs font-semibold opacity-90">Samples</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1.5 sm:gap-3 rounded-2xl bg-white/10 hover:bg-white/15 p-2 sm:p-3 backdrop-blur-md border border-white/20 transition-colors shadow-inner min-w-0">
              <div className="flex h-7 w-7 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-[#86EFAC] shadow-xs">
                <FileCheck2 size={15} className="sm:hidden" />
                <FileCheck2 size={20} className="hidden sm:block" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-[#DCFCE7]/90 leading-tight">
                  Reports
                </p>
                <p className="text-xs sm:text-base font-black text-white leading-tight mt-0.5 break-words">
                  <span className="text-sm sm:text-base font-black">{reports.length}</span>{" "}
                  <span className="text-[10px] sm:text-xs font-semibold opacity-90">Ready</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. QUICK SERVICES SHORTCUTS (4 Distinct Colorful Tiles) */}
        <section>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <Link
              href="/order/new"
              className="group flex flex-col justify-between rounded-2xl border border-emerald-200/80 bg-gradient-to-b from-emerald-50/60 to-white p-4 shadow-sm transition-all hover:border-emerald-400 hover:shadow-md active:scale-98"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16A34A] text-white shadow-md shadow-emerald-600/20">
                <Sprout size={22} />
              </div>
              <div className="mt-3">
                <h3 className="text-sm font-black text-[#1F2937] group-hover:text-[#16A34A]">
                  Book Soil Test
                </h3>
                <p className="text-[11px] text-[#6B7280]">On-farm GPS sampling</p>
              </div>
            </Link>

            <Link
              href={orders.length > 0 ? `/track/${orders[0].id}` : "/dashboard"}
              className="group flex flex-col justify-between rounded-2xl border border-blue-200/80 bg-gradient-to-b from-blue-50/60 to-white p-4 shadow-sm transition-all hover:border-blue-400 hover:shadow-md active:scale-98"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-md shadow-blue-600/20">
                <Radio size={22} />
              </div>
              <div className="mt-3">
                <h3 className="text-sm font-black text-[#1F2937] group-hover:text-[#2563EB]">
                  Live Sample Track
                </h3>
                <p className="text-[11px] text-[#6B7280]">Agent & Lab status</p>
              </div>
            </Link>

            <Link
              href="/marketplace"
              className="group flex flex-col justify-between rounded-2xl border border-purple-200/80 bg-gradient-to-b from-purple-50/60 to-white p-4 shadow-sm transition-all hover:border-purple-400 hover:shadow-md active:scale-98"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#9333EA] text-white shadow-md shadow-purple-600/20">
                <ShoppingBag size={22} />
              </div>
              <div className="mt-3">
                <h3 className="text-sm font-black text-[#1F2937] group-hover:text-[#9333EA]">
                  Agri Marketplace
                </h3>
                <p className="text-[11px] text-[#6B7280]">Soil-matched inputs</p>
              </div>
            </Link>

            <Link
              href="/reports"
              className="group flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-gradient-to-b from-amber-50/60 to-white p-4 shadow-sm transition-all hover:border-amber-400 hover:shadow-md active:scale-98"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D97706] text-white shadow-md shadow-amber-600/20">
                <FileText size={22} />
              </div>
              <div className="mt-3">
                <h3 className="text-sm font-black text-[#1F2937] group-hover:text-[#D97706]">
                  Lab Reports & PDF
                </h3>
                <p className="text-[11px] text-[#6B7280]">ICAR recommendations</p>
              </div>
            </Link>
          </div>
        </section>

        {/* 3. MY PLOTS SECTION (Warm Harvest Amber / Earth Theme) */}
        <section className="rounded-3xl border border-amber-200/80 bg-gradient-to-b from-amber-50/30 to-white p-6 shadow-sm sm:p-7">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm shadow-amber-500/30">
                <Tractor size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black text-[#1F2937] sm:text-xl">
                    {t.dashboard.plots}
                  </h2>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-black text-amber-800 border border-amber-200">
                    {plots.length} Plots
                  </span>
                </div>
                <p className="text-xs text-[#6B7280]">Your registered farm acreage & crop history</p>
              </div>
            </div>
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:text-amber-800 hover:underline"
            >
              <Plus size={14} />
              <span>{t.dashboard.addNewPlot}</span>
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
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm transition-all hover:border-amber-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/25">
                        <Tractor size={22} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-base font-bold text-[#1F2937]">
                          {plot.name}
                        </h3>
                        <p className="text-xs font-semibold text-amber-700">
                          {plot.sizeAcres ? `${plot.sizeAcres} ${t.dashboard.acres}` : `2.5 ${t.dashboard.acres}`}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 border border-slate-200 text-[11px] font-medium">
                        <MapPin size={12} className="text-slate-500" />
                        Meerut District
                      </span>
                      {plot.cropHistory && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-800 border border-emerald-200 text-[11px] font-semibold">
                          <Sprout size={12} className="text-emerald-600" />
                          {plot.cropHistory}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[#F3F1ED] pt-3 flex justify-end">
                    <Link href={`/order/new?plotId=${plot.id}`} className="w-full sm:w-auto">
                      <Button
                        size="small"
                        fullWidth
                        className="bg-[#D97706] hover:bg-[#B45309] text-white shadow-xs font-bold"
                      >
                        <Sprout size={14} className="mr-1.5" />
                        <span>{t.dashboard.bookTest}</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 4. ACTIVE SOIL TEST ORDERS (Sky Blue / Indigo Live Tracking Domain) */}
        <section className="rounded-3xl border border-blue-200/80 bg-gradient-to-b from-blue-50/30 to-white p-6 shadow-sm sm:p-7">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm shadow-blue-500/30">
                <Truck size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black text-[#1F2937] sm:text-xl">
                    {t.dashboard.activeOrders}
                  </h2>
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-black text-blue-800 border border-blue-200">
                    {activeOrders.length} Active
                  </span>
                </div>
                <p className="text-xs text-[#6B7280]">Live sample pickup & laboratory spectroscopic progress</p>
              </div>
            </div>
          </div>

          {activeOrders.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-blue-200 bg-white p-8 text-center shadow-xs">
              <p className="text-sm font-semibold text-[#6B7280]">
                {t.dashboard.noActiveOrders}
              </p>
              <Link href="/order/new" className="mt-3 inline-block">
                <Button size="small" className="bg-[#2563EB] text-white font-bold">
                  Book a Soil Test
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {activeOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col justify-between rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition-all hover:border-blue-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 border border-blue-200">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                        </span>
                        {(order.status ?? "CONFIRMED").replace("_", " ")}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-500">
                        Order #{order.id}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-black text-[#1F2937]">
                      {order.packageType.replace("_", " ")}
                    </h3>

                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#6B7280]">
                      <Clock size={13} className="text-blue-500" />
                      <span>
                        Slot:{" "}
                        {order.scheduledSlot
                          ? (() => {
                              const d = new Date(order.scheduledSlot);
                              if (isNaN(d.getTime())) {
                                return typeof order.scheduledSlot === "string"
                                  ? order.scheduledSlot
                                  : "Today, Morning";
                              }
                              return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()} (Morning)`;
                            })()
                          : "Today, Morning"}
                      </span>
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#F3F1ED] pt-3 flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-blue-700">
                      ₹{order.price}
                    </span>
                    <Link href={`/track/${order.id}`}>
                      <Button
                        size="small"
                        className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold shadow-xs"
                      >
                        <Radio size={14} className="mr-1.5" />
                        <span>{t.dashboard.trackOrder}</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 5. VERIFIED SOIL HEALTH REPORTS (Emerald / Vitality Domain) */}
        <section className="rounded-3xl border border-emerald-200/80 bg-gradient-to-b from-emerald-50/30 to-white p-6 shadow-sm sm:p-7">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#16A34A] text-white shadow-sm shadow-emerald-500/30">
                <FileCheck2 size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black text-[#1F2937] sm:text-xl">
                    {t.dashboard.pastReports}
                  </h2>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-black text-emerald-800 border border-emerald-200">
                    {reports.length} Certified
                  </span>
                </div>
                <p className="text-xs text-[#6B7280]">Digital soil health cards with fertilizer dosing schedules</p>
              </div>
            </div>
            <Link
              href="/reports"
              className="text-xs font-bold text-[#16A34A] hover:underline"
            >
              {t.dashboard.viewAllReports}
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reports.map((rep) => {
              const score = rep.overallScore ?? 75;
              const isHigh = score >= 70;
              const isMed = score >= 50 && score < 70;

              return (
                <div
                  key={rep.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm transition-all hover:border-emerald-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-[11px] font-black border ${
                          isHigh
                            ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                            : isMed
                            ? "bg-amber-100 text-amber-800 border-amber-300"
                            : "bg-rose-100 text-rose-800 border-rose-300"
                        }`}
                      >
                        {t.dashboard.healthScore}: {score}/100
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
                      <Button
                        size="small"
                        fullWidth
                        className="bg-[#16A34A] hover:bg-[#15803D] text-white font-bold shadow-xs"
                      >
                        <Eye size={14} className="mr-1.5" />
                        <span>{t.dashboard.viewReport}</span>
                      </Button>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDownloadPdf(rep)}
                      disabled={downloadingId === rep.id}
                      className="flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 px-3 py-2 text-xs font-bold text-slate-700 border border-slate-300 transition-colors"
                      title="Download Soil Health Certificate PDF"
                    >
                      <Download size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. NATIVE CROSS-PROMOTION / GOVT SCHEME AD UNIT */}
        {homeFeedAd && (
          <section className="pt-2">
            <SponsoredCard ad={homeFeedAd} placementName="Home Feed" />
          </section>
        )}
      </main>
    </div>
  );
}

