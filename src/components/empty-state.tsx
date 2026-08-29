import { type LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#E5E4E0] bg-white px-6 py-10 text-center shadow-sm">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#22C55E]">
        <Icon size={28} strokeWidth={2.5} />
      </div>
      <p className="text-base font-bold text-[#1F2937]">{title}</p>
      {description ? (
        <p className="mt-1 text-sm text-[#6B7280]">{description}</p>
      ) : null}
    </div>
  );
}
