"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  Briefcase,
  ChevronRight,
  FileCheck2,
  Home,
  Layers,
  Plus,
  Radio,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Sprout,
  Store,
  Tractor,
  User,
  Zap,
} from "lucide-react";

import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/lib/i18n/client";
import { getCartTotals, subscribeCart } from "@/lib/mock/cart-store";
import { cn } from "@/lib/utils";

export function FarmerHeader({
  showProfile = true,
}: {
  showProfile?: boolean;
}) {
  const { t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);
  const [portalMenuOpen, setPortalMenuOpen] = useState(false);

  useEffect(() => {
    setCartCount(getCartTotals().itemCount);
    const unsubscribe = subscribeCart(() => {
      setCartCount(getCartTotals().itemCount);
    });
    return unsubscribe;
  }, []);

  const isAgentMode = pathname?.startsWith("/agent");
  const isMarketplaceActive =
    pathname?.startsWith("/marketplace") ||
    pathname?.startsWith("/cart") ||
    pathname?.startsWith("/checkout");
  const isReportsActive = pathname?.startsWith("/reports");
  const isDashboardActive =
    (pathname === "/dashboard" || pathname?.startsWith("/track")) &&
    !isReportsActive &&
    !isMarketplaceActive;

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E4E0] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href={isAgentMode ? "/agent" : "/dashboard"} className="flex items-center gap-2.5 sm:gap-3 focus:outline-none shrink-0">
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#22C55E] text-white shadow-sm">
            <Sprout size={22} strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-base sm:text-lg font-black leading-tight text-[#1F2937]">
              {t.app.name}
            </p>
            <p className="text-[10px] font-bold text-[#16A34A] uppercase tracking-wider">
              {isAgentMode ? "Field Agent Portal" : "Farmer Soil Care"}
            </p>
          </div>
        </Link>

        {/* Navigation Tabs - Role-Bifurcated */}
        {isAgentMode ? (
          /* FIELD AGENT SPECIFIC NAV */
          <nav className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/agent"
              className="flex items-center gap-1.5 rounded-xl bg-[#DCFCE7] px-3.5 py-1.5 text-xs font-bold text-[#16A34A] sm:text-sm"
            >
              <Briefcase size={15} />
              <span>Job Queue</span>
            </Link>
          </nav>
        ) : (
          /* FARMER SPECIFIC NAV */
          <nav className="flex items-center gap-1 sm:gap-1.5 md:gap-2">
            <Link
              href="/dashboard"
              className={cn(
                "rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-bold transition-all sm:text-sm",
                isDashboardActive
                  ? "bg-[#DCFCE7] text-[#16A34A]"
                  : "text-[#4B5563] hover:bg-[#F3F1ED]"
              )}
            >
              Dashboard
            </Link>

            <Link
              href="/reports"
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-bold transition-all sm:text-sm",
                isReportsActive
                  ? "bg-[#DCFCE7] text-[#16A34A]"
                  : "text-[#4B5563] hover:bg-[#F3F1ED]"
              )}
            >
              <FileCheck2 size={15} />
              <span className="hidden sm:inline">My Reports</span>
            </Link>

            <Link
              href="/marketplace"
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-bold transition-all sm:text-sm",
                isMarketplaceActive
                  ? "bg-[#DCFCE7] text-[#16A34A]"
                  : "text-[#4B5563] hover:bg-[#F3F1ED]"
              )}
            >
              <Store size={15} />
              <span>Marketplace</span>
            </Link>
          </nav>
        )}

        {/* Right Tools: Cart, Language, Role Switcher Menu, Profile */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Role Portal Switcher Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setPortalMenuOpen(!portalMenuOpen)}
              className="flex items-center gap-1.5 rounded-full bg-white border border-[#E5E4E0] px-2.5 sm:px-3 py-1 text-xs font-bold text-[#4B5563] shadow-xs hover:bg-[#FAF9F6] transition-all"
            >
              <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
              <span className="hidden sm:inline">{isAgentMode ? "Agent Mode" : "Farmer Mode"}</span>
              <ChevronRight size={13} className="text-[#9CA3AF]" />

            </button>

            {portalMenuOpen && (
              <div
                className="absolute right-0 top-9 z-50 w-52 rounded-2xl border border-[#E5E4E0] bg-white p-2 shadow-xl animate-in fade-in"
                onClick={() => setPortalMenuOpen(false)}
              >
                <div className="px-2 py-1.5 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider">
                  Role View Selection
                </div>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-bold text-[#1F2937] hover:bg-[#FAF9F6]"
                >
                  <Home size={15} className="text-[#22C55E]" />
                  <div>
                    <p className="leading-tight">Farmer Portal</p>
                    <p className="text-[10px] font-medium text-[#6B7280]">Book test & view reports</p>
                  </div>
                </Link>
                <Link
                  href="/agent"
                  className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-bold text-[#1F2937] hover:bg-[#FAF9F6]"
                >
                  <Briefcase size={15} className="text-[#0284C7]" />
                  <div>
                    <p className="leading-tight">Field Agent App</p>
                    <p className="text-[10px] font-medium text-[#6B7280]">Sampling job queue</p>
                  </div>
                </Link>
                <div className="my-1 border-t border-[#F3F1ED]" />
                <Link
                  href="/admin"
                  className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-bold text-[#1F2937] hover:bg-[#FAF9F6]"
                >
                  <Zap size={15} className="text-[#D97706]" />
                  <div>
                    <p className="leading-tight">Admin Operations</p>
                    <p className="text-[10px] font-medium text-[#6B7280]">Central dispatch & labs</p>
                  </div>
                </Link>
              </div>
            )}
          </div>

          {/* Cart Counter (Only for Farmer) */}
          {!isAgentMode && (
            <Link href="/cart">
              <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#E5E4E0] bg-white text-[#1F2937] shadow-xs transition-all hover:bg-[#FAF9F6] active:scale-95">
                <ShoppingCart size={17} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#EF4444] text-[10px] font-black text-white shadow-xs">
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>
          )}

          <LanguageSwitcher variant="compact" />

          {showProfile ? (
            <button
              type="button"
              onClick={() => router.push(isAgentMode ? "/agent" : "/dashboard")}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#E5E4E0] text-[#1F2937] transition-all duration-200 hover:bg-[#D1D0CC] active:scale-95"
              aria-label={t.nav.dashboard}
            >
              <User size={18} strokeWidth={2.5} />
            </button>
          ) : null}
        </div>
      </div>
    </header>
  );
}
