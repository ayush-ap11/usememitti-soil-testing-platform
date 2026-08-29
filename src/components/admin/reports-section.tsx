"use client";

import { useState } from "react";
import Link from "next/link";
import { getReports, SoilReport } from "@/lib/mock/store";
import { generateSoilReportPdf } from "@/lib/pdf/generate-report-pdf";
import {
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FileText,
  RotateCcw,
  Sparkles,
  Tractor,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function ReportsSection() {
  const [reports] = useState<SoilReport[]>(() => getReports());
  const [reissuedId, setReissuedId] = useState<string | null>(null);

  const handleReissue = async (report: SoilReport) => {
    setReissuedId(report.id);
    try {
      await generateSoilReportPdf(report);
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setReissuedId(null), 2000);
    }
  };

  return (
    <div className="space-y-6 text-[#1F2937]">
      {/* Top Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-bold text-[#1F2937] sm:text-lg">
            Soil Health Certificate Registry
          </h2>
          <p className="text-xs text-[#6B7280]">
            NABL certified laboratory reports, health scores, and digital PDF reissuance portal
          </p>
        </div>

        <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#16A34A] border border-[#86EFAC]">
          {reports.length} Official Reports Generated
        </span>
      </div>

      {/* Reports Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E4E0] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#374151]">
            <thead className="border-b border-[#E5E4E0] bg-[#FAF9F6] text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              <tr>
                <th className="px-5 py-3.5">Report ID</th>
                <th className="px-5 py-3.5">Plot & Farmer</th>
                <th className="px-5 py-3.5">Test Date</th>
                <th className="px-5 py-3.5">Package</th>
                <th className="px-5 py-3.5">Health Score</th>
                <th className="px-5 py-3.5">Verification Seal</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F1ED]">
              {reports.map((report) => (
                <tr key={report.id} className="transition-colors hover:bg-[#FAF9F6]">
                  <td className="px-5 py-4 font-mono font-bold text-[#1F2937]">
                    #{report.id}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-[#1F2937]">{report.plotName}</p>
                    <p className="text-[11px] text-[#6B7280]">
                      {report.farmerName} • {report.farmerVillage} ({report.plotSizeAcres} Ac)
                    </p>
                  </td>
                  <td className="px-5 py-4 text-[#6B7280]">
                    {report.reportDate}
                  </td>
                  <td className="px-5 py-4 font-medium text-[#4B5563]">
                    {report.packageName}
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#DCFCE7] px-2 py-0.5 text-xs font-bold text-[#16A34A] border border-[#86EFAC]">
                      <Sparkles size={11} />
                      {report.overallScore}/100
                    </span>
                  </td>
                  <td className="px-5 py-4 font-mono text-[11px] text-[#6B7280]">
                    {report.verificationCode}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/reports/${report.id}`} target="_blank">
                        <button
                          type="button"
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5E4E0] bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-bold text-[#374151] hover:bg-[#F3F1ED]"
                          title="View Live Report"
                        >
                          <Eye size={13} className="text-[#16A34A]" />
                          <span>View</span>
                        </button>
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleReissue(report)}
                        disabled={reissuedId === report.id}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#86EFAC] bg-[#DCFCE7] px-2.5 py-1.5 text-xs font-bold text-[#16A34A] hover:bg-[#BBF7D0]"
                        title="Download Certificate PDF"
                      >
                        <Download size={13} />
                        <span>{reissuedId === report.id ? "Generating..." : "PDF"}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
