"use client";

import { useState } from "react";
import { FarmerRecord, MOCK_FARMERS } from "@/lib/mock/admin-store";
import {
  Calendar,
  ChevronRight,
  Eye,
  MapPin,
  Phone,
  Search,
  Sparkles,
  Tractor,
  User,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function FarmersSection() {
  const [farmers] = useState<FarmerRecord[]>(MOCK_FARMERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFarmer, setSelectedFarmer] = useState<FarmerRecord | null>(null);

  const filteredFarmers = farmers.filter(
    (f) =>
      searchQuery === "" ||
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.village.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.phone.includes(searchQuery)
  );

  return (
    <div className="space-y-6 text-[#1F2937]">
      {/* Search Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
          />
          <input
            type="text"
            placeholder="Search farmer name, village, mobile..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#E5E4E0] bg-white pl-9 pr-4 text-xs font-medium text-[#1F2937] placeholder-[#9CA3AF] focus:border-[#22C55E] focus:outline-none"
          />
        </div>

        <span className="rounded-full bg-[#FAF9F6] px-3 py-1 text-xs font-bold text-[#4B5563] border border-[#E5E4E0]">
          {farmers.length} Registered Farmers in District
        </span>
      </div>

      {/* Farmers Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E4E0] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#374151]">
            <thead className="border-b border-[#E5E4E0] bg-[#FAF9F6] text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              <tr>
                <th className="px-5 py-3.5">Farmer Name</th>
                <th className="px-5 py-3.5">Contact Number</th>
                <th className="px-5 py-3.5">Village / Location</th>
                <th className="px-5 py-3.5">Registered Plots</th>
                <th className="px-5 py-3.5">Total Holdings</th>
                <th className="px-5 py-3.5">Latest Soil Health</th>
                <th className="px-5 py-3.5 text-right">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F1ED]">
              {filteredFarmers.map((farmer) => (
                <tr
                  key={farmer.id}
                  onClick={() => setSelectedFarmer(farmer)}
                  className="cursor-pointer transition-colors hover:bg-[#FAF9F6]"
                >
                  <td className="px-5 py-4 font-bold text-[#1F2937]">
                    {farmer.name}
                  </td>
                  <td className="px-5 py-4 font-mono text-[#6B7280]">
                    {farmer.phone}
                  </td>
                  <td className="px-5 py-4 text-[#374151]">
                    {farmer.village}, {farmer.district}
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#1F2937]">
                    {farmer.totalPlots} Plots Registered
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#1F2937]">
                    {farmer.totalAcreage}
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#DCFCE7] px-2 py-0.5 text-xs font-bold text-[#16A34A] border border-[#86EFAC]">
                      <Sparkles size={11} />
                      {farmer.latestHealthScore}/100
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFarmer(farmer);
                      }}
                      className="rounded-lg p-1 text-[#6B7280] hover:bg-[#F3F1ED] hover:text-[#1F2937]"
                    >
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Farmer Profile Modal */}
      {selectedFarmer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in"
          onClick={() => setSelectedFarmer(null)}
        >
          <div
            className="relative max-w-md w-full rounded-3xl border border-[#E5E4E0] bg-white p-6 text-[#1F2937] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedFarmer(null)}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F1ED] text-[#6B7280] hover:bg-[#E5E4E0]"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#16A34A] font-black text-lg">
                {selectedFarmer.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-lg font-black text-[#1F2937]">
                  {selectedFarmer.name}
                </h3>
                <p className="text-xs text-[#6B7280]">
                  {selectedFarmer.village}, {selectedFarmer.district}, {selectedFarmer.state}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl bg-[#FAF9F6] p-3 border border-[#E5E4E0]">
                <p className="text-[10px] text-[#6B7280] uppercase">Mobile Phone</p>
                <p className="font-mono font-bold text-[#1F2937] mt-0.5">{selectedFarmer.phone}</p>
              </div>
              <div className="rounded-2xl bg-[#FAF9F6] p-3 border border-[#E5E4E0]">
                <p className="text-[10px] text-[#6B7280] uppercase">Total Acreage</p>
                <p className="font-bold text-[#1F2937] mt-0.5">{selectedFarmer.totalAcreage}</p>
              </div>
              <div className="rounded-2xl bg-[#FAF9F6] p-3 border border-[#E5E4E0]">
                <p className="text-[10px] text-[#6B7280] uppercase">Soil Test Orders</p>
                <p className="font-bold text-[#16A34A] mt-0.5">{selectedFarmer.totalOrders} Orders Placed</p>
              </div>
              <div className="rounded-2xl bg-[#FAF9F6] p-3 border border-[#E5E4E0]">
                <p className="text-[10px] text-[#6B7280] uppercase">Registered Since</p>
                <p className="font-bold text-[#1F2937] mt-0.5">{selectedFarmer.registeredDate}</p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button
                size="small"
                onClick={() => setSelectedFarmer(null)}
                className="bg-[#F3F1ED] text-[#1F2937] hover:bg-[#E5E4E0] font-bold border border-[#E5E4E0]"
              >
                Close Profile
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
