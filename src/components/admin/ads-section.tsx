"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  addNewAdCampaign,
  AdPerformanceItem,
  getAdminAds,
  subscribeAdminStore,
  toggleAdStatus,
} from "@/lib/mock/admin-store";
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Eye,
  Landmark,
  Plus,
  Radio,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  TrendingUp,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdsSection() {
  const [ads, setAds] = useState<AdPerformanceItem[]>(() => {
    if (typeof window !== "undefined") {
      return [...getAdminAds()];
    }
    return [];
  });
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [createSuccess, setCreateSuccess] = useState(false);

  // Form State
  const [headline, setHeadline] = useState("");
  const [sponsorName, setSponsorName] = useState("");
  const [badgeType, setBadgeType] = useState<"sponsored" | "scheme" | "partner">("sponsored");
  const [placementZone, setPlacementZone] = useState<"Home Feed" | "Post-Report View">("Home Feed");
  const [bodyText, setBodyText] = useState("");
  const [ctaText, setCtaText] = useState("Learn More & Apply");
  const [destinationUrl, setDestinationUrl] = useState("https://agricoop.gov.in");

  useEffect(() => {
    const unsub = subscribeAdminStore(() => {
      setAds([...getAdminAds()]);
    });
    return unsub;
  }, []);

  const handleToggle = (id: string) => {
    toggleAdStatus(id);
    setAds([...getAdminAds()]);
  };

  const handleCreateAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!headline || !sponsorName) return;

    const newAdCampaign: AdPerformanceItem = {
      ad: {
        id: `ad-${Date.now()}`,
        type: badgeType === "scheme" ? "GOVT_SCHEME" : badgeType === "partner" ? "PARTNER_SERVICE" : "BRAND_PRODUCT",
        badgeType,
        badgeLabel: badgeType === "scheme" ? "Govt Scheme" : badgeType === "partner" ? "Partner Program" : "Sponsored",
        sponsorName,
        headline,
        description: bodyText || "Check eligibility and access subsidized benefits through verified agri channels.",
        ctaText: ctaText || "View Details",
        imageUrl: "/images/products/wheat_seeds.jpg",
        tag: "National Agriculture Mission",
        details: {
          fullTitle: headline,
          authorityOrPartner: sponsorName,
          overview: bodyText || "Check eligibility and access subsidized benefits.",
          keyBenefits: ["Direct subsidy", "Verified dealer network", "Fast turnaround"],
          eligibilityCriteria: ["All registered farmers", "Valid Aadhaar card"],
          requiredDocuments: ["Soil Health Card", "Aadhaar Card"],
          helpline: "1800-180-1551",
          portalUrl: destinationUrl || "https://agricoop.gov.in",
          portalButtonText: "Visit Portal",
        },
      },
      placementZone,
      impressions: 120,
      clicks: 18,
      ctr: "15.0%",
      conversions: 4,
      status: "ACTIVE",
    };

    addNewAdCampaign(newAdCampaign);
    setCreateSuccess(true);
    setTimeout(() => {
      setCreateSuccess(false);
      setCreateModalOpen(false);
      setHeadline("");
      setSponsorName("");
      setBodyText("");
    }, 1500);
  };

  return (
    <div className="space-y-6 text-[#1F2937]">
      {/* Top Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E5E4E0] pb-4">
        <div>
          <h2 className="text-base font-bold text-[#1F2937] sm:text-lg">
            Cross-Promotion & Sponsored Units Registry
          </h2>
          <p className="text-xs text-[#6B7280]">
            Monitor verified native placement units, impression velocity, and farmer click-through performance
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#16A34A] border border-[#86EFAC]">
            {ads.filter((a) => a.status === "ACTIVE").length} Active Campaigns
          </span>

          <Button
            size="small"
            onClick={() => setCreateModalOpen(true)}
            className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-bold shadow-xs"
          >
            <Plus size={15} className="mr-1.5" />
            Create Ad Campaign
          </Button>
        </div>
      </div>

      {/* Campaign Performance Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E4E0] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#374151]">
            <thead className="border-b border-[#E5E4E0] bg-[#FAF9F6] text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              <tr>
                <th className="px-5 py-3.5">Campaign & Sponsor</th>
                <th className="px-5 py-3.5">Type & Label</th>
                <th className="px-5 py-3.5">Placement Zone</th>
                <th className="px-5 py-3.5">Impressions</th>
                <th className="px-5 py-3.5">Clicks</th>
                <th className="px-5 py-3.5">CTR (%)</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F1ED]">
              {ads.map((item, idx) => (
                <tr key={idx} className="transition-colors hover:bg-[#FAF9F6]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#E5E4E0] bg-[#FAF9F6]">
                        <Image
                          src={item.ad.imageUrl}
                          alt={item.ad.headline}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-[#1F2937]">{item.ad.headline}</p>
                        <p className="text-[11px] text-[#6B7280]">{item.ad.sponsorName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-md bg-[#FAF9F6] px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#374151] border border-[#E5E4E0]">
                      {item.ad.badgeLabel}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#16A34A]">
                    {item.placementZone}
                  </td>
                  <td className="px-5 py-4 font-mono font-bold text-[#1F2937]">
                    {item.impressions.toLocaleString()}
                  </td>
                  <td className="px-5 py-4 font-mono font-bold text-[#1F2937]">
                    {item.clicks.toLocaleString()}
                  </td>
                  <td className="px-5 py-4 font-mono font-bold text-[#16A34A]">
                    {item.ctr}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold border ${
                        item.status === "ACTIVE"
                          ? "bg-[#DCFCE7] text-[#16A34A] border-[#86EFAC]"
                          : "bg-[#F3F1ED] text-[#6B7280] border-[#E5E4E0]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleToggle(item.ad.id)}
                      className="text-[#6B7280] hover:text-[#1F2937]"
                    >
                      {item.status === "ACTIVE" ? (
                        <ToggleRight size={24} className="text-[#16A34A]" />
                      ) : (
                        <ToggleLeft size={24} className="text-[#9CA3AF]" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- CREATE AD CAMPAIGN MODAL --- */}
      {createModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in"
          onClick={() => setCreateModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-lg w-full overflow-y-auto rounded-3xl border border-[#E5E4E0] bg-white p-6 text-[#1F2937] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCreateModalOpen(false)}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F1ED] text-[#6B7280] hover:bg-[#E5E4E0]"
            >
              <X size={16} />
            </button>

            <h3 className="text-xl font-black text-[#1F2937]">
              Create New Promotion / Ad Unit
            </h3>
            <p className="mt-1 text-xs text-[#6B7280]">
              Deploy a verified native promotion on farmer feed or post-report screen
            </p>

            {createSuccess ? (
              <div className="my-6 flex flex-col items-center justify-center rounded-2xl bg-[#DCFCE7] p-6 text-center text-[#16A34A] border border-[#86EFAC]">
                <CheckCircle2 size={36} />
                <p className="mt-2 text-sm font-bold">Ad Campaign Created!</p>
                <p className="text-xs text-[#15803D]">
                  Now running live in selected placement zone
                </p>
              </div>
            ) : (
              <form onSubmit={handleCreateAd} className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-bold text-[#374151]">
                    Campaign Headline *
                  </label>
                  <input
                    type="text"
                    required
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    placeholder="e.g. Subsidized Drip Irrigation Subsidy 2026"
                    className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-[#374151]">
                      Sponsor / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={sponsorName}
                      onChange={(e) => setSponsorName(e.target.value)}
                      placeholder="e.g. Dept of Agriculture, UP"
                      className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#374151]">
                      Placement Zone
                    </label>
                    <select
                      value={placementZone}
                      onChange={(e) => setPlacementZone(e.target.value as any)}
                      className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:outline-none"
                    >
                      <option value="Home Feed">Farmer Dashboard Feed</option>
                      <option value="Post-Report View">Post-Report Action Zone</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-[#374151]">
                      Label Type
                    </label>
                    <select
                      value={badgeType}
                      onChange={(e) => setBadgeType(e.target.value as any)}
                      className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:outline-none"
                    >
                      <option value="scheme">Govt Scheme</option>
                      <option value="sponsored">Sponsored Ad</option>
                      <option value="partner">Partner Program</option>
                    </select>

                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#374151]">
                      Button CTA Text
                    </label>
                    <input
                      type="text"
                      value={ctaText}
                      onChange={(e) => setCtaText(e.target.value)}
                      placeholder="e.g. Apply for Subsidy"
                      className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#374151]">
                    Destination URL
                  </label>
                  <input
                    type="url"
                    value={destinationUrl}
                    onChange={(e) => setDestinationUrl(e.target.value)}
                    placeholder="https://pmkisan.gov.in"
                    className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#374151]">
                    Campaign Copy / Summary
                  </label>
                  <textarea
                    rows={2}
                    value={bodyText}
                    onChange={(e) => setBodyText(e.target.value)}
                    placeholder="Describe the subsidy or product benefits..."
                    className="mt-1.5 w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-3 text-xs font-semibold text-[#1F2937] focus:border-[#22C55E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    size="large"
                    fullWidth
                    className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-bold shadow-md shadow-[#22C55E]/20"
                  >
                    Launch Ad Campaign
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
