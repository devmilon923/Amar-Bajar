"use client";

import * as React from "react";
import { Clock, Sun, Sunset, Moon, SlidersHorizontal, ChevronUp, ChevronDown } from "lucide-react";
import { useCart, SimulatedTimeOfDay } from "@/components/cart/CartContext";

export function DemoTimeSwitcher() {
  const { simulatedTime, setSimulatedTime } = useCart();
  const [isOpen, setIsOpen] = React.useState(false);

  const options: {
    id: SimulatedTimeOfDay;
    title: string;
    sub: string;
    icon: typeof Sun;
    badge: string;
  }[] = [
    {
      id: "day",
      title: "স্বাভাবিক সময় (সকাল ১০টা - ৩টা)",
      sub: "আজ বিকেল ৪টা-৫টা Standard ডেলিভারি সক্রিয়",
      icon: Sun,
      badge: "নরমাল মোড",
    },
    {
      id: "post3pm",
      title: "বিকেল ৩টার পর (> 3:00 PM)",
      sub: "Standard ডেলিভারি স্বয়ংক্রিয়ভাবে আগামীকালের স্লটে",
      icon: Sunset,
      badge: "পরের দিন স্লট",
    },
    {
      id: "post8pm",
      title: "রাত ৮টার পর (> 8:00 PM)",
      sub: "কাঁচাবাজার কাটঅফ: শুধু নিজস্ব স্টক, গ্যাস ও OTC চালু",
      icon: Moon,
      badge: "স্টক গার্ডরেইল",
    },
  ];

  const currentOption = options.find((o) => o.id === simulatedTime) || options[0];
  const CurrentIcon = currentOption.icon;

  return (
    <div className="fixed top-18 right-3 md:top-auto md:bottom-5 md:left-4 md:right-auto z-40 select-none">
      {/* Expanded Menu */}
      {isOpen && (
        <div className="mt-2 md:mt-0 md:mb-2 w-72 sm:w-80 rounded-sm bg-white border border-slate-200 shadow-2xl p-3 animate-in fade-in slide-in-from-top-2 md:slide-in-from-bottom-2 duration-150">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <SlidersHorizontal className="size-3.5 text-emerald-600" />
              <span>ক্লায়েন্ট ডেমো টাইম সিমুলেটর</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="size-5 flex items-center justify-center text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              ✕
            </button>
          </div>

          <p className="text-[10px] text-slate-500 mb-2 leading-relaxed">
            `Main Outline.md`-এর সময় ও স্টক গার্ডরেইল ক্লায়েন্টকে ডেমো দেখানোর জন্য সময় নির্বাচন করুন:
          </p>

          <div className="space-y-1.5">
            {options.map((opt) => {
              const Icon = opt.icon;
              const isSelected = simulatedTime === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSimulatedTime(opt.id);
                    setIsOpen(false);
                  }}
                  className={`w-full p-2 rounded-sm border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                    isSelected
                      ? "border-emerald-600 bg-emerald-50/60 shadow-2xs"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <Icon className={`size-4 mt-0.5 shrink-0 ${isSelected ? "text-emerald-700" : "text-slate-500"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 leading-tight">
                        {opt.title}
                      </span>
                      <span className={`text-[9px] font-semibold px-1.5 py-0.2 rounded-xs ${
                        isSelected ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-600"
                      }`}>
                        {opt.badge}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 block mt-0.5 leading-snug">
                      {opt.sub}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Trigger Button Pill */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-900 text-white shadow-lg border border-slate-700 text-xs font-semibold backdrop-blur-xs transition-all cursor-pointer group"
        title="ডেলিভারি কাটঅফ টাইম সিমুলেশন"
      >
        <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
        <CurrentIcon className="size-3.5 text-emerald-400" />
        <span className="text-[11px] font-medium hidden sm:inline text-slate-300">ডেমো সময়:</span>
        <span className="text-xs font-bold text-white">{currentOption.badge}</span>
        {isOpen ? <ChevronDown className="size-3 text-slate-400" /> : <ChevronUp className="size-3 text-slate-400" />}
      </button>
    </div>
  );
}

export default DemoTimeSwitcher;

