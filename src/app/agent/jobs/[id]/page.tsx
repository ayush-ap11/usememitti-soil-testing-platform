"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  AgentJob,
  AgentJobStep,
  checkInJob,
  checkOutJob,
  confirmLabHandoff,
  generateSampleBarcode,
  getAgentJobById,
  subscribeAgentJobs,
  updateJobStepPhoto,
} from "@/lib/mock/agent-store";
import { GeoPhotoCaptureModal } from "@/components/agent/geo-photo-capture-modal";
import { FarmerHeader } from "@/components/farmer-header";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  ArrowLeft,
  Barcode,
  Camera,
  CheckCircle,
  CheckCircle2,
  Clock,
  Compass,
  Crosshair,
  ExternalLink,
  MapPin,
  Navigation,
  Package,
  Phone,
  QrCode,
  Radio,
  Scan,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sprout,
  Tractor,
  Truck,
  User,
  X,
} from "lucide-react";

export default function AgentJobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = parseInt(params.id as string, 10);

  const [job, setJob] = useState<AgentJob | null>(() => {
    if (typeof window !== "undefined" && jobId) {
      return getAgentJobById(jobId) || null;
    }
    return null;
  });
  const [activeStepModal, setActiveStepModal] = useState<AgentJobStep | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [barcodeGenerated, setBarcodeGenerated] = useState<string | null>(() => {
    if (typeof window !== "undefined" && jobId) {
      return getAgentJobById(jobId)?.sampleBarcode || null;
    }
    return null;
  });

  useEffect(() => {
    const unsub = subscribeAgentJobs(() => {
      const updated = getAgentJobById(jobId);
      if (updated) {
        setJob({ ...updated });
        if (updated.sampleBarcode) {
          setBarcodeGenerated(updated.sampleBarcode);
        }
      }
    });
    return unsub;
  }, [jobId]);

  if (!job) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4">
        <div className="text-center">
          <p className="text-lg font-bold text-[#1F2937]">Job not found</p>
          <Link href="/agent" className="mt-4 inline-block">
            <Button>Back to Job Queue</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isCheckedIn = job.status === "CHECKED_IN" || job.status === "IN_PROGRESS" || job.status === "COMPLETED";
  const isCompleted = job.status === "COMPLETED";

  const handleCheckIn = () => {
    // Attempt client-side check-in
    checkInJob(job.id, job.plotLat + 0.0001, job.plotLng + 0.0001);
  };

  const handleCheckOut = () => {
    checkOutJob(job.id, job.plotLat, job.plotLng);
  };

  const handleGenerateBarcode = () => {
    const code = generateSampleBarcode(job.id);
    setBarcodeGenerated(code);
  };

  const handleConfirmHandoff = () => {
    confirmLabHandoff(job.id);
  };

  const handleConfirmPhoto = (photoUrl: string, lat: number, lng: number) => {
    if (activeStepModal) {
      updateJobStepPhoto(job.id, activeStepModal.stepId, photoUrl, lat, lng);
    }
  };

  const completedSteps = job.steps.filter((s) => s.completed).length;
  const totalSteps = job.steps.length;

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24">
      <FarmerHeader />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Navigation back */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/agent"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B7280] transition-colors hover:text-[#1F2937]"
          >
            <ArrowLeft size={16} strokeWidth={2.5} />
            <span>Back to Job Queue</span>
          </Link>

          <span className="rounded-full bg-[#1E293B] px-3 py-1 text-xs font-bold text-white">
            Job #{job.id}
          </span>
        </div>

        {/* --- CHECK-IN / CHECK-OUT TOP CONTROL BAR --- */}
        <div className="mb-6 rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                  isCompleted
                    ? "bg-[#DCFCE7] text-[#16A34A]"
                    : isCheckedIn
                    ? "bg-[#FEF3C7] text-[#D97706] ring-2 ring-[#FCD34D] animate-pulse"
                    : "bg-[#F3F1ED] text-[#6B7280]"
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 size={26} strokeWidth={2.5} />
                ) : (
                  <Radio size={24} strokeWidth={2.5} />
                )}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-black text-[#1F2937] sm:text-lg">
                    {isCompleted
                      ? "Job Completed & Verified"
                      : isCheckedIn
                      ? "Checked In at Plot"
                      : "Ready for Plot Check-In"}
                  </h2>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isCheckedIn
                        ? "bg-[#DCFCE7] text-[#16A34A]"
                        : "bg-[#F3F1ED] text-[#6B7280]"
                    }`}
                  >
                    {job.status.replace("_", " ")}
                  </span>
                </div>

                <p className="text-xs text-[#6B7280] mt-0.5">
                  {isCompleted
                    ? `Checked out at ${job.checkedOutAt || "Today"}`
                    : isCheckedIn
                    ? `Geo-verified at ${job.checkedInAt} (18m from plot center)`
                    : "Tap Check-In upon arriving within plot boundary (< 250m)"}
                </p>
              </div>
            </div>

            {/* Check-In / Check-Out Buttons */}
            <div className="flex items-center gap-2.5">
              {!isCheckedIn ? (
                <Button
                  size="large"
                  onClick={handleCheckIn}
                  className="bg-[#16A34A] text-white hover:bg-[#15803D] font-bold shadow-md shadow-[#16A34A]/20"
                >
                  <MapPin size={18} className="mr-2" />
                  Geo Check-In
                </Button>
              ) : !isCompleted ? (
                <Button
                  size="large"
                  onClick={handleCheckOut}
                  className="bg-[#1F2937] text-white hover:bg-black font-bold shadow-md"
                >
                  <CheckCircle2 size={18} className="mr-2 text-[#22C55E]" />
                  Complete & Check-Out
                </Button>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#DCFCE7] px-4 py-2 text-xs font-black text-[#16A34A] border border-[#86EFAC]">
                  <CheckCircle2 size={15} />
                  Verified & Closed
                </span>

              )}
            </div>
          </div>
        </div>

        {/* --- 2-COLUMN DESKTOP SPLIT LAYOUT --- */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT PANEL (Col 5 on desktop): Plot Map, Navigation, Farmer Contact */}
          <div className="space-y-6 lg:col-span-5">
            {/* Map & Navigation Card */}
            <div className="overflow-hidden rounded-3xl border border-[#E5E4E0] bg-white shadow-md">
              {/* Simulated Map Viewport */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#E2E8F0]">
                {/* SVG Stylized Satellite Map */}
                <svg
                  viewBox="0 0 400 220"
                  className="h-full w-full object-cover"
                >
                  <rect width="400" height="220" fill="#E2E8F0" />
                  {/* Field blocks */}
                  <rect x="20" y="20" width="160" height="90" fill="#DCFCE7" rx="8" stroke="#86EFAC" strokeWidth="2" />
                  <rect x="200" y="20" width="180" height="110" fill="#FEF3C7" rx="8" stroke="#FCD34D" strokeWidth="2" />
                  <rect x="30" y="125" width="220" height="80" fill="#BBF7D0" rx="8" stroke="#4ADE80" strokeWidth="2" />
                  {/* Roads / Paths */}
                  <path d="M 0 120 Q 200 115 400 120" stroke="#94A3B8" strokeWidth="6" fill="none" strokeDasharray="8 4" />
                  <path d="M 190 0 L 190 220" stroke="#94A3B8" strokeWidth="6" fill="none" />
                  {/* Plot Pin */}
                  <circle cx="100" cy="70" r="16" fill="#22C55E" fillOpacity="0.3" className="animate-ping" />
                  <circle cx="100" cy="70" r="8" fill="#16A34A" />
                  <circle cx="100" cy="70" r="4" fill="white" />
                </svg>

                {/* Plot Pin Overlay Tag */}
                <div className="absolute top-3 left-3 rounded-xl bg-black/75 px-3 py-1.5 text-white backdrop-blur-xs text-xs font-bold">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#22C55E]" />
                    <span>{job.plotName}</span>
                  </div>
                  <span className="text-[10px] text-white/80 font-normal">
                    {job.plotLat.toFixed(4)}, {job.plotLng.toFixed(4)}
                  </span>
                </div>

                {/* Start Navigation Action Button */}
                <div className="absolute bottom-3 right-3">
                  <Button
                    size="small"
                    onClick={() => {
                      setIsNavigating(true);
                      window.open(
                        `https://www.google.com/maps/dir/?api=1&destination=${job.plotLat},${job.plotLng}`,
                        "_blank"
                      );
                    }}
                    className="bg-[#2563EB] text-white hover:bg-[#1D4ED8] font-bold shadow-md"
                  >
                    <Navigation size={14} className="mr-1.5" />
                    {isNavigating ? "Navigating..." : "Start Navigation"}
                  </Button>
                </div>
              </div>

              {/* Plot Meta Details */}
              <div className="p-5 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Plot Size:</span>
                  <span className="font-bold text-[#1F2937]">{job.plotSizeAcres} Acres</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Crop History:</span>
                  <span className="font-bold text-[#1F2937]">{job.cropHistory}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Package:</span>
                  <span className="font-bold text-[#16A34A]">{job.packageName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Scheduled Time:</span>
                  <span className="font-semibold text-[#1F2937]">{job.scheduledSlot}</span>
                </div>
              </div>
            </div>

            {/* Farmer Contact Card */}
            <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#16A34A]">
                  <User size={22} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1F2937]">{job.farmerName}</h3>
                  <p className="text-xs text-[#6B7280]">{job.farmerVillage}, {job.farmerDistrict}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${job.farmerPhone}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#22C55E] py-2.5 text-xs font-bold text-white transition-all hover:bg-[#16A34A] shadow-xs"
                >
                  <Phone size={14} />
                  <span>Call Farmer</span>
                </a>

                <a
                  href={`https://wa.me/${job.farmerPhone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#FAF9F6] border border-[#E5E4E0] py-2.5 text-xs font-bold text-[#1F2937] transition-all hover:bg-[#F3F1ED]"
                >
                  <Smartphone size={14} className="text-[#16A34A]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL (Col 7 on desktop): Step-by-Step Checklist & Geotag Photo Flow */}
          <div className="space-y-6 lg:col-span-7">
            {/* Checklist Card */}
            <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-black text-[#1F2937]">
                    Sampling & Testing Checklist
                  </h3>
                  <p className="text-xs text-[#6B7280]">
                    Complete all protocol steps with geo-verified field photos
                  </p>
                </div>

                <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold text-[#16A34A]">
                  {completedSteps}/{totalSteps} Completed
                </span>
              </div>

              {/* Step Items */}
              <div className="space-y-4">
                {job.steps.map((step, idx) => (
                  <div
                    key={step.stepId}
                    className={`relative rounded-2xl border p-4 transition-all ${
                      step.completed
                        ? "border-[#86EFAC] bg-[#F0FDF4]"
                        : "border-[#E5E4E0] bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black ${
                            step.completed
                              ? "bg-[#16A34A] text-white"
                              : "bg-[#F3F1ED] text-[#6B7280]"
                          }`}
                        >
                          {step.completed ? <CheckCircle2 size={16} /> : idx + 1}
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-[#1F2937]">
                            {step.label}
                          </h4>
                          <p className="text-xs text-[#6B7280] mt-0.5">
                            {step.description}
                          </p>

                          {/* Completed Step Photo & Geotag Badge */}
                          {step.completed && step.photoUrl && (
                            <div className="mt-3 flex items-center gap-3 rounded-xl bg-white p-2 border border-[#86EFAC]/80">
                              <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-[#FAF9F6] border border-[#E5E4E0]">
                                <Image
                                  src={step.photoUrl}
                                  alt={step.label}
                                  fill
                                  className="object-cover"
                                  sizes="56px"
                                />
                              </div>
                              <div className="text-[11px] text-[#166534]">
                                <p className="font-bold flex items-center gap-1">
                                  <ShieldCheck size={13} className="text-[#16A34A]" />
                                  Geo-Verified ({step.distanceMeters}m from plot)
                                </p>
                                <p className="text-[10px] text-[#15803D]">
                                  {step.geoLat?.toFixed(4)}, {step.geoLng?.toFixed(4)} • {step.capturedAt}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Photo Capture CTA */}
                      <div className="shrink-0">
                        {step.completed ? (
                          <Button
                            size="small"
                            variant="secondary"
                            onClick={() => setActiveStepModal(step)}
                            className="bg-white text-xs font-bold text-[#166534] border border-[#86EFAC] hover:bg-[#DCFCE7]"
                          >
                            Retake Photo
                          </Button>
                        ) : (
                          <Button
                            size="small"
                            onClick={() => setActiveStepModal(step)}
                            className="bg-[#22C55E] text-white hover:bg-[#16A34A] font-bold shadow-xs"
                          >
                            <Camera size={14} className="mr-1.5" />
                            Capture Photo
                          </Button>
                        )}
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* --- PICKUP-PATH ONLY: BARCODE & LAB HANDOFF SECTION --- */}
            {job.serviceOption === "PICKUP" && (
              <div className="rounded-3xl border border-[#E5E4E0] bg-white p-5 shadow-md sm:p-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0284C7] uppercase tracking-wider mb-2">
                  <Barcode size={16} />
                  <span>Lab Sample Labeling & Barcode</span>
                </div>

                <h3 className="text-base font-black text-[#1F2937]">
                  Sample Chain-of-Custody Tag
                </h3>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Generate the official digital barcode label before dispatching to the central soil testing laboratory.
                </p>

                {/* Generated Barcode Graphic Card */}
                {barcodeGenerated ? (
                  <div className="mt-4 rounded-2xl bg-[#FAF9F6] p-4 border border-[#E5E4E0] text-center">
                    <p className="text-[11px] font-bold text-[#6B7280] mb-2 uppercase">
                      Official Sample Barcode Tag
                    </p>
                    {/* Simulated SVG Barcode */}
                    <div className="mx-auto flex h-16 max-w-xs items-center justify-center bg-white p-2 rounded-xl border border-[#E5E4E0]">
                      <svg viewBox="0 0 200 40" className="h-full w-full">
                        <rect x="10" y="0" width="3" height="40" fill="#1F2937" />
                        <rect x="16" y="0" width="2" height="40" fill="#1F2937" />
                        <rect x="22" y="0" width="5" height="40" fill="#1F2937" />
                        <rect x="30" y="0" width="2" height="40" fill="#1F2937" />
                        <rect x="35" y="0" width="6" height="40" fill="#1F2937" />
                        <rect x="45" y="0" width="3" height="40" fill="#1F2937" />
                        <rect x="52" y="0" width="4" height="40" fill="#1F2937" />
                        <rect x="60" y="0" width="2" height="40" fill="#1F2937" />
                        <rect x="66" y="0" width="7" height="40" fill="#1F2937" />
                        <rect x="76" y="0" width="3" height="40" fill="#1F2937" />
                        <rect x="83" y="0" width="5" height="40" fill="#1F2937" />
                        <rect x="92" y="0" width="2" height="40" fill="#1F2937" />
                        <rect x="98" y="0" width="6" height="40" fill="#1F2937" />
                        <rect x="108" y="0" width="4" height="40" fill="#1F2937" />
                        <rect x="116" y="0" width="2" height="40" fill="#1F2937" />
                        <rect x="122" y="0" width="6" height="40" fill="#1F2937" />
                        <rect x="132" y="0" width="4" height="40" fill="#1F2937" />
                        <rect x="140" y="0" width="3" height="40" fill="#1F2937" />
                        <rect x="146" y="0" width="5" height="40" fill="#1F2937" />
                        <rect x="155" y="0" width="2" height="40" fill="#1F2937" />
                        <rect x="160" y="0" width="7" height="40" fill="#1F2937" />
                        <rect x="170" y="0" width="4" height="40" fill="#1F2937" />
                        <rect x="178" y="0" width="3" height="40" fill="#1F2937" />
                        <rect x="185" y="0" width="4" height="40" fill="#1F2937" />
                      </svg>
                    </div>
                    <p className="mt-2 font-mono text-sm font-extrabold text-[#1F2937]">
                      {barcodeGenerated}
                    </p>

                    <div className="mt-4 flex justify-center">
                      {!job.labHandoffConfirmed ? (
                        <Button
                          size="large"
                          onClick={handleConfirmHandoff}
                          className="bg-[#0284C7] text-white hover:bg-[#0369A1] font-bold shadow-md shadow-[#0284C7]/20"
                        >
                          <Truck size={18} className="mr-2" />
                          Confirm Handoff to Lab Courier
                        </Button>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#DCFCE7] px-4 py-2 text-xs font-black text-[#16A34A]">
                          <CheckCircle2 size={16} />
                          <span>Lab Handoff Confirmed & Tracked</span>
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="mt-4">
                    <Button
                      size="large"
                      onClick={handleGenerateBarcode}
                      className="bg-[#0284C7] text-white hover:bg-[#0369A1] font-bold"
                    >
                      <Barcode size={18} className="mr-2" />
                      Generate Sample Barcode Label
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Geotagged Photo Modal */}
      {activeStepModal && (
        <GeoPhotoCaptureModal
          step={activeStepModal}
          plotLat={job.plotLat}
          plotLng={job.plotLng}
          plotName={job.plotName}
          isOpen={true}
          onClose={() => setActiveStepModal(null)}
          onConfirmPhoto={handleConfirmPhoto}
        />
      )}
    </div>
  );
}
