"use client";

import { useState } from "react";
import { getOrders, getPlots, getTracking, MOCK_AGENTS } from "@/lib/mock/store";
import { Order, Plot } from "@/db/schema";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Eye,
  Filter,
  MapPin,
  Package,
  Search,
  Sprout,
  Truck,
  User,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function OrdersSection() {
  const [orders] = useState<Order[]>(() => getOrders());
  const [plots] = useState<Plot[]>(() => getPlots());
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [serviceFilter, setServiceFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((o) => {
    const matchesStatus =
      statusFilter === "ALL" || (o.status ?? "").toUpperCase() === statusFilter;
    const matchesService =
      serviceFilter === "ALL" || o.serviceOption === serviceFilter;

    const plot = plots.find((p) => p.id === o.plotId);
    const matchesSearch =
      searchQuery === "" ||
      o.id.toString().includes(searchQuery) ||
      o.packageType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (plot?.name && plot.name.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesStatus && matchesService && matchesSearch;
  });

  const selectedPlot = selectedOrder
    ? plots.find((p) => p.id === selectedOrder.plotId)
    : null;
  const selectedTracking = selectedOrder ? getTracking(selectedOrder.id) : null;
  const assignedAgent = selectedOrder ? MOCK_AGENTS[selectedOrder.id] : null;

  return (
    <div className="space-y-6 text-[#1F2937]">
      {/* Top Controls Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
          />
          <input
            type="text"
            placeholder="Search order ID, plot, package..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#E5E4E0] bg-white pl-9 pr-4 text-xs font-medium text-[#1F2937] placeholder-[#9CA3AF] focus:border-[#22C55E] focus:outline-none"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-xl border border-[#E5E4E0] bg-white px-3 text-xs font-semibold text-[#374151] focus:border-[#22C55E] focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>

          {/* Service Mode Filter */}
          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="h-10 rounded-xl border border-[#E5E4E0] bg-white px-3 text-xs font-semibold text-[#374151] focus:border-[#22C55E] focus:outline-none"
          >
            <option value="ALL">All Service Modes</option>
            <option value="ON_SITE">On-Site Testing</option>
            <option value="PICKUP">Lab Pickup</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E4E0] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#374151]">
            <thead className="border-b border-[#E5E4E0] bg-[#FAF9F6] text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              <tr>
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-5 py-3.5">Plot / Location</th>
                <th className="px-5 py-3.5">Service Type</th>
                <th className="px-5 py-3.5">Package</th>
                <th className="px-5 py-3.5">Scheduled Slot</th>
                <th className="px-5 py-3.5">Price</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F1ED]">
              {filteredOrders.map((ord) => {
                const plot = plots.find((p) => p.id === ord.plotId);
                const isConfirmed = ord.status === "CONFIRMED";
                const isCompleted = ord.status === "COMPLETED";

                return (
                  <tr
                    key={ord.id}
                    onClick={() => setSelectedOrder(ord)}
                    className="cursor-pointer transition-colors hover:bg-[#F9F8F5]"
                  >
                    <td className="px-5 py-4 font-mono font-bold text-[#1F2937]">
                      #{ord.id}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#1F2937]">{plot?.name ?? "Plot"}</p>
                      <p className="text-[10px] text-[#6B7280]">
                        {plot ? `${plot.sizeAcres || "2.5"} Ac • Bhadoli` : "Meerut"}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-extrabold ${
                          ord.serviceOption === "ON_SITE"
                            ? "bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC]"
                            : "bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]"
                        }`}
                      >
                        {ord.serviceOption === "ON_SITE" ? (
                          <>
                            <Sprout size={11} />
                            On-Site
                          </>
                        ) : (
                          <>
                            <Truck size={11} />
                            Pickup
                          </>
                        )}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-medium text-[#4B5563]">
                      {ord.packageType.replace("_", " ")}
                    </td>
                    <td className="px-5 py-4 text-[#6B7280]">
                      {ord.scheduledSlot
                        ? (() => {
                            const d = new Date(ord.scheduledSlot);
                            if (isNaN(d.getTime())) {
                              return typeof ord.scheduledSlot === "string"
                                ? ord.scheduledSlot
                                : "Today, Morning";
                            }
                            return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
                          })()
                        : "Today, Morning"}
                    </td>
                    <td className="px-5 py-4 font-mono font-bold text-[#16A34A]">
                      ₹{ord.price}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                          isCompleted
                            ? "bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC]"
                            : isConfirmed
                            ? "bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]"
                            : "bg-[#F3F1ED] text-[#4B5563]"
                        }`}
                      >
                        {ord.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOrder(ord);
                        }}
                        className="rounded-lg p-1 text-[#6B7280] hover:bg-[#F3F1ED] hover:text-[#1F2937]"
                      >
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- ORDER DETAIL DRAWER / MODAL --- */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl w-full overflow-y-auto rounded-3xl border border-[#E5E4E0] bg-white p-6 text-[#1F2937] shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F1ED] text-[#6B7280] hover:bg-[#E5E4E0] hover:text-[#1F2937]"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#16A34A]">
                ORDER AUDIT LOG
              </span>
              <span className="text-[#9CA3AF]">•</span>
              <span className="text-xs text-[#6B7280]">ID #{selectedOrder.id}</span>
            </div>

            <h2 className="mt-1 text-xl font-black text-[#1F2937]">
              {selectedPlot?.name ?? "Soil Plot"}
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
              <div className="rounded-2xl border border-[#E5E4E0] bg-[#FAF9F6] p-3">
                <p className="text-[10px] text-[#6B7280] uppercase">Package</p>
                <p className="font-bold text-[#1F2937] mt-0.5">{selectedOrder.packageType.replace("_", " ")}</p>
              </div>
              <div className="rounded-2xl border border-[#E5E4E0] bg-[#FAF9F6] p-3">
                <p className="text-[10px] text-[#6B7280] uppercase">Service Mode</p>
                <p className="font-bold text-[#16A34A] mt-0.5">{selectedOrder.serviceOption?.replace("_", " ") ?? "On-Site"}</p>
              </div>
              <div className="rounded-2xl border border-[#E5E4E0] bg-[#FAF9F6] p-3">
                <p className="text-[10px] text-[#6B7280] uppercase">Total Amount</p>
                <p className="font-mono font-bold text-[#16A34A] mt-0.5">₹{selectedOrder.price}</p>
              </div>
              <div className="rounded-2xl border border-[#E5E4E0] bg-[#FAF9F6] p-3">
                <p className="text-[10px] text-[#6B7280] uppercase">Payment</p>
                <p className="font-bold text-[#1F2937] mt-0.5">{selectedOrder.paymentMethod ?? "UPI"}</p>
              </div>
            </div>

            {/* Tracking Stage Progress */}
            <div className="mt-5 rounded-2xl border border-[#E5E4E0] bg-[#FAF9F6] p-4">
              <p className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-2">
                Operational Tracking Stage
              </p>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1F2937]">
                  Current: <strong className="text-[#16A34A]">{selectedTracking?.currentStageId?.replace(/_/g, " ") ?? "Assigned"}</strong>
                </span>
                <span className="text-[#6B7280]">
                  {assignedAgent ? `Assigned to ${assignedAgent.name}` : "Agent: Vikram Sharma"}
                </span>
              </div>
            </div>

            {/* Selected Protocol Steps */}
            <div className="mt-5">
              <p className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-2.5">
                Farmer Selected Protocol Steps
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {((selectedOrder.selectedSteps as string[]) || ["site_photo", "sample_collection", "depth_marking", "bagging_labeling"]).map((stepId) => (
                  <div key={stepId} className="flex items-center gap-2 rounded-xl border border-[#E5E4E0] bg-white p-2.5">
                    <CheckCircle2 size={14} className="text-[#16A34A]" />
                    <span className="capitalize font-medium text-[#374151]">
                      {stepId.replace(/_/g, " ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Action */}
            <div className="mt-6 flex justify-end gap-2 border-t border-[#E5E4E0] pt-4">
              <Button
                size="small"
                onClick={() => setSelectedOrder(null)}
                className="bg-[#F3F1ED] text-[#1F2937] hover:bg-[#E5E4E0] font-bold border border-[#E5E4E0]"
              >
                Close Audit Log
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
