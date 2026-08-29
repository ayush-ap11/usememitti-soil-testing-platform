"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Beaker,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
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
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col justify-between">
      <header className="sticky top-0 z-30 border-b border-[#E5E4E0] bg-white/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#22C55E] to-[#16A34A] text-white shadow-md shadow-[#22C55E]/20">
              <Sprout size={24} strokeWidth={2.5} />
            </div>
            <div>
              <span className="text-xl font-black text-[#1F2937] tracking-tight">
                {t.app.name}
              </span>
              <span className="hidden sm:inline-block ml-2 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-black uppercase text-[#16A34A]">
                Agri Soil Health
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher variant="compact" />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section with Indian Farmer Image */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#16A34A] via-[#15803D] to-[#14532D] px-4 py-12 text-white sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="text-center lg:col-span-7 lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold text-[#DCFCE7] backdrop-blur-md mb-4">
                  <ShieldCheck size={16} className="text-[#86EFAC]" />
                  <span>ICAR-Standard Digital Soil Diagnostics</span>
                </div>
                <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl sm:leading-tight">
                  {t.app.tagline}
                </h1>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-[#DCFCE7] sm:text-base lg:justify-start">
                  <span className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg">
                    <ClipboardCheck size={16} />
                    {t.landing.step1}
                  </span>
                  <ArrowRight size={16} className="text-[#86EFAC] hidden sm:inline" />
                  <span className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg">
                    <Tractor size={16} />
                    {t.landing.step2}
                  </span>
                  <ArrowRight size={16} className="text-[#86EFAC] hidden sm:inline" />
                  <span className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg">
                    <MapPin size={16} />
                    {t.landing.step3}
                  </span>
                </div>

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
                  <Link href="/auth/login" className="w-full sm:w-auto">
                    <Button size="large" fullWidth className="bg-white text-[#16A34A] hover:bg-[#F0FDF4] font-black shadow-lg shadow-black/10 transition-all hover:scale-[1.02]">
                      <Sprout size={18} className="mr-2" />
                      <span>{t.landing.ctaBook}</span>
                    </Button>
                  </Link>
                  <Link href="/auth/login" className="w-full sm:w-auto">
                    <Button
                      size="large"
                      variant="outline"
                      fullWidth
                      className="border-2 border-white/80 bg-white/10 text-white hover:bg-white hover:text-[#16A34A] font-bold backdrop-blur-xs transition-all"
                    >
                      <span>{t.nav.login}</span>
                      <ArrowRight size={16} className="ml-1.5" />
                    </Button>
                  </Link>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-6 text-left">
                  <div>
                    <p className="text-xl font-black text-white sm:text-2xl">48 Hrs</p>
                    <p className="text-xs text-[#DCFCE7]">Rapid Lab Turnaround</p>
                  </div>
                  <div>
                    <p className="text-xl font-black text-white sm:text-2xl">100%</p>
                    <p className="text-xs text-[#DCFCE7]">GPS Geo-Tagged</p>
                  </div>
                  <div>
                    <p className="text-xl font-black text-white sm:text-2xl">Vernacular</p>
                    <p className="text-xs text-[#DCFCE7]">Hindi & English</p>
                  </div>
                </div>
              </div>

              {/* Farmer Image Card */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-md overflow-hidden rounded-3xl border-4 border-white/20 bg-white shadow-2xl shadow-black/20">
                  <div className="relative aspect-4/3 w-full sm:aspect-16/10">
                    <Image
                      src="/images/hero_indian_farmer.jpg"
                      alt="Indian farmer with healthy crops"
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    />
                  </div>
                  <div className="bg-white p-4 text-[#1F2937]">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A]">
                        <CheckCircle2 size={22} />
                      </div>
                      <div>
                        <p className="text-xs font-extrabold uppercase text-[#16A34A] tracking-wider">
                          Certified Farm Care
                        </p>
                        <p className="text-sm font-bold text-[#1F2937]">
                          Trusted by 10,000+ Farmers across North India
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold text-[#15803D] uppercase tracking-wider mb-2">
              <Sparkles size={14} />
              Simple 3-Step Process
            </span>
            <h2 className="text-2xl font-black text-[#1F2937] sm:text-3xl">
              {t.landing.howItWorks}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: ClipboardCheck, stepNum: "01", label: t.landing.step1, desc: "Select plot & book an on-site testing slot in 60 seconds." },
              { icon: Tractor, stepNum: "02", label: t.landing.step2, desc: "Certified field agent arrives with GPS probe for depth core sampling." },
              { icon: MapPin, stepNum: "03", label: t.landing.step3, desc: "Receive digital card with nutrient dosages in Hindi & English." },
            ].map((step, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-3xl border border-[#E5E4E0] bg-white p-6 shadow-md shadow-[#000000]/5 transition-all duration-200 hover:-translate-y-1 hover:border-[#22C55E]/40 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#16A34A] transition-transform duration-200 group-hover:scale-110">
                      <step.icon size={26} strokeWidth={2.5} />
                    </div>
                    <span className="text-xs font-black text-[#9CA3AF]">STEP {step.stepNum}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#1F2937]">{step.label}</h3>
                  <p className="mt-2 text-xs text-[#6B7280] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Packages */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-extrabold text-[#B45309] uppercase tracking-wider mb-2">
              <Beaker size={14} />
              Transparent Pricing
            </span>
            <h2 className="text-2xl font-black text-[#1F2937] sm:text-3xl">
              {t.landing.packagesTitle}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <div
                key={pkg.key}
                className="flex flex-col justify-between rounded-3xl border border-[#E5E4E0] bg-white p-6 shadow-md shadow-[#000000]/5 transition-all duration-200 hover:-translate-y-1 hover:border-[#22C55E]/40 hover:shadow-xl"
              >
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#D97706]">
                    <pkg.icon size={24} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-base font-bold text-[#1F2937]">{pkg.title}</h3>
                  <p className="mt-1 text-2xl font-black text-[#16A34A]">
                    {pkg.price}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-[#4B5563]">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                          <Check size={11} strokeWidth={3} />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-[#F3F1ED]">
                  <Link href="/auth/login" className="block w-full">
                    <Button size="small" fullWidth className="bg-[#FAF9F6] text-[#1F2937] border border-[#E5E4E0] hover:bg-[#22C55E] hover:text-white hover:border-[#22C55E] font-bold">
                      <span>Select Plan</span>
                      <ArrowRight size={14} className="ml-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E4E0] bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[#6B7280] sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <Sprout size={16} className="text-[#16A34A]" />
            <span className="font-bold text-[#1F2937]">UsemeMitti</span>
            <span>— Precision Soil Testing & Advisory</span>
          </div>
          <p>© {new Date().getFullYear()} UsemeMitti. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
