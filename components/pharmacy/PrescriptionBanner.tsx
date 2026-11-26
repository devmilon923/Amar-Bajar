"use client";

import * as React from "react";
import { UploadCloud, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface PrescriptionBannerProps {
  onOpen: () => void;
  className?: string;
}

/**
 * Clean, calm prescription upload strip used on both the landing Pharmacy
 * section and the dedicated /pharmacy catalog page.
 */
export function PrescriptionBanner({
  onOpen,
  className = "",
}: PrescriptionBannerProps) {
  return (
    <div
      className={`rounded-sm border border-slate-200/90 bg-white px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 ${className}`}
    >
      <div className="flex items-start sm:items-center gap-3 min-w-0">
        <div className="size-9 rounded-sm bg-sky-50 border border-sky-200/60 text-sky-700 flex items-center justify-center shrink-0">
          <FileText className="size-4" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-[13px] sm:text-sm font-bold text-slate-900 leading-snug">
              প্রেসক্রিপশন দিয়ে ওষুধ অর্ডার করুন
            </h3>
            <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded-xs bg-sky-50 text-sky-700 border border-sky-200/70">
              ১০% ছাড়
            </span>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-relaxed">
            ছবি পাঠালে রেজিস্টার্ড ফার্মাসিস্ট যাচাই করে কল বা মেসেজে জানিয়ে দেবেন।
          </p>
        </div>
      </div>

      <div className="shrink-0 w-full sm:w-auto">
        <Button
          size="sm"
          type="button"
          onClick={onOpen}
          className="w-full sm:w-auto h-9 px-4 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs rounded-sm cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <UploadCloud className="size-3.5" />
          <span>প্রেসক্রিপশন আপলোড করুন</span>
        </Button>
      </div>
    </div>
  );
}

export default PrescriptionBanner;
