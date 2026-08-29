"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Sparkles,
  Sprout,
  User,
  UserCheck,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@usememitti.com");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const adminAuth = localStorage.getItem("usememitti_admin_auth");
      if (adminAuth === "true") {
        router.replace("/admin");
      }
    }
  }, [router]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both administrator email and password");
      return;
    }

    setLoading(true);
    await new Promise((res) => setTimeout(res, 600));

    if (email === "admin@usememitti.com" && password === "admin123") {
      if (typeof window !== "undefined") {
        localStorage.setItem("usememitti_admin_auth", "true");
        localStorage.setItem("usememitti_admin_email", email);
      }
      router.replace("/admin");
    } else {
      setError("Invalid administrator credentials. Use demo credentials provided below.");
    }
    setLoading(false);
  }

  function handleDemoFill() {
    setEmail("admin@usememitti.com");
    setPassword("admin123");
    setError("");
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col justify-between">
      {/* Top Simple Header */}
      <header className="border-b border-[#E5E4E0] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#22C55E] text-white shadow-xs">
              <Sprout size={22} strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-base font-black leading-tight text-[#1F2937]">
                UsemeMitti
              </p>
              <p className="text-[10px] font-bold text-[#16A34A] uppercase tracking-wider">
                Ops Operations Core
              </p>
            </div>
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B7280] hover:text-[#1F2937]"
          >
            <ArrowLeft size={14} />
            <span>Back to Farmer Portal</span>
          </Link>
        </div>
      </header>

      {/* Main Login Card */}
      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-12 flex-1 flex items-center justify-center">
        <div className="w-full grid gap-8 lg:grid-cols-12 items-center">
          {/* Left Brand Panel on Desktop */}
          <div className="hidden lg:flex lg:col-span-6 flex-col justify-center space-y-6 pr-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-3.5 py-1.5 text-xs font-black text-[#16A34A] w-fit">
              <ShieldCheck size={14} />
              <span>Platform Administration</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-[#1F2937] leading-tight xl:text-4xl">
              Centralized Ops & <br />
              <span className="text-[#22C55E]">Laboratory Dispatch.</span>
            </h1>
            <p className="text-base text-[#6B7280]">
              Manage live farmer test orders, field agent sample collection logistics, NABL lab processing queues, marketplace sourcing vendors, and regional deficiency analytics.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A]">
                  <Zap size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1F2937]">Instant Agent Auto-Dispatch</h3>
                  <p className="text-xs text-[#6B7280]">Assign orders based on proximity and agent capacity</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
                  <UserCheck size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1F2937]">Full Custody Verification</h3>
                  <p className="text-xs text-[#6B7280]">GPS timestamps, digital barcodes, and lab sign-offs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Login Card */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl shadow-[#000000]/5 border border-[#E5E4E0] sm:p-8">
              <div className="mb-6 text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#16A34A] shadow-xs">
                  <ShieldCheck size={28} strokeWidth={2.5} />
                </div>
                <h2 className="text-2xl font-black text-[#1F2937]">
                  Administrator Login
                </h2>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Enter your ops credentials to access the management portal
                </p>
              </div>

              {/* Demo Fill Helper Pill */}
              <div
                onClick={handleDemoFill}
                className="mb-5 cursor-pointer rounded-2xl bg-[#FEF3C7] p-3 border border-[#FCD34D] text-xs transition-all hover:bg-[#FDE68A]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#92400E]">Demo Credentials:</span>
                  <span className="text-[10px] font-black text-[#B45309] uppercase underline">
                    Click to Fill
                  </span>
                </div>
                <p className="mt-1 text-[#78350F] font-mono text-[11px]">
                  Email: <strong>admin@usememitti.com</strong>
                  <br />
                  Pass: <strong>admin123</strong>
                </p>
              </div>

              {error && (
                <div className="mb-4 rounded-xl bg-[#FEF2F2] p-3 text-xs font-bold text-[#DC2626] border border-[#FECACA]">
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#374151] mb-1.5">
                    Admin Email
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@usememitti.com"
                      required
                      className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] pl-10 pr-4 py-3 text-xs font-semibold text-[#1F2937] outline-none focus:border-[#22C55E] focus:bg-white"
                    />
                  </div>
                </div>


                <div>
                  <label className="block text-xs font-bold text-[#374151] mb-1.5">
                    Security Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
                    />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] pl-10 pr-4 py-3 text-xs font-semibold text-[#1F2937] outline-none focus:border-[#22C55E] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    size="large"
                    fullWidth
                    isLoading={loading}
                    className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-bold shadow-md shadow-[#22C55E]/20"
                  >
                    <span>Sign In to Admin Portal</span>
                    <ArrowRight size={16} className="ml-2" />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-4 text-center text-xs text-[#9CA3AF] border-t border-[#E5E4E0]/60">
        UsemeMitti Operations System • Security Verified
      </footer>
    </div>
  );
}
