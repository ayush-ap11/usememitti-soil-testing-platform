"use client";

import { useState } from "react";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/i18n/client";

export interface ProfileData {
  name: string;
  village: string;
  district: string;
  state: string;
  preferredLanguage: "en" | "hi";
}

export function ProfileStep({
  initial,
  onNext,
}: {
  initial: ProfileData;
  onNext: (data: ProfileData) => void;
}) {
  const { t } = useLanguage();
  const [data, setData] = useState<ProfileData>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof ProfileData, string>>>({});

  function validate(): boolean {
    const next: typeof errors = {};
    if (!data.name.trim()) next.name = "Name is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onNext(data);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#22C55E]">
          <User size={40} strokeWidth={2} />
        </div>
        <h1 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">
          {t.onboarding.title}
        </h1>
        <p className="mt-2 text-base text-[#6B7280]">{t.onboarding.stepProfile}</p>
      </div>

      <Input
        label={t.onboarding.nameLabel}
        placeholder={t.onboarding.namePlaceholder}
        value={data.name}
        onChange={(e) => setData({ ...data, name: e.target.value })}
        error={errors.name}
        autoComplete="name"
      />

      <Input
        label={t.onboarding.villageLabel}
        placeholder={t.onboarding.villagePlaceholder}
        value={data.village}
        onChange={(e) => setData({ ...data, village: e.target.value })}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label={t.onboarding.districtLabel}
          placeholder={t.onboarding.districtPlaceholder}
          value={data.district}
          onChange={(e) => setData({ ...data, district: e.target.value })}
        />
        <Input
          label={t.onboarding.stateLabel}
          placeholder={t.onboarding.statePlaceholder}
          value={data.state}
          onChange={(e) => setData({ ...data, state: e.target.value })}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-[#1F2937]">
          {t.onboarding.languageLabel}
        </label>
        <select
          value={data.preferredLanguage}
          onChange={(e) =>
            setData({ ...data, preferredLanguage: e.target.value as "en" | "hi" })
          }
          className="w-full rounded-xl border-2 border-[#E5E4E0] bg-white px-4 py-3 text-base text-[#1F2937] outline-none transition-all duration-200 focus:border-[#22C55E] focus:shadow-sm min-h-[48px]"
        >
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>
      </div>

      <Button type="submit" size="large" fullWidth>
        {t.nav.next}
      </Button>
    </form>
  );
}
