import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "default" | "large" | "small";
  isLoading?: boolean;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      isLoading = false,
      fullWidth = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-xl font-bold transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98]";

    const variants = {
      primary:
        "bg-[#22C55E] text-white border-none focus-visible:ring-[#22C55E] shadow-sm disabled:bg-[#22C55E]/70 disabled:text-white disabled:cursor-not-allowed",
      secondary:
        "bg-[#F3F1ED] text-[#1F2937] border border-[#E5E4E0] focus-visible:ring-[#22C55E] shadow-xs disabled:opacity-60",
      outline:
        "border-2 border-[#22C55E] text-[#166534] bg-white focus-visible:ring-[#22C55E] disabled:opacity-60",
      ghost:
        "text-[#1F2937] hover:bg-[#E5E4E0]/60 focus-visible:ring-[#22C55E]",
    };

    const sizes = {
      small: "px-3.5 py-2 text-xs min-h-[38px] rounded-xl font-bold",
      default: "px-4 py-2.5 text-sm min-h-[44px] rounded-xl font-bold",
      large: "px-6 py-3.5 text-base min-h-[50px] rounded-xl font-bold",
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <span className="mr-2 inline-block h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        <span className="inline-flex items-center justify-center">{children}</span>
      </button>
    );
  }
);

Button.displayName = "Button";
