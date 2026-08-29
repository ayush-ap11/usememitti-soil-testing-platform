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
        "inline-flex items-center rounded-full border border-[#E5E4E0] bg-white p-0.5 sm:p-1 shrink-0",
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
              "rounded-full px-2 sm:px-3 py-1 text-xs font-semibold transition-all duration-200",
              variant === "compact" && "px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-xs",
              active
                ? "bg-[#22C55E] text-white shadow-xs"
                : "text-[#6B7280] hover:bg-[#F3F1ED] hover:text-[#1F2937]"
            )}
            aria-pressed={active}
          >
            <span className="sm:hidden">{language.code.toUpperCase()}</span>
            <span className="hidden sm:inline">{language.label}</span>
          </button>
        );
      })}
    </div>
  );
}
