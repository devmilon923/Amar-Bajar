"use client";

import * as React from "react";
import Image from "next/image";
import { Flame, CheckCircle2, Scale, ShieldCheck, ArrowRight, RotateCcw, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GAS_BRANDS, GasBrand } from "@/lib/data/products";
import { useCart } from "@/components/cart/CartContext";

interface GasBookingSectionProps {
  onDirectGasOrder?: (brand: string, type: "refill" | "new", price: number) => void;
}

export function GasBookingSection({ onDirectGasOrder }: GasBookingSectionProps) {
  const { openGasModal } = useCart();
  const [selectedBrand, setSelectedBrand] = React.useState<GasBrand>(GAS_BRANDS[0]);
  const [selectedSize, setSelectedSize] = React.useState<"12kg" | "35kg">("12kg");
  const [orderType, setOrderType] = React.useState<"refill" | "new">("refill");

  const sizePricing = selectedBrand.sizes[selectedSize];
  const currentPrice = orderType === "refill" ? sizePricing.refillPrice : sizePricing.newPrice;

  const handleLaunchModal = () => {
    openGasModal(selectedBrand.id, selectedSize, orderType);
    onDirectGasOrder?.(selectedBrand.fullName, orderType, currentPrice);
  };

  return (
    <section id="gas" className="py-8 sm:py-12 bg-white border-b border-slate-200/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Title -> Description */}
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <div className="size-6 flex items-center justify-center">
              <Image
                src="/hero/gas.png"
                alt="এলপি গ্যাস সিলিন্ডার"
                width={24}
                height={24}
                className="h-6 w-auto object-contain"
              />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              এলপি গ্যাস সিলিন্ডার এক্সপ্রেস বুকিং
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            ১২ কেজি পারিবারিক ও ৩৫ কেজি কমার্শিয়াল সিলিন্ডার • দরজায় ডিজিটাল স্কেলে ওজন মেপে খালি সিলিন্ডার বদলে রিফিল অথবা নতুন প্যাকেজ বুঝে নিন।
          </p>
        </div>

        {/* 4-Step Clear Ordering Experience */}
        <div className="rounded-sm border border-slate-200/90 bg-white p-4 sm:p-7 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            
            {/* Visual Cylinder Summary Box (Left) */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-5 bg-slate-50/80 rounded-sm border border-slate-200 text-center">
              <div className="relative size-40 sm:size-48 flex items-center justify-center mb-2">
                <Image
                  src={selectedBrand.image}
                  alt={selectedBrand.fullName}
                  width={180}
                  height={180}
                  className="size-full object-contain select-none transition-all duration-150"
                  priority
                />
              </div>

              <h3 className="text-base font-bold text-slate-900 mt-1">{selectedBrand.fullName}</h3>
              <span className="text-xs text-orange-700 font-semibold mt-0.5">{selectedBrand.tagline}</span>
              <span className="text-[11px] text-slate-500 font-medium mt-0.5">
                {sizePricing.weightNet} • {sizePricing.sla}
              </span>

              <div className="mt-4 pt-3 border-t border-slate-200/80 w-full flex items-center justify-around text-xs text-slate-600">
                <span className="flex items-center gap-1 font-medium">
                  <Scale className="size-3.5 text-emerald-600" />
                  ওজন মেপে নিন
                </span>
                <span className="flex items-center gap-1 font-medium">
                  <ShieldCheck className="size-3.5 text-emerald-600" />
                  নিরাপত্তা সিলযুক্ত
                </span>
              </div>
            </div>

            {/* Interactive Workflow (Right) */}
            <div className="lg:col-span-8 space-y-5">
              
              {/* Step 1: Select Cylinder Brand */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    ধাপ ১: সিলিন্ডার ব্র্যান্ড বেছে নিন
                  </label>
                  <span className="text-[11px] text-slate-500">সকল ব্র্যান্ড অনুমোদিত</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                  {GAS_BRANDS.map((brand) => {
                    const isSelected = selectedBrand.id === brand.id;
                    const bPrice = brand.sizes[selectedSize].refillPrice;
                    return (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() => setSelectedBrand(brand)}
                        className={`h-11 px-3 rounded-sm border text-xs transition-all duration-150 cursor-pointer flex flex-col items-center justify-center ${
                          isSelected
                            ? "bg-orange-50/50 text-slate-900 border-orange-400/80 font-semibold"
                            : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200 font-medium"
                        }`}
                      >
                        <span>{brand.name}</span>
                        <span className={`text-[10px] tabular-nums ${isSelected ? "text-orange-700 font-semibold" : "text-slate-400"}`}>
                          ৳{bPrice.toLocaleString()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Select Size (12kg vs 35kg) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    ধাপ ২: সিলিন্ডার সাইজ নির্বাচন
                  </label>
                  <span className="text-[11px] text-slate-500">পারিবারিক বা কমার্শিয়াল</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div
                    onClick={() => setSelectedSize("12kg")}
                    className={`p-3 rounded-sm border cursor-pointer select-none transition-all duration-150 ${
                      selectedSize === "12kg"
                        ? "border-orange-400/80 bg-orange-50/35 text-slate-900"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-xs font-semibold text-slate-900">১২ কেজি স্ট্যান্ডার্ড</span>
                      <span className="text-[10px] text-orange-700 font-medium">পারিবারিক</span>
                    </div>
                    <span className="text-[11px] text-slate-500 block">
                      বাসাবাড়ির নিয়মিত রান্নার জন্য আদর্শ
                    </span>
                  </div>

                  <div
                    onClick={() => setSelectedSize("35kg")}
                    className={`p-3 rounded-sm border cursor-pointer select-none transition-all duration-150 ${
                      selectedSize === "35kg"
                        ? "border-orange-400/80 bg-orange-50/35 text-slate-900"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-xs font-semibold text-slate-900">৩৫ কেজি কমার্শিয়াল</span>
                      <span className="text-[10px] text-orange-700 font-medium">ভারী সিলিন্ডার</span>
                    </div>
                    <span className="text-[11px] text-slate-500 block">
                      রেস্তোরাঁ ও যৌথ পরিবারের রান্নার জন্য
                    </span>
                  </div>
                </div>
              </div>

              {/* Step 3: Select Package Type (Refill vs New) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    ধাপ ৩: প্যাকেজ নির্বাচন করুন
                  </label>
                  <span className="text-[11px] text-orange-700 font-semibold flex items-center gap-1">
                    <RotateCcw className="size-3" />
                    খালি সিলিন্ডার বিনিময় প্রয়োজন
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  
                  {/* Option A: Refill with exchange */}
                  <div
                    onClick={() => setOrderType("refill")}
                    className={`p-3.5 rounded-sm border cursor-pointer transition-all duration-150 select-none ${
                      orderType === "refill"
                        ? "border-emerald-500/70 bg-emerald-50/25"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs sm:text-sm font-semibold text-slate-900">
                        খালি সিলিন্ডার দিয়ে রিফিল
                      </span>
                      <span className={`size-3.5 rounded-full border flex items-center justify-center ${
                        orderType === "refill" ? "border-emerald-600" : "border-slate-300"
                      }`}>
                        {orderType === "refill" && <span className="size-2 rounded-full bg-emerald-600" />}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      বাসায় যেকোনো ব্র্যান্ডের খালি সিলিন্ডার থাকলে তা বদলে ভর্তি সিলিন্ডার বুঝে নিন।
                    </p>
                    <div className="mt-2 text-sm font-bold text-slate-900 tabular-nums">
                      ৳{sizePricing.refillPrice.toLocaleString()}
                    </div>
                  </div>

                  {/* Option B: New Cylinder Package */}
                  <div
                    onClick={() => setOrderType("new")}
                    className={`p-3.5 rounded-sm border cursor-pointer transition-all duration-150 select-none ${
                      orderType === "new"
                        ? "border-emerald-500/70 bg-emerald-50/25"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs sm:text-sm font-semibold text-slate-900">
                        নতুন প্যাকেজ (সিলিন্ডারসহ)
                      </span>
                      <span className={`size-3.5 rounded-full border flex items-center justify-center ${
                        orderType === "new" ? "border-emerald-600" : "border-slate-300"
                      }`}>
                        {orderType === "new" && <span className="size-2 rounded-full bg-emerald-600" />}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      খালি সিলিন্ডার না থাকলে সম্পূর্ণ নতুন সিলিন্ডার বডি ও গ্যাস সংযোগ পাবেন।
                    </p>
                    <div className="mt-2 text-sm font-bold text-slate-900 tabular-nums">
                      ৳{sizePricing.newPrice.toLocaleString()}
                    </div>
                  </div>

                </div>
              </div>

              {/* Step 4: Action & Summary */}
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-500 font-medium block">
                    নির্বাচিত: <strong className="text-slate-900">{selectedBrand.fullName}</strong> ({selectedSize === "12kg" ? "১২ কেজি" : "৩৫ কেজি"} • {orderType === "refill" ? "রিফিল" : "নতুন সিলিন্ডার"})
                  </span>
                  <div className="text-2xl font-extrabold text-slate-900 mt-0.5">
                    মোট: ৳{currentPrice.toLocaleString()}
                  </div>
                </div>

                <Button
                  size="lg"
                  onClick={handleLaunchModal}
                  className="h-11 px-6 font-bold text-sm bg-orange-600 hover:bg-orange-700 text-white transition-all duration-150 cursor-pointer shadow-xs flex items-center gap-2"
                >
                  <Flame className="size-4" />
                  <span>গ্যাস এক্সপ্রেস ডেলিভারি অর্ডার</span>
                  <ArrowRight className="size-4" />
                </Button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default GasBookingSection;
