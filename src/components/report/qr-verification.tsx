"use client";

import { CheckCircle2, QrCode, ShieldCheck } from "lucide-react";

interface QrVerificationProps {
  verificationCode: string;
  labName: string;
  labScientist: string;
}

export function QrVerification({
  verificationCode,
  labName,
  labScientist,
}: QrVerificationProps) {
  return (
    <div className="rounded-2xl border border-[#E5E4E0] bg-gradient-to-br from-white to-[#FAF9F6] p-5 shadow-sm sm:p-6">
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-4">
          {/* Stylized QR Code Graphic Container */}
          <div className="relative flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-[#22C55E]/30 bg-white p-2 shadow-inner">
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full text-[#1F2937]"
              fill="currentColor"
            >
              {/* Corner 1 */}
              <rect x="5" y="5" width="30" height="30" rx="3" fill="#1F2937" />
              <rect x="10" y="10" width="20" height="20" fill="white" />
              <rect x="15" y="15" width="10" height="10" fill="#16A34A" />
              {/* Corner 2 */}
              <rect x="65" y="5" width="30" height="30" rx="3" fill="#1F2937" />
              <rect x="70" y="10" width="20" height="20" fill="white" />
              <rect x="75" y="15" width="10" height="10" fill="#16A34A" />
              {/* Corner 3 */}
              <rect x="5" y="65" width="30" height="30" rx="3" fill="#1F2937" />
              <rect x="10" y="70" width="20" height="20" fill="white" />
              <rect x="15" y="75" width="10" height="10" fill="#16A34A" />
              {/* Data blocks */}
              <rect x="42" y="10" width="8" height="18" fill="#1F2937" />
              <rect x="52" y="18" width="6" height="10" fill="#1F2937" />
              <rect x="42" y="40" width="16" height="16" rx="2" fill="#22C55E" />
              <rect x="12" y="42" width="18" height="8" fill="#1F2937" />
              <rect x="70" y="42" width="18" height="8" fill="#1F2937" />
              <rect x="42" y="65" width="10" height="18" fill="#1F2937" />
              <rect x="60" y="65" width="25" height="8" fill="#1F2937" />
              <rect x="75" y="78" width="15" height="12" fill="#1F2937" />
              <rect x="60" y="78" width="8" height="12" fill="#16A34A" />
            </svg>
            <span className="absolute -bottom-1.5 rounded-full bg-[#16A34A] px-2 py-0.5 text-[8px] font-black tracking-wider text-white uppercase shadow-xs">
              VERIFIED
            </span>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
              <ShieldCheck size={16} strokeWidth={2.5} />
              <span>Official Digital Authenticity Seal</span>
            </div>
            <h4 className="mt-1 text-sm font-bold text-[#1F2937]">
              Scan to Verify Certificate
            </h4>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              Certificate ID:{" "}
              <span className="font-mono font-bold text-[#1F2937]">
                {verificationCode}
              </span>
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col justify-end border-t border-[#E5E4E0] pt-3 text-left sm:w-auto sm:border-t-0 sm:pt-0 sm:text-right">
          <p className="text-[11px] font-medium text-[#6B7280]">Tested & Certified by</p>
          <p className="text-xs font-bold text-[#1F2937]">{labScientist}</p>
          <p className="text-[11px] text-[#6B7280]">{labName}</p>
        </div>
      </div>
    </div>
  );
}
