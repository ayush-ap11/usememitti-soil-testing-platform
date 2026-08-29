"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Download,
  FileCheck2,
  Flame,
  Leaf,
  MapPin,
  Package,
  Printer,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  Sprout,
  Tractor,
  User,
} from "lucide-react";
import { FarmerHeader } from "@/components/farmer-header";
import { Button } from "@/components/ui/button";
import { NutrientGauge } from "@/components/report/nutrient-gauge";
import { RecommendationCard } from "@/components/report/recommendation-card";
import { PhotoStrip } from "@/components/report/photo-strip";
import { QrVerification } from "@/components/report/qr-verification";
import { ContextualProducts } from "@/components/report/contextual-products";
import { SponsoredCard } from "@/components/ads/sponsored-card";
import { getStoredSession } from "@/lib/auth";
import { getReportById, getReportByOrderId } from "@/lib/mock/store";
import { SoilReport } from "@/lib/mock/report-data";
import { getPostReportAd } from "@/lib/mock/ads-data";
import { generateSoilReportPdf } from "@/lib/pdf/generate-report-pdf";
import { useLanguage } from "@/lib/i18n/client";

export default function SoilReportPage() {
  const params = useParams();
  const router = useRouter();
  const { t } = useLanguage();
  const [report, setReport] = useState<SoilReport | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const postReportAd = getPostReportAd();

  const reportParam = params.id as string;

  useEffect(() => {
    if (!getStoredSession()) {
      router.replace("/auth/login");
      return;
    }

    if (reportParam) {
      if (/^\d+$/.test(reportParam)) {
        const rep = getReportByOrderId(parseInt(reportParam, 10));
        setReport(rep);
      } else {
        const rep = getReportById(reportParam);
        if (rep) {
          setReport(rep);
        } else {
          setReport(getReportById("REP-2026-101") || null);
        }
      }
    }
  }, [reportParam, router]);

  const handleDownloadPdf = async () => {
    if (!report) return;
    setIsGeneratingPdf(true);
    try {
      await generateSoilReportPdf(report);
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `Soil Health Report - ${report?.plotName}`,
          text: `Check out my soil testing report for ${report?.plotName} on UsemeMitti!`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  if (!report) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4">
        <div className="text-center">
          <p className="text-lg font-bold text-[#1F2937]">Loading Soil Report...</p>
          <div className="mt-4 flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#22C55E] border-t-transparent" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24 sm:pb-16 print:bg-white print:pb-0">
      {/* Header bar (hidden on print) */}
      <div className="print:hidden">
        <FarmerHeader />
      </div>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Navigation back and Action Buttons */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6B7280] transition-colors hover:text-[#1F2937]"
          >
            <ArrowLeft size={16} strokeWidth={2.5} />
            <span>Back to Dashboard</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-1.5 rounded-xl border border-[#E5E4E0] bg-white px-3 py-2 text-xs font-bold text-[#4B5563] shadow-xs transition-all hover:bg-[#F3F1ED] active:scale-95"
            >
              <Share2 size={14} />
              <span>{copiedLink ? "Link Copied!" : "Share"}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:flex items-center gap-1.5 rounded-xl border border-[#E5E4E0] bg-white px-3 py-2 text-xs font-bold text-[#4B5563] shadow-xs transition-all hover:bg-[#F3F1ED] active:scale-95"
            >
              <Printer size={14} />
              <span>Print</span>
            </button>
            <Button
              size="small"
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="bg-[#22C55E] text-white shadow-xs hover:bg-[#16A34A] font-bold"
            >
              <Download size={14} className="mr-1.5" strokeWidth={2.5} />
              {isGeneratingPdf ? "Generating PDF..." : "Download PDF"}
            </Button>
          </div>
        </div>

        {/* --- 1. REPORT HERO HEADER --- */}
        <div className="relative mb-6 overflow-hidden rounded-3xl border border-[#E5E4E0] bg-white p-6 shadow-md shadow-[#000000]/5 sm:p-8">
          <div className="absolute top-0 right-0 h-48 w-48 rounded-bl-full bg-gradient-to-bl from-[#DCFCE7]/70 to-transparent pointer-events-none" />

          <div className="relative">
            {/* Top row: Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold text-[#16A34A]">
                  <CheckCircle2 size={13} strokeWidth={2.5} />
                  Official Certified Report
                </span>
                <span className="rounded-full bg-[#F3F1ED] px-2.5 py-0.5 text-xs font-bold text-[#6B7280]">
                  #{report.id}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280]">
                <Calendar size={13} className="text-[#22C55E]" strokeWidth={2.5} />
                <span>Tested on {report.reportDate}</span>
              </div>
            </div>

            {/* Title & Plot Name */}
            <div className="mt-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#16A34A] uppercase tracking-wider">
                <Sprout size={14} strokeWidth={2.5} />
                <span>{report.packageName}</span>
              </div>
              <h1 className="mt-1 text-2xl font-black text-[#1F2937] sm:text-4xl">
                {report.plotName}
              </h1>
            </div>

            {/* Metadata Grid (4-column responsive) */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#F3F1ED] pt-4 sm:grid-cols-4 sm:gap-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#16A34A]">
                  <User size={20} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#9CA3AF]">Farmer</p>
                  <p className="text-xs font-bold text-[#1F2937]">{report.farmerName}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#D97706]">
                  <MapPin size={20} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#9CA3AF]">Village / Dist.</p>
                  <p className="text-xs font-bold text-[#1F2937]">
                    {report.farmerVillage}, {report.farmerDistrict}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EDE9FE] text-[#7C3AED]">
                  <Tractor size={20} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#9CA3AF]">Plot Size</p>
                  <p className="text-xs font-bold text-[#1F2937]">
                    {report.plotSizeAcres} Acres
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
                  <Package size={20} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#9CA3AF]">Package</p>
                  <p className="text-xs font-bold text-[#1F2937]">
                    {report.packageType.replace("_", " ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- 2. OVERALL SOIL HEALTH SCORECARD --- */}
        <div className="mb-8 rounded-3xl bg-gradient-to-br from-[#16A34A] to-[#15803D] p-6 text-white shadow-xl shadow-[#16A34A]/20 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-xs font-bold text-[#DCFCE7] uppercase tracking-wider">
                <Sparkles size={15} />
                <span>Overall Soil Health Index</span>
              </div>
              <h2 className="mt-1.5 text-2xl font-black text-white sm:text-3xl">
                {report.overallRating}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#DCFCE7] sm:text-sm">
                {report.summaryText}
              </p>
            </div>

            {/* Circular score gauge */}
            <div className="flex shrink-0 items-center justify-center self-center sm:self-auto">
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-white/10 p-3 ring-4 ring-white/20 backdrop-blur-xs">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center shadow-inner">
                  <span className="text-3xl font-black text-[#15803D]">
                    {report.overallScore}
                  </span>
                  <span className="text-[10px] font-bold text-[#6B7280]">out of 100</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- 3. NUTRIENT BREAKDOWN SECTION (3-column responsive on desktop) --- */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-[#1F2937] sm:text-xl">
                Nutrient Breakdown & Health Gauges
              </h2>
              <p className="text-xs text-[#6B7280]">
                Easy-to-understand indicators with plain-language farmer advice
              </p>
            </div>
            <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#16A34A]">
              {report.nutrients.length} Parameters
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {report.nutrients.map((nutrient) => (
              <NutrientGauge key={nutrient.key} nutrient={nutrient} />
            ))}
          </div>
        </section>

        {/* --- 4. FERTILIZER & SOIL ADVISORY SECTION --- */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-lg font-black text-[#1F2937] sm:text-xl">
              Fertilizer & Soil Recommendations
            </h2>
            <p className="text-xs text-[#6B7280]">
              Prescribed dosages tied directly to the deficiencies detected above
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {report.recommendations.map((rec, index) => (
              <RecommendationCard key={rec.id} rec={rec} index={index} />
            ))}
          </div>
        </section>

        {/* --- 5. CONTEXTUAL MARKETPLACE RECOMMENDATIONS --- */}
        <section className="mb-8">
          <ContextualProducts
            nutrients={report.nutrients}
            plotName={report.plotName}
          />
        </section>

        {/* --- AD PLACEMENT 2: POST-REPORT SCREEN --- */}
        <section className="mb-8">
          <SponsoredCard ad={postReportAd} placementName="PostReport" />
        </section>

        {/* --- 6. FIELD VISIT PHOTOS STRIP & 7. QR CODE --- */}
        <div className="grid gap-6 lg:grid-cols-12 mb-8">
          <div className="lg:col-span-8">
            <div className="mb-4">
              <h2 className="text-lg font-black text-[#1F2937] sm:text-xl">
                Field Visit Photos & Geotags
              </h2>
              <p className="text-xs text-[#6B7280]">
                Verified on-site sample collection photos with GPS timestamps
              </p>
            </div>
            <PhotoStrip photos={report.visitPhotos} />
          </div>

          <div className="lg:col-span-4">
            <div className="mb-4">
              <h2 className="text-lg font-black text-[#1F2937] sm:text-xl">
                Lab Verification
              </h2>
              <p className="text-xs text-[#6B7280]">
                Accredited certification
              </p>
            </div>
            <QrVerification
              verificationCode={report.verificationCode}
              labName={report.labName}
              labScientist={report.labScientist}
            />
          </div>
        </div>

        {/* --- 8. BOTTOM ACTION CTAS --- */}
        <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-lg shadow-[#000000]/5 sm:p-6 print:hidden">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <Button
                size="large"
                fullWidth
                onClick={handleDownloadPdf}
                disabled={isGeneratingPdf}
                className="bg-[#22C55E] text-white shadow-md shadow-[#22C55E]/20 hover:bg-[#16A34A] font-bold"
              >
                <Download size={20} className="mr-2" strokeWidth={2.5} />
                {isGeneratingPdf ? "Generating Document..." : "Download PDF Report"}
              </Button>
            </div>

            <div className="flex-1">
              <Link href={`/order/new?plot=${report.plotId}`} className="w-full">
                <Button
                  size="large"
                  variant="secondary"
                  fullWidth
                  className="bg-[#FAF9F6] text-[#1F2937] border border-[#E5E4E0] hover:bg-[#F3F1ED]"
                >
                  <RotateCcw size={20} className="mr-2 text-[#F59E0B]" strokeWidth={2.5} />
                  Re-test this plot
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
