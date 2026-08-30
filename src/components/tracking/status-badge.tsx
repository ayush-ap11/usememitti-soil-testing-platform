"use client";

import { cn } from "@/lib/utils";

export function StatusBadge({
  status,
  label,
}: {
  status: "current" | "completed" | "upcoming";
  label: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold",
        status === "current" && "bg-[#DCFCE7] text-[#16A34A]",
        status === "completed" && "bg-[#F3F1ED] text-[#6B7280]",
        status === "upcoming" && "bg-[#F3F1ED] text-[#9CA3AF]"
      )}
    >
      {status === "current" ? (
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
        </span>
      ) : null}
      <span suppressHydrationWarning>{label}</span>
    </div>
  );
}
