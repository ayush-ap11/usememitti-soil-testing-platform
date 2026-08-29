"use client";

import { Bell } from "lucide-react";

export function NotificationFeed({
  notifications,
}: {
  notifications: { stageId: string; message: string; at: string }[];
}) {
  return (
    <div className="rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm">
      <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-[#1F2937]">
        <Bell size={20} className="text-[#F59E0B]" />
        Updates
      </h3>
      <div className="space-y-4">
        {notifications.map((note, idx) => (
          <div key={idx} className="flex gap-3">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#22C55E]" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#1F2937]">{note.message}</p>
              <p className="text-xs text-[#9CA3AF]">{note.at}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
