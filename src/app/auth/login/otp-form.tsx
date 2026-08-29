"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/client";

const DEMO_CODE = "1234";

export function OtpForm({
  phone,
  initialCode,
  onBack,
  onVerified,
}: {
  phone: string;
  initialCode: string;
  onBack: () => void;
  onVerified: (isNew: boolean) => void;
}) {
  const { t } = useLanguage();
  const [otp, setOtp] = useState(initialCode || "1234");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (otp.trim().length !== 4) {
      setError(t.auth.invalidOtp);
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 400));

    if (otp.trim() !== DEMO_CODE) {
      setError(t.errors.generic);
      setLoading(false);
      return;
    }

    onVerified(true);
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-col items-center text-center">
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#F59E0B]">
          <Lock size={32} strokeWidth={2.5} />
        </div>
        <h1 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">
          {t.auth.otpLabel}
        </h1>
        <p className="mt-1 text-xs text-[#6B7280]">
          {t.auth.otpSent} {phone}
        </p>
        <p className="mt-2 rounded-xl bg-[#FEF3C7] px-3.5 py-1.5 text-xs font-bold text-[#92400E] border border-[#FDE68A]">
          Demo OTP: <strong>1234</strong>
        </p>
      </div>

      <div>
        <label
          htmlFor="otp"
          className="mb-1.5 block text-xs font-bold text-[#374151]"
        >
          {t.auth.otpLabel}
        </label>
        <input
          ref={inputRef}
          id="otp"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={4}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
          placeholder="1234"
          className="w-full rounded-xl border-2 border-[#E5E4E0] bg-white px-4 py-3 text-center text-2xl font-bold tracking-[0.5em] text-[#1F2937] outline-none transition-all duration-200 focus:border-[#22C55E] min-h-[50px]"
        />
        {error ? (
          <p className="mt-2 text-xs font-bold text-[#EF4444]">{error}</p>
        ) : null}
      </div>

      <Button
        type="submit"
        size="large"
        fullWidth
        isLoading={loading}
        className="bg-[#22C55E] text-white font-extrabold shadow-md shadow-[#22C55E]/20"
      >
        {t.auth.verifyOtp}
      </Button>

      <button
        type="button"
        onClick={onBack}
        className="flex items-center justify-center gap-1.5 w-full text-center text-xs font-bold text-[#6B7280] hover:text-[#1F2937] transition-colors py-2"
      >
        <ArrowLeft size={14} />
        <span>{t.nav.back}</span>
      </button>
    </form>
  );
}
