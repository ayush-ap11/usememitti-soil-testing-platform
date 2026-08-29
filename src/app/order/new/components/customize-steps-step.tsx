"use client";

import { Camera, Check, Microscope, Plus, Ruler, Tag, TestTube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/client";
import { TEST_STEPS, ADD_ONS, formatPrice } from "@/lib/order-config";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
  Camera,
  TestTube,
  Ruler,
  Tag,
  Microscope,
};

export function CustomizeStepsStep({
  selectedSteps,
  addOns,
  onToggleStep,
  onToggleAddOn,
  onNext,
}: {
  selectedSteps: string[];
  addOns: string[];
  onToggleStep: (stepId: string) => void;
  onToggleAddOn: (addOnId: string) => void;
  onNext: () => void;
}) {
  const { t } = useLanguage();

  const stepLabels: Record<string, string> = {
    site_photo: t.order.stepSitePhoto,
    sample_collection: t.order.stepSampleCollection,
    depth_marking: t.order.stepDepthMarking,
    bagging_labeling: t.order.stepBagging,
    reading_handoff: t.order.stepReading,
  };

  const stepDescs: Record<string, string> = {
    site_photo: t.order.stepSitePhotoDesc,
    sample_collection: t.order.stepSampleCollectionDesc,
    depth_marking: t.order.stepDepthMarkingDesc,
    bagging_labeling: t.order.stepBaggingDesc,
    reading_handoff: t.order.stepReadingDesc,
  };

  const addOnLabels: Record<string, string> = {
    extra_depth: t.order.addOnExtraDepth,
    priority_lab: t.order.addOnPriority,
    organic_carbon: t.order.addOnOrganicCarbon,
    texture: t.order.addOnTexture,
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-[#1F2937] sm:text-2xl">
          {t.order.customize}
        </h2>
        <p className="mt-1 text-base text-[#6B7280]">
          Choose testing stages and optional add-ons
        </p>
      </div>

      <div>
        <h3 className="mb-3 text-base font-semibold text-[#1F2937]">Testing stages</h3>
        <div className="space-y-3">
          {TEST_STEPS.map((step) => {
            const Icon = ICONS[step.iconName];
            const selected = selectedSteps.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onToggleStep(step.id)}
                className={cn(
                  "flex w-full items-center gap-4 rounded-2xl border-2 bg-white p-4 text-left shadow-sm transition-all duration-200",
                  selected
                    ? "border-[#22C55E]"
                    : "border-[#E5E4E0] opacity-70 hover:opacity-100"
                )}
              >
                <div
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                    selected ? "bg-[#22C55E] text-white" : "bg-[#F3F1ED] text-[#6B7280]"
                  )}
                >
                  <Icon size={22} strokeWidth={2.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-[#1F2937]">{stepLabels[step.id]}</h4>
                  <p className="text-sm text-[#6B7280]">{stepDescs[step.id]}</p>
                </div>
                <div
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2",
                    selected
                      ? "border-[#22C55E] bg-[#22C55E] text-white"
                      : "border-[#E5E4E0]"
                  )}
                >
                  {selected ? <Check size={14} strokeWidth={3} /> : null}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-base font-semibold text-[#1F2937]">Optional add-ons</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {ADD_ONS.map((addOn) => {
            const selected = addOns.includes(addOn.id);
            return (
              <button
                key={addOn.id}
                type="button"
                onClick={() => onToggleAddOn(addOn.id)}
                className={cn(
                  "flex items-center justify-between rounded-2xl border-2 bg-white p-4 text-left shadow-sm transition-all duration-200",
                  selected
                    ? "border-[#22C55E] bg-[#DCFCE7]/30"
                    : "border-[#E5E4E0] hover:border-[#22C55E]/50"
                )}
              >
                <div>
                  <p className="font-semibold text-[#1F2937]">{addOnLabels[addOn.id]}</p>
                  <p className="text-sm font-bold text-[#22C55E]">{formatPrice(addOn.price)}</p>
                </div>
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                    selected
                      ? "bg-[#22C55E] text-white"
                      : "bg-[#F3F1ED] text-[#6B7280]"
                  )}
                >
                  {selected ? <Check size={16} strokeWidth={3} /> : <Plus size={16} strokeWidth={3} />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Button size="large" fullWidth disabled={selectedSteps.length === 0} onClick={onNext}>
        {t.order.next}
      </Button>
    </div>
  );
}
