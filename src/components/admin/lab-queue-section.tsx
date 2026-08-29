"use client";

import { useEffect, useState } from "react";
import {
  advanceLabSampleStage,
  getAdminLabQueue,
  LabSampleItem,
  subscribeAdminStore,
} from "@/lib/mock/admin-store";
import {
  Barcode,
  CheckCircle2,
  ChevronRight,
  Clock,
  Play,
  RotateCcw,
  Sparkles,
  TestTube,
  Truck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function LabQueueSection() {
  const [samples, setSamples] = useState<LabSampleItem[]>(() => {
    if (typeof window !== "undefined") {
      return [...getAdminLabQueue()];
    }
    return [];
  });

  useEffect(() => {
    const unsub = subscribeAdminStore(() => {
      setSamples([...getAdminLabQueue()]);
    });
    return unsub;
  }, []);

  const handleAdvance = (sampleId: string) => {
    advanceLabSampleStage(sampleId);
  };

  const getStageBadge = (stage: string) => {
    switch (stage) {
      case "IN_TRANSIT":
        return { label: "In Courier Transit", color: "bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]" };
      case "LAB_RECEIVED":
        return { label: "Received at Central Lab", color: "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]" };
      case "SPECTROSCOPY_RUN":
        return { label: "Optical Spectroscopy Run", color: "bg-[#EDE9FE] text-[#6D28D9] border-[#DDD6FE]" };
      case "QA_VERIFICATION":
        return { label: "Agronomist QA Verification", color: "bg-[#FCE7F3] text-[#BE185D] border-[#FBCFE8]" };
      case "REPORT_GENERATED":
        return { label: "Results Ready & Certified", color: "bg-[#DCFCE7] text-[#16A34A] border-[#86EFAC]" };
      default:
        return { label: stage, color: "bg-[#F3F1ED] text-[#4B5563]" };
    }
  };

  return (
    <div className="space-y-6 text-[#1F2937]">
      {/* Top Description */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-bold text-[#1F2937] sm:text-lg">
            Pickup-Path Central Laboratory Processing Queue
          </h2>
          <p className="text-xs text-[#6B7280]">
            Real-time optical probe analysis, spectrometer batches, and agronomist verification pipeline
          </p>
        </div>

        <span className="rounded-full bg-[#FAF9F6] px-3 py-1 text-xs font-bold text-[#4B5563] border border-[#E5E4E0]">
          {samples.length} Active Samples in Lab Chain
        </span>
      </div>

      {/* Lab Pipeline Cards */}
      <div className="space-y-4">
        {samples.map((sample) => {
          const badge = getStageBadge(sample.currentStage);
          const isDone = sample.currentStage === "REPORT_GENERATED";

          return (
            <div
              key={sample.id}
              className="rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm transition-all hover:border-[#22C55E]/40 sm:p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#16A34A]">
                      {sample.barcode}
                    </span>
                    <span className="text-[#9CA3AF]">•</span>
                    <span className="text-xs font-semibold text-[#1F2937]">
                      Order #{sample.orderId}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold border ${badge.color}`}>
                      {badge.label}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-bold text-[#1F2937]">
                    {sample.plotName} ({sample.farmerName})
                  </h3>

                  <p className="mt-1 text-xs text-[#6B7280]">
                    Package: <strong className="text-[#1F2937]">{sample.packageType}</strong> • Received: {sample.receivedAtLab ?? sample.collectedAt}
                  </p>

                </div>

                {/* Next Step Action Button */}
                <div className="shrink-0">
                  {isDone ? (
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#DCFCE7] px-4 py-2 text-xs font-bold text-[#16A34A] border border-[#86EFAC]">
                      <CheckCircle2 size={16} />
                      Report Dispatched
                    </span>
                  ) : (
                    <Button
                      size="small"
                      onClick={() => handleAdvance(sample.id)}
                      className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-bold shadow-xs"
                    >
                      <Play size={14} className="mr-1.5 fill-current" />
                      Advance Pipeline Stage
                    </Button>
                  )}
                </div>
              </div>

              {/* Progress Steps Visualizer */}
              <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5 text-[11px]">
                {[
                  { id: "IN_TRANSIT", label: "1. Courier Transit" },
                  { id: "LAB_RECEIVED", label: "2. Lab Reception" },
                  { id: "SPECTROSCOPY_RUN", label: "3. Spectroscopy" },
                  { id: "QA_VERIFICATION", label: "4. Scientist QA" },
                  { id: "REPORT_GENERATED", label: "5. Certified & Ready" },
                ].map((st, idx) => {
                  const stages = ["IN_TRANSIT", "LAB_RECEIVED", "SPECTROSCOPY_RUN", "QA_VERIFICATION", "REPORT_GENERATED"];
                  const currentIdx = stages.indexOf(sample.currentStage);
                  const isPassed = idx <= currentIdx;
                  const isCurrent = idx === currentIdx;

                  return (
                    <div
                      key={st.id}
                      className={`flex items-center gap-1.5 rounded-xl p-2.5 font-bold border ${
                        isCurrent
                          ? "bg-[#DCFCE7] text-[#16A34A] border-[#86EFAC]"
                          : isPassed
                          ? "bg-[#FAF9F6] text-[#15803D] border-[#E5E4E0]"
                          : "bg-[#FAF9F6] text-[#9CA3AF] border-dashed border-[#E5E4E0]"
                      }`}
                    >
                      {isPassed ? (
                        <CheckCircle2 size={13} className="shrink-0 text-[#16A34A]" />
                      ) : (
                        <Clock size={13} className="shrink-0 text-[#9CA3AF]" />
                      )}
                      <span className="truncate">{st.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
