"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FarmerHeader } from "@/components/farmer-header";
import { StepIndicator, type OrderStep } from "@/components/order/step-indicator";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/client";
import type { Plot, Order } from "@/db/schema";
import {
  TEST_STEPS,
  type PackageType,
  type ServiceOption,
  type TimeSlot,
  type PaymentMethod,
  getPackagePrice,
  getServiceFee,
  getAddOnPrice,
} from "@/lib/order-config";
import {
  createOrder,
  getOrder,
  getPlots,
  updateOrder,
  addOrderPhoto,
} from "@/lib/mock/store";
import { getStoredSession } from "@/lib/auth";
import { SelectPlotStep } from "./components/select-plot-step";
import { SelectPackageStep } from "./components/select-package-step";
import { SelectServiceStep } from "./components/select-service-step";
import { ScheduleStep } from "./components/schedule-step";
import { CustomizeStepsStep } from "./components/customize-steps-step";
import { PhotosStep } from "./components/photos-step";
import { PaymentStep } from "./components/payment-step";
import { ConfirmStep } from "./components/confirm-step";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  ShieldCheck,
  Sparkles,
  Sprout,
  Tractor,
  Truck,
} from "lucide-react";

const STEP_SEQUENCE: OrderStep[] = [
  "plot",
  "package",
  "service",
  "schedule",
  "steps",
  "photos",
  "payment",
  "confirm",
];

interface PendingPhoto {
  id: string;
  dataUrl: string;
  lat: number | null;
  lng: number | null;
  confirmed: boolean;
}

function readUrlParams() {
  if (typeof window === "undefined") return { orderId: null, plotId: null };
  const params = new URLSearchParams(window.location.search);
  return {
    orderId: params.get("orderId"),
    plotId: params.get("plot"),
  };
}

function restoreOrderState(existing: Order) {
  const slot: TimeSlot = (() => {
    if (!existing.scheduledSlot) return "MORNING";
    const hour = new Date(existing.scheduledSlot).getHours();
    if (hour < 12) return "MORNING";
    if (hour < 16) return "AFTERNOON";
    return "EVENING";
  })();

  return {
    plotId: existing.plotId,
    package: existing.packageType as PackageType,
    service: (existing.serviceOption as ServiceOption) ?? undefined,
    date: existing.scheduledSlot
      ? new Date(existing.scheduledSlot).toISOString().split("T")[0]
      : "",
    slot,
    steps: (existing.selectedSteps as string[]) ?? TEST_STEPS.map((s) => s.id),
    addOns: (existing.addOns as string[]) ?? [],
    paymentMethod: (existing.paymentMethod as PaymentMethod) ?? undefined,
    step: existing.status === "CONFIRMED" ? ("confirm" as OrderStep) : ("plot" as OrderStep),
  };
}

