"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FarmerHeader } from "@/components/farmer-header";
import { useLanguage } from "@/lib/i18n/client";
import { ProfileStep, type ProfileData } from "./profile-step";
import { PlotStep, type PlotData } from "./plot-step";
import { DEFAULT_CENTER } from "@/components/map-picker";
import { getStoredSession } from "@/lib/auth";
import { addPlot, updateUser } from "@/lib/mock/store";

export default function OnboardingPage() {
  const router = useRouter();
  const { lang, setLang } = useLanguage();
  const [step, setStep] = useState<"profile" | "plot">("profile");
  const [profile, setProfile] = useState<ProfileData>({
    name: "",
    village: "",
    district: "",
    state: "",
    preferredLanguage: lang,
  });
  const [plot, setPlot] = useState<PlotData>({
    name: "",
    lat: DEFAULT_CENTER.lat,
    lng: DEFAULT_CENTER.lng,
    sizeAcres: "",
    cropHistory: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!getStoredSession()) {
      router.replace("/auth/login");
    }
  }, [router]);

  async function handleProfileNext(data: ProfileData) {
    setProfile(data);
    if (data.preferredLanguage !== lang) {
      setLang(data.preferredLanguage);
    }
    setStep("plot");
  }

  async function handlePlotSubmit(data: PlotData) {
    setPlot(data);
    setLoading(true);
    setError("");

    try {
      updateUser({
        name: profile.name,
        village: profile.village || null,
        district: profile.district || null,
        state: profile.state || null,
        preferredLanguage: profile.preferredLanguage,
      });

      addPlot({
        farmerId: 1,
        name: data.name,
        lat: String(data.lat),
        lng: String(data.lng),
        sizeAcres: data.sizeAcres ? String(data.sizeAcres) : null,
        cropHistory: data.cropHistory || null,
      });

      await new Promise((resolve) => setTimeout(resolve, 400));
      router.replace("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6]">
      <FarmerHeader showProfile={false} />
      <main className="mx-auto w-full max-w-md flex-1 px-4 py-6 sm:py-8">
        {error ? (
          <div className="mb-4 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-3 text-sm font-semibold text-[#EF4444]">
            {error}
          </div>
        ) : null}

        <div className="rounded-2xl bg-white p-6 shadow-lg shadow-[#000000]/5 sm:p-8">
          {step === "profile" ? (
            <ProfileStep initial={profile} onNext={handleProfileNext} />
          ) : (
            <PlotStep
              initial={plot}
              onSubmit={handlePlotSubmit}
              isLoading={loading}
            />
          )}
        </div>
      </main>
    </div>
  );
}
