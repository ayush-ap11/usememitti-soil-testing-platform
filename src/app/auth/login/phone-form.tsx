"use client";

import { useState } from "react";
import { Smartphone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/i18n/client";
import { isValidIndianMobile } from "@/lib/validation";

export function PhoneForm({
  onSent,
}: {
  onSent: (phone: string, otp: string) => void;
}) {
  const { t } = useLanguage();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const digits = phone.replace(/\D/g, "");
  const isValid = isValidIndianMobile(digits);

  function handleChange(value: string) {
    const cleaned = value.replace(/\D/g, "").slice(0, 10);
    setPhone(cleaned);
    if (error && isValidIndianMobile(cleaned)) {
      setError("");
    }
  }

  function handleBlur() {
    if (phone && !isValidIndianMobile(phone)) {
      setError(t.auth.invalidPhone);
    }
  }

  function handleDemoFill() {
    setPhone("9876543210");
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!isValidIndianMobile(phone)) {
      setError(t.auth.invalidPhone);
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    onSent(phone, "");
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-col items-center text-center">
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#22C55E]">
          <Smartphone size={32} strokeWidth={2.5} />
        </div>
        <h1 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">
          {t.auth.title}
        </h1>
        <p className="mt-1 text-xs text-[#6B7280]">{t.auth.subtitle}</p>
      </div>

      {/* Demo Credentials Pill */}
      <div
        onClick={handleDemoFill}
        className="cursor-pointer rounded-2xl bg-[#FEF3C7] p-3 text-xs border border-[#FDE68A] text-[#92400E] flex items-center justify-between hover:bg-[#FDE68A]"
      >
        <span className="font-bold">{t.auth.demoCredentials}</span>
        <span className="font-mono font-black text-[#B45309]">9876543210</span>
      </div>

      <Input
        label={t.auth.phoneLabel}
        type="tel"
        inputMode="numeric"
        placeholder={t.auth.phonePlaceholder}
        value={phone}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={handleBlur}
        error={error}
        autoComplete="tel"
        maxLength={10}
      />

      <Button
        type="submit"
        size="large"
        fullWidth
        isLoading={loading}
        className="bg-[#22C55E] text-white font-extrabold shadow-md shadow-[#22C55E]/20"
      >
        {t.auth.sendOtp}
      </Button>
    </form>
  );
}
