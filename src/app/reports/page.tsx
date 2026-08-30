"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Eye,
  Plus,
} from "lucide-react";
import { FarmerHeader } from "@/components/farmer-header";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/client";
import { getAllReports, SoilReport } from "@/lib/mock/store";
import { generateSoilReportPdf } from "@/lib/pdf/generate-report-pdf";

export default function ReportsIndexPage() {
  const { t } = useLanguage();
  const [reports, setReports] = useState<SoilReport[]>([]);
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    setReports(getAllReports());
    setMounted(true);
  }, []);

  const filtered = reports.filter((rep) => {
    return (
      rep.plotName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.packageName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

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
        {/* Navigation & Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B7280] transition-colors hover:text-[#1F2937] mb-1"
            >
              <ArrowLeft size={14} />
              <span>{t.nav.back} ({t.nav.dashboard})</span>
            </Link>
            <h1 className="text-2xl font-black text-[#1F2937] sm:text-3xl">
              {t.reports.title}
            </h1>
            <p className="text-xs text-[#6B7280] mt-0.5">
              {t.reports.subtitle}
            </p>
          </div>

          <Link href="/order/new">
            <Button size="large" className="bg-[#22C55E] text-white font-bold shadow-md shadow-[#22C55E]/20">
              <Plus size={18} className="mr-1.5" strokeWidth={2.5} />
              <span>{t.dashboard.bookTest}</span>
            </Button>
          </Link>
        </div>

        {/* Search Filter */}
        <div className="mb-6 rounded-2xl border border-[#E5E4E0] bg-white p-4 shadow-xs">
          <input
            type="text"
            placeholder="Search by plot name, package, or Report ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-2.5 text-xs font-medium text-[#1F2937] outline-none focus:border-[#22C55E]"
          />
        </div>

        {/* Reports List */}
        {!mounted ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-48 animate-pulse rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-xs"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((rep) => (
              <div
                key={rep.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md shadow-[#000000]/5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-bold text-[#16A34A] border border-[#86EFAC]">
                      {t.reports.healthScore}: {rep.overallScore}/100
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
                  <p className="text-[11px] text-[#4B5563] mt-1">
                    {rep.farmerName} • {rep.farmerVillage}
                  </p>
                </div>

                <div className="mt-5 flex gap-2 border-t border-[#F3F1ED] pt-3">
                  <Link href={`/reports/${rep.id}`} className="flex-1">
                    <Button size="small" fullWidth className="bg-[#22C55E] text-white">
                      <Eye size={14} className="mr-1.5" />
                      <span>{t.reports.viewReport}</span>
                    </Button>
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(rep)}
                    disabled={downloadingId === rep.id}
                    className="flex items-center justify-center rounded-xl bg-[#DCFCE7] px-3 py-2 text-xs font-bold text-[#16A34A] border border-[#86EFAC] cursor-pointer"
                    title={t.reports.downloadPdf}
                  >
                    <Download size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
