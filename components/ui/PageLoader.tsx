import React from "react";
import { Loader2 } from "lucide-react";

export default function PageLoader() {
  return (
    <div className="min-h-[60vh] w-full flex flex-col items-center justify-center bg-soft-cream/50">
      <div className="flex flex-col items-center gap-3 animate-in zoom-in-95 duration-500 fade-in">
        <div className="p-3 bg-white/80 rounded-2xl shadow-sm border border-botanical-green/10">
          <Loader2 className="w-8 h-8 animate-spin text-botanical-green" />
        </div>
        <p className="text-[11px] font-bold text-botanical-green/80 uppercase tracking-widest animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
}