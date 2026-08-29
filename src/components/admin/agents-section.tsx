"use client";

import { useState } from "react";
import Image from "next/image";
import {
  AdminAgent,
  assignAgentToOrder,
  getAdminAgents,
  subscribeAdminStore,
} from "@/lib/mock/admin-store";
import {
  Briefcase,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Phone,
  Plus,
  Radio,
  Star,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function AgentsSection() {
  const [agents, setAgents] = useState<AdminAgent[]>(() => getAdminAgents());
  const [selectedAgent, setSelectedAgent] = useState<AdminAgent | null>(null);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<number>(102);
  const [assignedSuccess, setAssignedSuccess] = useState(false);

  const handleAssign = () => {
    if (selectedAgent) {
      assignAgentToOrder(selectedOrderId, selectedAgent.id);
      setAssignedSuccess(true);
      setTimeout(() => {
        setAssignedSuccess(false);
        setAssignModalOpen(false);
      }, 1500);
    }
  };

  return (
    <div className="space-y-6 text-[#1F2937]">
      {/* Top Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-bold text-[#1F2937] sm:text-lg">
            Field Testing Agent Operations & Dispatch
          </h2>
          <p className="text-xs text-[#6B7280]">
            Monitor on-duty personnel, active sampling loads, and regional dispatch sectors
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#16A34A] border border-[#86EFAC]">
            {agents.filter((a) => a.status === "ON_FIELD").length} Active on Field
          </span>
          <span className="rounded-full bg-[#F3F1ED] px-3 py-1 text-xs font-bold text-[#4B5563]">
            {agents.length} Total Enrolled
          </span>
        </div>
      </div>

      {/* Agents Grid (Linear card list style) */}
      <div className="grid gap-4 sm:grid-cols-2">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm transition-all hover:border-[#22C55E]/40"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E5E4E0] bg-[#FAF9F6]">
                    <Image
                      src={agent.avatarUrl}
                      alt={agent.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1F2937]">{agent.name}</h3>
                    <p className="text-xs text-[#6B7280]">{agent.phone}</p>
                  </div>
                </div>

                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    agent.status === "ON_FIELD"
                      ? "bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC]"
                      : agent.status === "AVAILABLE"
                      ? "bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]"
                      : "bg-[#F3F1ED] text-[#4B5563]"
                  }`}
                >
                  {agent.status.replace("_", " ")}
                </span>
              </div>

              {/* Coverage Sector */}
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#FAF9F6] p-2.5 text-xs text-[#4B5563] border border-[#E5E4E0]">
                <MapPin size={14} className="text-[#16A34A] shrink-0" />
                <span className="font-semibold">{agent.coverageSector}</span>
              </div>

              {/* Stats Bar */}
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl bg-[#FAF9F6] p-2 border border-[#E5E4E0]">
                  <p className="text-[10px] text-[#6B7280]">Active Jobs</p>
                  <p className="font-bold text-[#1F2937] mt-0.5">{agent.activeJobs}</p>
                </div>
                <div className="rounded-xl bg-[#FAF9F6] p-2 border border-[#E5E4E0]">
                  <p className="text-[10px] text-[#6B7280]">Completed</p>
                  <p className="font-bold text-[#1F2937] mt-0.5">{agent.completedJobs}</p>
                </div>
                <div className="rounded-xl bg-[#FAF9F6] p-2 border border-[#E5E4E0]">
                  <p className="text-[10px] text-[#6B7280]">Rating</p>
                  <p className="flex items-center justify-center gap-1 font-bold text-[#B45309] mt-0.5">
                    <Star size={11} className="fill-[#F59E0B] text-[#F59E0B]" />
                    {agent.rating}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 flex gap-2 pt-3 border-t border-[#F3F1ED]">
              <Button
                size="small"
                fullWidth
                onClick={() => {
                  setSelectedAgent(agent);
                  setAssignModalOpen(true);
                }}
                className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-bold shadow-xs"
              >
                <UserCheck size={14} className="mr-1.5" />
                Dispatch to Order
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* --- DISPATCH MODAL --- */}
      {assignModalOpen && selectedAgent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in"
          onClick={() => setAssignModalOpen(false)}
        >
          <div
            className="relative max-w-md w-full rounded-3xl border border-[#E5E4E0] bg-white p-6 text-[#1F2937] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAssignModalOpen(false)}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F1ED] text-[#6B7280] hover:bg-[#E5E4E0]"
            >
              <X size={16} />
            </button>

            <h3 className="text-lg font-black text-[#1F2937]">
              Dispatch Agent to Order
            </h3>
            <p className="mt-1 text-xs text-[#6B7280]">
              Assign <strong>{selectedAgent.name}</strong> ({selectedAgent.coverageSector})
            </p>


            {assignedSuccess ? (
              <div className="my-6 flex flex-col items-center justify-center rounded-2xl bg-[#DCFCE7] p-6 text-center text-[#16A34A] border border-[#86EFAC]">
                <CheckCircle2 size={36} />
                <p className="mt-2 text-sm font-bold">Agent Dispatched Successfully!</p>
                <p className="text-xs text-[#15803D]">
                  SMS and Push alert sent to {selectedAgent.name}
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-bold text-[#374151]">
                    Select Pending Order
                  </label>
                  <select
                    value={selectedOrderId}
                    onChange={(e) => setSelectedOrderId(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:outline-none"
                  >
                    <option value={102}>Order #102 — South Field (2.00 Ac, Bhadoli)</option>
                    <option value={104}>Order #104 — East Orchard (3.20 Ac, Kanker Khera)</option>
                    <option value={105}>Order #105 — Sugarcane Belt (1.50 Ac, Daurala)</option>
                  </select>
                </div>

                <div className="rounded-2xl bg-[#FAF9F6] p-3.5 text-xs text-[#4B5563] border border-[#E5E4E0] space-y-1">
                  <div className="flex justify-between">
                    <span>Estimated Proximity:</span>
                    <strong className="text-[#1F2937]">3.8 km away</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Target ETA:</span>
                    <strong className="text-[#16A34A]">25 mins</strong>
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    size="large"
                    fullWidth
                    onClick={handleAssign}
                    className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-bold shadow-md shadow-[#22C55E]/20"
                  >
                    Confirm & Send Dispatch SMS
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
