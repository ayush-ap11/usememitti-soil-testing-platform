"use client";

import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Droplets,
  Flame,
  Layers,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

export function AnalyticsSection() {
  const commonDeficiencies = [
    { name: "Nitrogen (N) Depletion", percentage: 68, color: "bg-[#F59E0B]", note: "Affects vegetative canopy vigor" },
    { name: "Zinc (Zn) Micronutrient Deficit", percentage: 54, color: "bg-[#EF4444]", note: "Limits tiller count & hormone synthesis" },
    { name: "Organic Carbon (OC) Low (<0.5%)", percentage: 46, color: "bg-[#F97316]", note: "Decreased soil microbial biomass" },
    { name: "Phosphorus (P) Fixation / Moderate", percentage: 38, color: "bg-[#3B82F6]", note: "Slow early root emergence" },
    { name: "Soil Salinity / High EC", percentage: 18, color: "bg-[#8B5CF6]", note: "Secondary irrigation buildup" },
  ];

  const regionalBreakdown = [
    { region: "Meerut North (Bhadoli, Sardhana)", tests: 342, pct: "38%" },
    { region: "Meerut East (Mawana, Hastinapur)", tests: 284, pct: "31%" },
    { region: "Meerut South (Modinagar, Partapur)", tests: 198, pct: "22%" },
    { region: "Meerut West (Daurala, Rohta)", tests: 86, pct: "9%" },
  ];

  return (
    <div className="space-y-6 text-[#1F2937]">
      {/* 4 Top KPI Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-[#6B7280]">
            <span className="text-xs font-bold uppercase">Total Tests Run</span>
            <Activity size={16} className="text-[#16A34A]" />
          </div>
          <p className="mt-2 text-2xl font-black text-[#1F2937]">910</p>
          <p className="mt-1 flex items-center text-xs font-semibold text-[#16A34A]">
            <ArrowUpRight size={14} className="mr-0.5" />
            +24.8% vs last month
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-[#6B7280]">
            <span className="text-xs font-bold uppercase">District Health Avg</span>
            <Sparkles size={16} className="text-[#16A34A]" />
          </div>
          <p className="mt-2 text-2xl font-black text-[#16A34A]">72.4<span className="text-sm font-normal text-[#6B7280]">/100</span></p>
          <p className="mt-1 text-xs text-[#6B7280]">Moderate Fertile Index</p>
        </div>

        <div className="rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-[#6B7280]">
            <span className="text-xs font-bold uppercase">Average Turnaround</span>
            <Clock size={16} className="text-[#0284C7]" />
          </div>
          <p className="mt-2 text-2xl font-black text-[#1F2937]">2.4<span className="text-sm font-normal text-[#6B7280]"> Hours</span></p>
          <p className="mt-1 text-xs text-[#16A34A]">99.2% on-time SLA</p>
        </div>

        <div className="rounded-2xl border border-[#E5E4E0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-[#6B7280]">
            <span className="text-xs font-bold uppercase">Active Field Agents</span>
            <Users size={16} className="text-[#7C3AED]" />
          </div>
          <p className="mt-2 text-2xl font-black text-[#1F2937]">12<span className="text-sm font-normal text-[#6B7280]"> Agents</span></p>
          <p className="mt-1 text-xs text-[#6B7280]">Across 4 sub-district zones</p>
        </div>
      </div>

      {/* Grid: Order Volume Line Chart & Soil Deficiencies */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left (Col 7): Monthly Order Volume Trend Line Chart (SVG) */}
        <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-sm sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-[#1F2937]">
                Monthly Soil Testing Volume (2025–2026)
              </h3>
              <p className="text-xs text-[#6B7280]">
                Seasonal booking acceleration during sowing cycles
              </p>
            </div>
            <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-[#16A34A] border border-[#86EFAC]">
              Peak: Feb 2026
            </span>
          </div>

          {/* Clean SVG Line Chart */}
          <div className="relative aspect-[16/8] w-full pt-4">
            <svg viewBox="0 0 500 200" className="h-full w-full overflow-visible">
              {/* Horizontal Grid lines */}
              <line x1="0" y1="40" x2="500" y2="40" stroke="#F3F1ED" strokeDasharray="4 4" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="#F3F1ED" strokeDasharray="4 4" />
              <line x1="0" y1="140" x2="500" y2="140" stroke="#F3F1ED" strokeDasharray="4 4" />

              {/* Area Gradient */}
              <defs>
                <linearGradient id="chartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Area */}
              <path
                d="M 0 170 Q 70 150, 100 130 T 200 110 T 300 80 T 400 45 T 500 30 L 500 180 L 0 180 Z"
                fill="url(#chartGrad)"
              />

              {/* Line */}
              <path
                d="M 0 170 Q 70 150, 100 130 T 200 110 T 300 80 T 400 45 T 500 30"
                fill="none"
                stroke="#22C55E"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Data points */}
              {[
                { x: 0, y: 170, label: "Sep '25", val: "42" },
                { x: 100, y: 130, label: "Nov '25", val: "115" },
                { x: 200, y: 110, label: "Dec '25", val: "220" },
                { x: 300, y: 80, label: "Jan '26", val: "490" },
                { x: 400, y: 45, label: "Feb '26", val: "780" },
                { x: 500, y: 30, label: "Current", val: "910" },
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="4" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2" />
                  <text x={pt.x} y="195" textAnchor="middle" fill="#6B7280" fontSize="10" fontWeight="bold">
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Right (Col 5): Most Common Soil Deficiencies */}
        <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
          <h3 className="text-base font-bold text-[#1F2937]">
            District Soil Deficiencies
          </h3>
          <p className="text-xs text-[#6B7280] mb-4">
            Aggregated % of tested plots requiring agronomic correction
          </p>

          <div className="space-y-3.5">
            {commonDeficiencies.map((def, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#1F2937]">{def.name}</span>
                  <span className="font-mono font-bold text-[#16A34A]">{def.percentage}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#FAF9F6] border border-[#E5E4E0]">
                  <div
                    className={`h-full rounded-full ${def.color}`}
                    style={{ width: `${def.percentage}%` }}
                  />
                </div>
                <p className="text-[10px] text-[#6B7280]">{def.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Regional Testing Sub-Districts */}
      <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-sm sm:p-6">
        <h3 className="text-base font-bold text-[#1F2937] mb-3">
          Sub-District Sector Coverage Breakdown
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {regionalBreakdown.map((reg, i) => (
            <div key={i} className="rounded-2xl border border-[#E5E4E0] bg-[#FAF9F6] p-4">
              <p className="text-xs font-bold text-[#1F2937]">{reg.region}</p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-lg font-black text-[#16A34A]">{reg.tests} Tests</span>
                <span className="text-xs font-bold text-[#6B7280]">{reg.pct} share</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
