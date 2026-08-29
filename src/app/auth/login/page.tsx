"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { PhoneForm } from "./phone-form";
import { OtpForm } from "./otp-form";
import { FarmerHeader } from "@/components/farmer-header";
import { getStoredSession, setStoredSession } from "@/lib/auth";
import { getUser } from "@/lib/mock/store";
import { useLanguage } from "@/lib/i18n/client";
import { CheckCircle2, Smartphone, Sprout, Star, Zap } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (getStoredSession()) {
      router.replace("/dashboard");
    }
  }, [router]);

  function handleSent(receivedPhone: string) {
    setPhone(receivedPhone);
    setStep("otp");
  }

  function handleVerified() {
    const user = getUser();
    setStoredSession({
      id: user.id,
      phone: `+91${phone.replace(/\D/g, "")}`,
      name: user.name,
      role: user.role,
      preferredLanguage: user.preferredLanguage,
    });
    router.replace("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col justify-between">
      <FarmerHeader showProfile={false} />

      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-12 flex-1 flex items-center justify-center">
        <div className="w-full grid gap-8 lg:grid-cols-12 items-center">
          {/* Left Brand Panel on Desktop */}
          <div className="hidden lg:flex lg:col-span-6 flex-col justify-center space-y-6 pr-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-3.5 py-1.5 text-xs font-black text-[#16A34A] w-fit">
              <Sprout size={14} />
              <span>Certified Soil Diagnostics</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight text-[#1F2937] leading-tight xl:text-4xl">
              {t.auth.tagline}
            </h2>
            <p className="text-base text-[#6B7280]">
              {t.auth.subhead}
            </p>

            {/* Farmer Trust Mini Banner */}
            <div className="flex items-center gap-4 rounded-2xl border border-[#E5E4E0] bg-white p-3.5 shadow-sm">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#DCFCE7]">
                <Image
                  src="/images/indian_farmer_portrait.jpg"
                  alt="Farmer"
                  fill
                  className="object-cover"
                  sizes="60px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1 text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="currentColor" />
                  ))}
                  <span className="ml-1 text-xs font-bold text-[#1F2937]">4.9/5</span>
                </div>
                <p className="text-xs text-[#4B5563] mt-0.5 line-clamp-1 font-medium">
                  &ldquo;Saved ₹4,500 on excess fertilizer per acre in Meerut.&rdquo;
                </p>
                <p className="text-[11px] font-bold text-[#16A34A]">— Ramesh Tyagi, Meerut</p>
              </div>
            </div>

            <div className="space-y-4 pt-1">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A] font-bold">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1F2937]">{t.auth.feature1Title}</h3>
                  <p className="text-xs text-[#6B7280]">{t.auth.feature1Desc}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706] font-bold">
                  <Zap size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1F2937]">{t.auth.feature2Title}</h3>
                  <p className="text-xs text-[#6B7280]">{t.auth.feature2Desc}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E0E7FF] text-[#4F46E5] font-bold">
                  <Smartphone size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1F2937]">{t.auth.feature3Title}</h3>
                  <p className="text-xs text-[#6B7280]">{t.auth.feature3Desc}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Login / OTP Card */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl shadow-[#000000]/5 border border-[#E5E4E0] sm:p-8">
              {step === "phone" ? (
                <PhoneForm onSent={handleSent} />
              ) : (
                <OtpForm
                  phone={phone}
                  initialCode=""
                  onBack={() => setStep("phone")}
                  onVerified={handleVerified}
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
