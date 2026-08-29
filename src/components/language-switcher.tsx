"use client";

import { LANGUAGES, type LanguageCode } from "@/lib/i18n/translations";
import { useLanguage } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "compact";
}) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border-2 border-[#E5E4E0] bg-white p-1",
        className
      )}
      role="group"
      aria-label="Select language"
    >
      {LANGUAGES.map((language) => {
        const active = lang === language.code;
        return (
          <button
            key={language.code}
            type="button"
            onClick={() => setLang(language.code as LanguageCode)}
            className={cn(
              "rounded-full px-3 py-1.5 text-sm font-semibold transition-all duration-200",
              variant === "compact" && "px-2.5 py-1 text-xs",
              active
                ? "bg-[#22C55E] text-white shadow-sm"
                : "text-[#6B7280] hover:bg-[#F3F1ED] hover:text-[#1F2937]"
            )}
            aria-pressed={active}
          >
            {language.label}
          </button>
        );
      })}
    </div>
  );
}
