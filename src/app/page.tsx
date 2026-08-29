"use client";

import Link from "next/link";
import {
  Beaker,
  ClipboardCheck,
  Leaf,
  MapPin,
  Sprout,
  Tractor,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/lib/i18n/client";

export default function LandingPage() {
  const { t } = useLanguage();

  const packages = [
    {
      key: "basic",
      title: t.landing.basic,
      price: "₹499",
      features: ["Nitrogen", "Phosphorus", "Potassium"],
      icon: Beaker,
    },
    {
      key: "comprehensive",
      title: t.landing.comprehensive,
      price: "₹1,299",
      features: ["NPK", "pH", "Organic Carbon", "EC"],
      icon: ClipboardCheck,
    },
    {
      key: "phMicro",
      title: t.landing.phMicro,
      price: "₹999",
      features: ["pH", "Iron", "Zinc", "Manganese", "Boron"],
      icon: Leaf,
    },
    {
      key: "custom",
      title: t.landing.custom,
      price: t.landing.startingAt + " ₹1,999",
      features: ["Tailored parameters", "Multi-depth sampling"],
      icon: Sprout,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <header className="border-b border-[#E5E4E0] bg-white shadow-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#22C55E] text-white shadow-sm">
              <Sprout size={24} strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-[#1F2937]">
              {t.app.name}
            </span>
          </div>
          <LanguageSwitcher variant="compact" />
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-br from-[#22C55E] to-[#16A34A] px-4 py-16 text-white sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl sm:leading-tight">
              {t.app.tagline}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-[#DCFCE7]">
              {t.landing.step1} → {t.landing.step2} → {t.landing.step3}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/auth/login" className="w-full sm:w-auto">
                <Button size="large" fullWidth className="bg-white text-[#16A34A] hover:bg-[#F0FDF4]">
                  {t.landing.ctaBook}
                </Button>
              </Link>
              <Link href="/auth/login" className="w-full sm:w-auto">
                <Button
                  size="large"
                  variant="outline"
                  fullWidth
                  className="border-white text-green-600"
                >
                  {t.nav.login}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-12 sm:py-14">
          <h2 className="mb-6 text-xl font-bold text-[#1F2937] sm:text-2xl">
            {t.landing.howItWorks}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: ClipboardCheck, label: t.landing.step1 },
              { icon: Tractor, label: t.landing.step2 },
              { icon: MapPin, label: t.landing.step3 },
            ].map((step, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-md shadow-[#000000]/5 transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#22C55E]">
                  <step.icon size={24} strokeWidth={2.5} />
                </div>
                <p className="text-base font-bold text-[#1F2937]">{step.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-16 sm:pb-24">
          <h2 className="mb-6 text-xl font-bold text-[#1F2937] sm:text-2xl">
            {t.landing.packagesTitle}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <div
                key={pkg.key}
                className="flex flex-col rounded-2xl border border-[#E5E4E0] bg-white p-6 shadow-md shadow-[#000000]/5 transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#F59E0B]">
                  <pkg.icon size={24} strokeWidth={2.5} />
                </div>
                <h3 className="text-lg font-bold text-[#1F2937]">{pkg.title}</h3>
                <p className="mt-1 text-2xl font-bold text-[#22C55E]">
                  {pkg.price}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#4B5563]">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
