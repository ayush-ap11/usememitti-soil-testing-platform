"use client";

import Image from "next/image";
import { CheckCircle2, Phone, ShieldCheck, Smartphone, Star, User } from "lucide-react";
import type { MockAgent } from "@/lib/mock/data";

export interface AgentCardProps {
  agent: MockAgent & {
    vehicleName?: string;
    vehicleNumber?: string;
    photoUrl?: string;
  };
  statusText?: string;
}

export function AgentCard({ agent, statusText }: AgentCardProps) {
  return (
    <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {/* Agent Photo */}
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-[#86EFAC] shadow-md bg-[#DCFCE7]">
            <Image
              src={agent.photoUrl || "/images/indian_farmer_portrait.jpg"}
              alt={agent.name}
              fill
              className="object-cover"
              sizes="64px"
            />
            <div className="absolute bottom-0 right-0 rounded-tl-lg bg-[#16A34A] p-0.5 text-white">
              <CheckCircle2 size={12} />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-black text-[#1F2937] sm:text-lg">
                {agent.name}
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2 py-0.5 text-xs font-black text-[#B45309] border border-[#FDE68A]">
                ★ {agent.rating}
              </span>
            </div>

            <p className="mt-0.5 text-xs font-semibold text-[#6B7280]">
              {agent.vehicleName || "Electric Field Scooter"} •{" "}
              <span className="font-mono text-[#1F2937]">
                {agent.vehicleNumber || "UP 15 EK 9420"}
              </span>
            </p>

            <div className="mt-1 flex items-center gap-1.5 text-[11px] font-bold text-[#16A34A]">
              <ShieldCheck size={14} />
              <span>Useme Verified & Background Checked</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <a
            href={`tel:${agent.phone}`}
            className="flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-xl bg-[#22C55E] px-4 py-2.5 text-xs font-black text-white hover:bg-[#16A34A] shadow-md shadow-[#22C55E]/20 transition-all"
          >
            <Phone size={14} />
            <span>Call</span>
          </a>
          <a
            href={`https://wa.me/${agent.phone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-2.5 text-xs font-bold text-[#1F2937] hover:bg-[#F3F1ED] transition-all"
          >
            <Smartphone size={14} className="text-[#16A34A]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {statusText && (
        <div className="mt-3.5 border-t border-[#F3F1ED] pt-2.5 flex items-center justify-between text-xs">
          <span className="font-bold text-[#6B7280]">Status:</span>
          <span className="font-extrabold text-[#16A34A]">{statusText}</span>
        </div>
      )}
    </div>
  );
}
