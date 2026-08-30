"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AgentJob,
  getAgentJobs,
  subscribeAgentJobs,
} from "@/lib/mock/agent-store";
import { FarmerHeader } from "@/components/farmer-header";
import { useLanguage } from "@/lib/i18n/client";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
  Package,
  Phone,
  Radio,
  Sparkles,
  Sprout,
  Tractor,
  Truck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AgentJobQueuePage() {
  const { t } = useLanguage();
  const [jobs, setJobs] = useState<AgentJob[]>(() => {
    if (typeof window !== "undefined") {
      return getAgentJobs();
    }
    return [];
  });
  const [activeTab, setActiveTab] = useState<"ALL" | "ASSIGNED" | "COMPLETED">("ALL");

  useEffect(() => {
    const unsub = subscribeAgentJobs(() => {
      setJobs([...getAgentJobs()]);
    });
    return unsub;
  }, []);

  const filteredJobs = jobs.filter((job) => {
    if (activeTab === "ASSIGNED") return job.status !== "COMPLETED";
    if (activeTab === "COMPLETED") return job.status === "COMPLETED";
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-20">
      <FarmerHeader />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Agent Role Hero Header */}
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#14532D] via-[#166534] to-[#15803D] p-6 text-white shadow-xl shadow-emerald-950/15 border border-emerald-500/30 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-xs font-bold text-[#86EFAC] uppercase tracking-wider">
                <Radio size={14} className="animate-pulse" />
                <span>{t.app.name} {t.app.agentPortal}</span>
              </div>
              <h1 className="mt-1.5 text-2xl font-black sm:text-3xl">
                {t.agent.queueTitle}
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                Certified sample collection, optical probe testing, and GPS verification portal.
              </p>
            </div>

            {/* Quick Stats Banner on Desktop */}
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 backdrop-blur-xs border border-white/15">
              <div className="text-center px-2">
                <p className="text-2xl font-black text-[#86EFAC]">{jobs.filter((j) => j.status !== "COMPLETED").length}</p>
                <p className="text-[11px] text-[#94A3B8]">{t.agent.activeJobs}</p>
              </div>
              <div className="h-8 w-px bg-white/20" />
              <div className="text-center px-2">
                <p className="text-2xl font-black text-white">{jobs.filter((j) => j.status === "COMPLETED").length}</p>
                <p className="text-[11px] text-[#94A3B8]">Completed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Filters */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex gap-2">
            {[
              { id: "ALL", label: "All Jobs", count: jobs.length },
              {
                id: "ASSIGNED",
                label: "Pending & In-Progress",
                count: jobs.filter((j) => j.status !== "COMPLETED").length,
              },
              {
                id: "COMPLETED",
                label: "Completed",
                count: jobs.filter((j) => j.status === "COMPLETED").length,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? "bg-[#16A34A] text-white shadow-xs"
                    : "bg-white text-[#4B5563] border border-[#E5E4E0] hover:bg-[#F3F1ED]"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {/* Jobs Grid (Responsive multi-column on desktop) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => {
            const completedSteps = job.steps.filter((s) => s.completed).length;
            const totalSteps = job.steps.length;

            return (
              <Link
                key={job.id}
                href={`/agent/jobs/${job.id}`}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md shadow-[#000000]/5 sm:p-6"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        job.serviceOption === "ON_SITE"
                          ? "bg-[#DCFCE7] text-[#15803D]"
                          : "bg-[#E0F2FE] text-[#0369A1]"
                      }`}
                    >
                      {job.serviceOption === "ON_SITE" ? (
                        <>
                          <Sprout size={12} />
                          On-Site Testing
                        </>
                      ) : (
                        <>
                          <Truck size={12} />
                          Lab Sample Pickup
                        </>
                      )}
                    </span>

                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        job.status === "COMPLETED"
                          ? "bg-[#DCFCE7] text-[#16A34A]"
                          : job.status === "CHECKED_IN" || job.status === "IN_PROGRESS"
                          ? "bg-[#FEF3C7] text-[#D97706] animate-pulse"
                          : "bg-[#F3F1ED] text-[#6B7280]"
                      }`}
                    >
                      {job.status.replace("_", " ")}
                    </span>
                  </div>

                  {/* Plot Name & Farmer */}
                  <h3 className="mt-3 text-base font-black text-[#1F2937] sm:text-lg">
                    {job.plotName}
                  </h3>

                  <div className="mt-2 space-y-1 text-xs text-[#6B7280]">
                    <div className="flex items-center gap-1.5">
                      <User size={13} className="text-[#22C55E]" />
                      <span className="font-semibold text-[#1F2937]">{job.farmerName}</span>
                      <span>• {job.farmerVillage}, {job.farmerDistrict}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Clock size={13} className="text-[#F59E0B]" />
                      <span>{job.scheduledSlot}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Package size={13} className="text-[#3B82F6]" />
                      <span>{job.packageName} ({job.plotSizeAcres} Acres)</span>
                    </div>
                  </div>

                  {/* Checklist progress bar */}
                  <div className="mt-4 pt-3 border-t border-[#F3F1ED]">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#6B7280] mb-1">
                      <span>Step Checklist</span>
                      <span className="text-[#16A34A]">{completedSteps}/{totalSteps} Done</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#F3F1ED] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
                        style={{ width: `${(completedSteps / totalSteps) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#F3F1ED] pt-3 flex justify-end">
                  <Button size="small" className="bg-[#22C55E] text-white">
                    <span>Open Field Job</span>
                    <ArrowRight size={14} className="ml-1.5" />
                  </Button>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
