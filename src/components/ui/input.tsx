import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helper, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label ? (
          <label
            htmlFor={inputId}
            className="mb-2 block text-sm font-semibold text-[#1F2937]"
          >
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full rounded-xl border-2 bg-white px-4 py-3 text-base text-[#1F2937] outline-none transition-all duration-200 placeholder:text-[#9CA3AF]",
            "min-h-[48px] focus:border-[#22C55E] focus:ring-0 focus:shadow-sm",
            error
              ? "border-[#EF4444] focus:border-[#EF4444]"
              : "border-[#E5E4E0] hover:border-[#D1D0CC]",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="mt-2 text-sm font-semibold text-[#EF4444]">{error}</p>
        ) : helper ? (
          <p className="mt-2 text-sm text-[#6B7280]">{helper}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
