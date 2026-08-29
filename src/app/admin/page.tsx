"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Home,
  Landmark,
  Layers,
  MapPin,

  Menu,
  Package,
  Radio,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Store,
  Tag,
  TestTube,
  Tractor,
  TrendingUp,
  Truck,
  User,
  Users,
  X,
  Zap,
} from "lucide-react";
import { OrdersSection } from "@/components/admin/orders-section";
import { AgentsSection } from "@/components/admin/agents-section";
import { LabQueueSection } from "@/components/admin/lab-queue-section";
import { ReportsSection } from "@/components/admin/reports-section";
import { MarketplaceSection } from "@/components/admin/marketplace-section";
import { AdsSection } from "@/components/admin/ads-section";
import { FarmersSection } from "@/components/admin/farmers-section";
import { AnalyticsSection } from "@/components/admin/analytics-section";
import { Button } from "@/components/ui/button";

export type AdminTab =
  | "orders"
  | "agents"
  | "lab"
  | "reports"
  | "marketplace"
  | "ads"
  | "farmers"
  | "analytics";

const ADMIN_NAV_ITEMS: { id: AdminTab; label: string; icon: any; badge?: string }[] = [
  { id: "orders", label: "Orders", icon: Package, badge: "3 New" },
  { id: "agents", label: "Agent Dispatch", icon: Users, badge: "4 Active" },
  { id: "lab", label: "Lab Processing Queue", icon: TestTube, badge: "3 Tubes" },
  { id: "reports", label: "Report Management", icon: FileCheck2 },
  { id: "marketplace", label: "Marketplace Sourcing", icon: Store },
  { id: "ads", label: "Ads & Cross-Promotions", icon: Radio },
  { id: "farmers", label: "Farmers & Plots", icon: Tractor },
  { id: "analytics", label: "Analytics & Deficiencies", icon: BarChart3 },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("orders");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [adminEmail, setAdminEmail] = useState("admin@usememitti.com");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isAuth = localStorage.getItem("usememitti_admin_auth");
      const email = localStorage.getItem("usememitti_admin_email");
      if (email) setAdminEmail(email);
      // Auto-set demo auth for testing convenience or allow seamless access
      if (!isAuth) {
        localStorage.setItem("usememitti_admin_auth", "true");
        localStorage.setItem("usememitti_admin_email", "admin@usememitti.com");
      }
    }
  }, [router]);

  function handleLogout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("usememitti_admin_auth");
    }
    router.push("/admin/login");
  }

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] text-[#1F2937] antialiased">
      {/* --- DESKTOP PERSISTENT LEFT SIDEBAR (LIGHT THEME) --- */}
      <aside className="hidden lg:flex w-64 flex-col justify-between border-r border-[#E5E4E0] bg-white p-4 shrink-0 shadow-xs">
        <div>
          {/* Brand header */}
          <div className="flex items-center gap-3 px-2 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#22C55E] text-white shadow-md shadow-[#22C55E]/20">
              <Sprout size={22} strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-black text-sm tracking-tight text-[#1F2937]">
                UsemeMitti
              </p>
              <p className="text-[10px] font-bold text-[#16A34A] uppercase tracking-wider">
                Ops Operations Core
              </p>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="mt-6 space-y-1">
            {ADMIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[#DCFCE7] text-[#16A34A] shadow-xs border border-[#86EFAC]/60"
                      : "text-[#4B5563] hover:bg-[#F3F1ED] hover:text-[#1F2937]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      size={16}
                      className={isActive ? "text-[#16A34A]" : "text-[#6B7280]"}
                    />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        isActive
                          ? "bg-[#16A34A] text-white"
                          : "bg-[#F3F1ED] text-[#6B7280]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Role Switcher & Profile */}
        <div className="border-t border-[#E5E4E0] pt-4 px-2 space-y-3">
          <div className="rounded-2xl border border-[#E5E4E0] bg-[#FAF9F6] p-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">
                Platform Switcher
              </span>
              <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
            </div>

            <div className="mt-2.5 flex flex-col gap-1.5 text-xs">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 rounded-xl bg-white border border-[#E5E4E0] px-2.5 py-1.5 font-bold text-[#374151] transition-colors hover:bg-[#F3F1ED] hover:text-[#1F2937]"
              >
                <Home size={13} className="text-[#22C55E]" />
                <span>Farmer App</span>
              </Link>
              <Link
                href="/agent"
                className="flex items-center gap-2 rounded-xl bg-white border border-[#E5E4E0] px-2.5 py-1.5 font-bold text-[#374151] transition-colors hover:bg-[#F3F1ED] hover:text-[#1F2937]"
              >
                <Briefcase size={13} className="text-[#0284C7]" />
                <span>Field Agent App</span>
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] py-2 text-xs font-bold text-[#DC2626] transition-colors hover:bg-[#FEE2E2]"
          >
            <ArrowRight size={14} />
            <span>Admin Sign Out</span>
          </button>

        </div>
      </aside>

      {/* --- MOBILE DRAWER BACKDROP (LIGHT THEME) --- */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div
            className="w-72 bg-white p-5 flex flex-col justify-between border-r border-[#E5E4E0] h-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#22C55E] text-white font-black">
                    <Sprout size={18} />
                  </div>
                  <span className="font-mono text-xs font-black text-[#1F2937]">
                    USEMEMITTI OPS
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="rounded-lg p-1 text-[#6B7280] hover:text-[#1F2937]"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="mt-6 space-y-1">
                {ADMIN_NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileDrawerOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold ${
                        isActive
                          ? "bg-[#DCFCE7] text-[#16A34A]"
                          : "text-[#4B5563] hover:bg-[#F3F1ED]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="rounded-full bg-[#F3F1ED] px-2 py-0.5 text-[10px] text-[#6B7280]">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-[#E5E4E0] pt-4 space-y-2">
              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#F3F1ED] py-2.5 text-xs font-bold text-[#1F2937]"
              >
                <span>Return to Farmer App</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* --- MAIN OPERATIONS VIEWPORT (LIGHT THEME) --- */}
      <div className="flex flex-1 flex-col overflow-y-auto">
        {/* --- TOP OPS BAR WITH PRIMARY ACTION METRIC --- */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-[#E5E4E0] bg-white/95 px-4 sm:px-6 backdrop-blur-md">
          <div className="flex items-center gap-3">
            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] text-[#4B5563] hover:bg-[#F3F1ED] lg:hidden"
            >
              <Menu size={18} />
            </button>

            {/* SINGLE MOST IMPORTANT NUMBER FOR OPS (Top-Left Highlighted Metric) */}
            <div className="flex items-center gap-2 rounded-full bg-[#FEF3C7] px-3.5 py-1 text-xs font-bold text-[#92400E] border border-[#FCD34D] shadow-xs">
              <Zap size={14} className="text-[#D97706] fill-[#D97706]" />
              <span>
                <strong>3 Orders</strong> Needing Agent Assignment Today
              </span>
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Quick Switch to Farmer */}
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-3 py-1.5 text-xs font-bold text-[#4B5563] hover:bg-[#F3F1ED] hover:text-[#1F2937]"
            >
              <Home size={13} className="text-[#22C55E]" />
              <span>Farmer App</span>
            </Link>

            {/* Admin Avatar */}
            <div className="flex items-center gap-2 rounded-xl bg-[#FAF9F6] p-1.5 border border-[#E5E4E0]">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#16A34A] font-black text-xs">
                OP
              </div>
              <span className="hidden sm:inline text-xs font-bold text-[#374151] pr-1">
                {adminEmail.split("@")[0]} (Lead)
              </span>
            </div>
          </div>
        </header>

        {/* --- DYNAMIC SECTION CONTENT --- */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* Section Breadcrumb & Title */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#16A34A] uppercase tracking-wider">
                <span>Operations Module</span>
                <span className="text-[#9CA3AF]">/</span>
                <span className="capitalize text-[#6B7280]">{activeTab}</span>
              </div>
              <h1 className="mt-1 text-2xl font-black text-[#1F2937] sm:text-3xl capitalize">
                {ADMIN_NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </h1>
            </div>
          </div>

          {/* Section Renderers */}
          {activeTab === "orders" && <OrdersSection />}
          {activeTab === "agents" && <AgentsSection />}
          {activeTab === "lab" && <LabQueueSection />}
          {activeTab === "reports" && <ReportsSection />}
          {activeTab === "marketplace" && <MarketplaceSection />}
          {activeTab === "ads" && <AdsSection />}
          {activeTab === "farmers" && <FarmersSection />}
          {activeTab === "analytics" && <AnalyticsSection />}
        </main>
      </div>
    </div>
  );
}