export default function NewOrderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const initialParams = readUrlParams();
  const initialOrder = initialParams.orderId
    ? getOrder(parseInt(initialParams.orderId, 10))
    : undefined;
  const initialState = initialOrder ? restoreOrderState(initialOrder) : null;

  const [plots] = useState<Plot[]>(() => getPlots());
  const [order, setOrder] = useState<Order | null>(initialOrder ?? null);
  const [step, setStep] = useState<OrderStep>(initialState?.step ?? "plot");
  const [error, setError] = useState("");
  const [pendingPhotos, setPendingPhotos] = useState<PendingPhoto[]>([]);
  const [saving, setSaving] = useState(false);

  const [selectedPlotId, setSelectedPlotId] = useState<number | undefined>(
    initialState?.plotId ?? (initialParams.plotId ? parseInt(initialParams.plotId, 10) : undefined)
  );
  const [selectedPackage, setSelectedPackage] = useState<PackageType | undefined>(
    initialState?.package
  );
  const [selectedService, setSelectedService] = useState<ServiceOption | undefined>(
    initialState?.service
  );
  const [selectedDate, setSelectedDate] = useState<string>(initialState?.date ?? "");
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | undefined>(initialState?.slot);
  const [selectedSteps, setSelectedSteps] = useState<string[]>(
    initialState?.steps ?? TEST_STEPS.map((s) => s.id)
  );
  const [addOns, setAddOns] = useState<string[]>(initialState?.addOns ?? []);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | undefined>(
    initialState?.paymentMethod
  );

  useEffect(() => {
    if (!getStoredSession()) {
      router.replace("/auth/login");
    }
  }, [router]);

  function calculateTotal(): number {
    const pkg = getPackagePrice(selectedPackage ?? "BASIC");
    const svc = getServiceFee(selectedService ?? "PICKUP");
    const addons = addOns.reduce((sum, id) => sum + getAddOnPrice(id), 0);
    return pkg + svc + addons;
  }

  function ensureOrder(): Order {
    if (order) return order;
    const scheduledDate =
      selectedDate && selectedSlot
        ? new Date(`${selectedDate}T09:00:00Z`)
        : null;

    const newOrder = createOrder({
      farmerId: 1,
      plotId: selectedPlotId!,
      packageType: selectedPackage ?? "BASIC",
      serviceOption: selectedService ?? "PICKUP",
      status: "PENDING",
      price: calculateTotal().toString(),
      paymentMethod: paymentMethod ?? null,
      paymentStatus: "PENDING",
      scheduledSlot: scheduledDate,
      selectedSteps,
      addOns,
    });
    setOrder(newOrder);
    return newOrder;
  }

  function goTo(next: OrderStep) {
    setError("");
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handlePlotNext() {
    if (!selectedPlotId) {
      setError("Please select a plot");
      return;
    }
    goTo("package");
  }

  function handlePackageNext() {
    if (!selectedPackage) {
      setError("Please select a package");
      return;
    }
    goTo("service");
  }

  function handleServiceNext() {
    if (!selectedService) {
      setError("Please select a service option");
      return;
    }
    goTo("schedule");
  }

  function handleScheduleNext() {
    if (!selectedDate || !selectedSlot) {
      setError("Please select both a date and time slot");
      return;
    }
    goTo("steps");
  }

  function handleStepsNext() {
    if (selectedSteps.length === 0) {
      setError("Please keep at least one sampling step");
      return;
    }
    goTo("photos");
  }

  function handleAddPhoto(photo: PendingPhoto) {
    setPendingPhotos((prev) => [...prev, photo]);
  }

  function handleRemovePhoto(id: string) {
    setPendingPhotos((prev) => prev.filter((p) => p.id !== id));
  }

  function handlePhotosNext() {
    goTo("payment");
  }

  async function handlePay() {
    if (!paymentMethod) {
      setError("Please choose a payment method");
      return;
    }
    setSaving(true);
    setError("");

    try {
      const ord = ensureOrder();
      const scheduledDate =
        selectedDate && selectedSlot
          ? new Date(
              `${selectedDate}T${
                selectedSlot === "MORNING"
                  ? "09:00:00"
                  : selectedSlot === "AFTERNOON"
                  ? "13:00:00"
                  : "17:00:00"
              }Z`
            )
          : null;

      const updated = updateOrder(ord.id, {
        status: "CONFIRMED",
        paymentMethod,
        scheduledSlot: scheduledDate,
        selectedSteps,
        addOns,
        price: calculateTotal().toString(),
      });

      for (const p of pendingPhotos) {
        addOrderPhoto(ord.id, {
          url: p.dataUrl,
          stepId: "overview",
          capturedBy: "FARMER",
          lat: p.lat ? p.lat.toString() : null,
          lng: p.lng ? p.lng.toString() : null,
        });
      }

      setOrder(updated ?? ord);
      goTo("confirm");
    } catch {
      setError("Failed to confirm order. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function handleToggleStep(stepId: string) {
    setSelectedSteps((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  }

  function handleToggleAddOn(addonId: string) {
    setAddOns((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  }

  const selectedPlot = plots.find((p) => p.id === selectedPlotId);

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24 w-full max-w-full overflow-x-hidden">
      <FarmerHeader />

      <main className="mx-auto max-w-6xl px-3 sm:px-6 sm:py-8 lg:px-8 w-full max-w-full min-w-0">
        <div className="mb-6 w-full min-w-0">
          <StepIndicator current={step} />
        </div>

        {error ? (
          <div className="mb-6 rounded-2xl bg-[#FEF2F2] p-4 text-center text-sm font-semibold text-[#DC2626] border border-[#FECACA]">
            {error}
          </div>
        ) : null}

        {/* --- 2-COLUMN DESKTOP SPLIT --- */}
        <div className={step !== "confirm" ? "grid gap-8 lg:grid-cols-12 w-full min-w-0 max-w-full" : "max-w-xl mx-auto w-full min-w-0 max-w-full"}>
          {/* Left / Main Wizard Panel */}
          <div className={step !== "confirm" ? "lg:col-span-7 w-full min-w-0 max-w-full" : "w-full min-w-0 max-w-full"}>
            {step === "plot" ? (
              <SelectPlotStep
                plots={plots}
                selectedId={selectedPlotId}
                onSelect={setSelectedPlotId}
                onNext={handlePlotNext}
              />
            ) : null}

            {step === "package" ? (
              <SelectPackageStep
                selected={selectedPackage}
                onSelect={setSelectedPackage}
                onNext={handlePackageNext}
              />
            ) : null}

            {step === "service" ? (
              <SelectServiceStep
                selected={selectedService}
                packagePrice={getPackagePrice(selectedPackage ?? "BASIC")}
                onSelect={setSelectedService}
                onNext={handleServiceNext}
              />
            ) : null}

            {step === "schedule" && selectedPlot ? (
              <ScheduleStep
                plot={selectedPlot}
                selectedDate={selectedDate}
                selectedSlot={selectedSlot}
                onChange={(date, slot) => {
                  setSelectedDate(date);
                  setSelectedSlot(slot);
                }}
                onNext={handleScheduleNext}
              />
            ) : null}

            {step === "steps" ? (
              <CustomizeStepsStep
                selectedSteps={selectedSteps}
                addOns={addOns}
                onToggleStep={handleToggleStep}
                onToggleAddOn={handleToggleAddOn}
                onNext={handleStepsNext}
              />
            ) : null}

            {step === "photos" ? (
              <PhotosStep
                photos={pendingPhotos}
                onAdd={handleAddPhoto}
                onRemove={handleRemovePhoto}
                onSkip={() => goTo("payment")}
                onNext={handlePhotosNext}
              />
            ) : null}

            {step === "payment" ? (
              <PaymentStep
                packageType={selectedPackage ?? "BASIC"}
                serviceOption={selectedService ?? "PICKUP"}
                addOns={addOns}
                selectedMethod={paymentMethod}
                onSelectMethod={setPaymentMethod}
                onPay={handlePay}
                isLoading={saving}
              />
            ) : null}

            {step === "confirm" && order ? <ConfirmStep order={order} /> : null}

            {step !== "plot" && step !== "confirm" ? (
              <div className="mt-4 text-center">
                <Button
                  variant="ghost"
                  size="small"
                  onClick={() => {
                    const idx = STEP_SEQUENCE.indexOf(step);
                    if (idx > 0) goTo(STEP_SEQUENCE[idx - 1]);
                  }}
                >
                  {t.nav.back}
                </Button>
              </div>
            ) : null}
          </div>

          {/* Right Panel: Sticky Live Order Summary on Desktop */}
          {step !== "confirm" && (
            <div className="hidden lg:block lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-[#E5E4E0] bg-white p-6 shadow-md shadow-[#000000]/5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#16A34A] uppercase tracking-wider mb-2">
                  <Sparkles size={14} />
                  <span>Live Booking Summary</span>
                </div>

                <h3 className="text-lg font-black text-[#1F2937] mb-4">
                  Soil Testing Configuration
                </h3>

                <div className="space-y-3.5 divide-y divide-[#F3F1ED] text-xs">
                  {/* Plot selection status */}
                  <div className="pt-2 flex items-start justify-between">
                    <div className="flex items-center gap-2 text-[#6B7280]">
                      <Tractor size={15} className="text-[#F59E0B]" />
                      <span>Selected Plot</span>
                    </div>
                    <span className="font-bold text-[#1F2937] text-right">
                      {selectedPlot ? `${selectedPlot.name} (${selectedPlot.sizeAcres || "2.5"} Ac)` : "Not selected"}
                    </span>
                  </div>

                  {/* Package */}
                  <div className="pt-2 flex items-start justify-between">
                    <div className="flex items-center gap-2 text-[#6B7280]">
                      <Package size={15} className="text-[#3B82F6]" />
                      <span>Package</span>
                    </div>
                    <span className="font-bold text-[#1F2937] text-right">
                      {selectedPackage ? `${selectedPackage.replace("_", " ")} (₹${getPackagePrice(selectedPackage)})` : "Not selected"}
                    </span>
                  </div>

                  {/* Service Mode */}
                  <div className="pt-2 flex items-start justify-between">
                    <div className="flex items-center gap-2 text-[#6B7280]">
                      <Truck size={15} className="text-[#22C55E]" />
                      <span>Service Option</span>
                    </div>
                    <span className="font-bold text-[#1F2937] text-right">
                      {selectedService ? `${selectedService.replace("_", " ")} (₹${getServiceFee(selectedService)})` : "Not selected"}
                    </span>
                  </div>

                  {/* Schedule Slot */}
                  {selectedDate && (
                    <div className="pt-2 flex items-start justify-between">
                      <div className="flex items-center gap-2 text-[#6B7280]">
                        <Clock size={15} className="text-[#8B5CF6]" />
                        <span>Schedule</span>
                      </div>
                      <span className="font-bold text-[#1F2937] text-right">
                        {selectedDate} • {selectedSlot}
                      </span>
                    </div>
                  )}

                  {/* Steps Customization */}
                  <div className="pt-2 flex items-start justify-between">
                    <div className="flex items-center gap-2 text-[#6B7280]">
                      <CheckCircle2 size={15} className="text-[#10B981]" />
                      <span>Protocol Steps</span>
                    </div>
                    <span className="font-bold text-[#1F2937]">
                      {selectedSteps.length} Active Steps
                    </span>
                  </div>

                  {/* Add-ons */}
                  {addOns.length > 0 && (
                    <div className="pt-2 flex items-start justify-between">
                      <span className="text-[#6B7280]">Add-ons Selected:</span>
                      <span className="font-bold text-[#16A34A] text-right">
                        +{addOns.length} Services
                      </span>
                    </div>
                  )}

                  {/* Total price */}
                  <div className="border-t border-[#E5E4E0] pt-4 flex items-center justify-between text-sm font-extrabold text-[#1F2937]">
                    <span>Total Estimate</span>
                    <span className="text-xl font-black text-[#16A34A]">
                      ₹{calculateTotal()}
                    </span>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl bg-[#F0FDF4] p-3.5 border border-[#DCFCE7] text-[11px] text-[#166534]">
                  <div className="flex items-center gap-1.5 font-bold">
                    <ShieldCheck size={14} className="text-[#22C55E]" />
                    <span>NABL Accredited Testing Protocol</span>
                  </div>
                  <p className="mt-0.5 text-[#15803D]">
                    100% money-back guarantee if report is not delivered on schedule.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
