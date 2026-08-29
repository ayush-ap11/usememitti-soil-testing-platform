"use client";

import { Phone, Star, User } from "lucide-react";
import type { MockAgent } from "@/lib/mock/data";

export function AgentCard({ agent }: { agent: MockAgent }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#E5E4E0] text-[#6B7280]">
        <User size={32} strokeWidth={2} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-lg font-bold text-[#1F2937]">{agent.name}</p>
        <div className="mt-1 flex flex-wrap items-center gap-3 text-sm">
          <span className="flex items-center gap-1 font-semibold text-[#F59E0B]">
            <Star size={16} fill="currentColor" strokeWidth={0} />
            {agent.rating}
          </span>
          <span className="flex items-center gap-1 text-[#6B7280]">
            <Phone size={14} />
            {agent.phone}
          </span>
        </div>
        <p className="mt-2 text-sm font-bold text-[#22C55E]">ETA: {agent.eta}</p>
      </div>
    </div>
  );
}
