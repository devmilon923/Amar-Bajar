"use client";

import * as React from "react";
import Image from "next/image";
import {
  X,
  Flame,
  CheckCircle2,
  Clock,
  Phone,
  User,
  MapPin,
  Scale,
  ShieldCheck,
  RotateCcw,
  Truck,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GAS_BRANDS, GasBrand } from "@/lib/data/products";
import { useCart } from "@/components/cart/CartContext";

export function GasCheckoutModal() {
  const { isGasModalOpen, closeGasModal, gasParams, setGasParams } = useCart();

  const [name, setName] = React.useState("তাহমিদ হাসান");
  const [phone, setPhone] = React.useState("01712-345678");
  const [address, setAddress] = React.useState("বাড়ি #১২, রোড #৪, ধানমন্ডি, ঢাকা");
  const [emptyBrandNote, setEmptyBrandNote] = React.useState("বসুন্ধরা খালি সিলিন্ডার আছে");
  const [instructions, setInstructions] = React.useState("ডিজিটাল স্কেলে ওজন মেপে দিবেন");
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [orderId, setOrderId] = React.useState("");

  // Find currently selected brand
  const selectedBrand =
    GAS_BRANDS.find((b) => b.id === gasParams.brandId) || GAS_BRANDS[0];
  const sizeOption = selectedBrand.sizes[gasParams.size];
  const price =
    gasParams.type === "refill" ? sizeOption.refillPrice : sizeOption.newPrice;

  // Close on Escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeGasModal();
    };
    if (isGasModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isGasModalOpen, closeGasModal]);

  if (!isGasModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = `GAS-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generated);
    setIsSubmitted(true);
  };

  const handleFinish = () => {
    setIsSubmitted(false);
    closeGasModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-150 animate-in fade-in"
        onClick={closeGasModal}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-white rounded-sm shadow-2xl border border-slate-200 z-50 animate-in fade-in zoom-in-95 duration-150 scrollbar-thin">
        
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-4 sm:px-6 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-6 flex items-center justify-center">
              <Image
                src="/hero/gas.png"
                alt="এলপি গ্যাস"
                width={22}
                height={22}
                className="size-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                {isSubmitted ? "গ্যাস এক্সপ্রেস অর্ডার স্ট্যাটাস" : "এলপি গ্যাস ১-ক্লিক এক্সপ্রেস বুকিং"}
              </h3>
              <span className="text-[10px] text-orange-700 font-semibold">
                স্ট্যান্ডঅ্যালন এক্সপ্রেস ডেলিভারি • দরজায় ওজন যাচাই
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={closeGasModal}
            className="size-8 flex items-center justify-center rounded-sm text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="size-4.5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Cylinder Selection Capsule */}
              <div className="p-3.5 rounded-sm bg-orange-50/60 border border-orange-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="size-12 rounded-sm bg-white border border-orange-200 p-1 flex items-center justify-center shrink-0">
                    <Image
                      src={selectedBrand.image}
                      alt={selectedBrand.fullName}
                      width={44}
                      height={44}
                      className="size-full object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      {selectedBrand.fullName} ({gasParams.size === "12kg" ? "১২ কেজি" : "৩৫ কেজি কমার্শিয়াল"})
                    </h4>
                    <span className="text-[11px] text-orange-800 font-semibold block mt-0.5">
                      {gasParams.type === "refill" ? "খালি সিলিন্ডার দিয়ে রিফিল" : "সম্পূর্ণ নতুন সিলিন্ডার সংযোগ"}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-500 block">মোট মূল্য</span>
                  <span className="text-base font-extrabold text-slate-900">
                    ৳{price.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Step 1: Size Switcher (12kg vs 35kg) */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1.5">
                  সিলিন্ডারের সাইজ পরিবর্তন করুন
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGasParams((prev) => ({ ...prev, size: "12kg" }))}
                    className={`p-2.5 rounded-sm border text-xs font-semibold cursor-pointer transition-all flex flex-col items-center justify-center ${
                      gasParams.size === "12kg"
                        ? "border-orange-400/80 bg-orange-50/50 text-slate-900"
                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <span>১২ কেজি স্ট্যান্ডার্ড</span>
                    <span className={`text-[10px] mt-0.5 ${gasParams.size === "12kg" ? "text-orange-700" : "text-slate-400"}`}>
                      পারিবারিক রান্নার জন্য
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGasParams((prev) => ({ ...prev, size: "35kg" }))}
                    className={`p-2.5 rounded-sm border text-xs font-semibold cursor-pointer transition-all flex flex-col items-center justify-center ${
                      gasParams.size === "35kg"
                        ? "border-orange-400/80 bg-orange-50/50 text-slate-900"
                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <span>৩৫ কেজি কমার্শিয়াল</span>
                    <span className={`text-[10px] mt-0.5 ${gasParams.size === "35kg" ? "text-orange-700" : "text-slate-400"}`}>
                      রেস্তোরাঁ ও বড় পরিবারের
                    </span>
                  </button>
                </div>
              </div>

              {/* Step 2: Package Type Switcher (Refill vs New) */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1.5">
                  প্যাকেজ নির্বাচন
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <div
                    onClick={() => setGasParams((prev) => ({ ...prev, type: "refill" }))}
                    className={`p-2.5 rounded-sm border cursor-pointer select-none text-xs transition-all ${
                      gasParams.type === "refill"
                        ? "border-emerald-500/70 bg-emerald-50/25 text-slate-900 font-semibold"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-semibold">খালি সিলিন্ডার দিয়ে রিফিল</span>
                      <RotateCcw className="size-3 text-orange-600" />
                    </div>
                    <span className="text-[10px] text-slate-500 block">
                      ৳{sizeOption.refillPrice} (বিনিময় আবশ্যক)
                    </span>
                  </div>

                  <div
                    onClick={() => setGasParams((prev) => ({ ...prev, type: "new" }))}
                    className={`p-2.5 rounded-sm border cursor-pointer select-none text-xs transition-all ${
                      gasParams.type === "new"
                        ? "border-emerald-500/70 bg-emerald-50/25 text-slate-900 font-semibold"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-bold">নতুন সিলিন্ডার সংযোগ</span>
                      <ShieldCheck className="size-3 text-emerald-600" />
                    </div>
                    <span className="text-[10px] text-slate-500 block">
                      ৳{sizeOption.newPrice} (খালি সিলিন্ডার ছাড়া)
                    </span>
                  </div>
                </div>
              </div>

              {/* If refill: ask for empty cylinder brand */}
              {gasParams.type === "refill" && (
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center justify-between">
                    <span>আপনার কাছে থাকা খালি সিলিন্ডারের ব্র্যান্ড *</span>
                    <span className="text-[10px] text-emerald-700 font-semibold">যেকোনো ব্র্যান্ড গ্রহণযোগ্য</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={emptyBrandNote}
                    onChange={(e) => setEmptyBrandNote(e.target.value)}
                    placeholder="যেমন: বসুন্ধরা, ওমেরা, বেক্সিমকো, যমুনা"
                    className="w-full h-9 px-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600"
                  />
                </div>
              )}

              {/* Customer Delivery Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1">
                    <User className="size-3.5 text-slate-400" />
                    <span>গ্রাহকের নাম *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="আপনার নাম"
                    className="w-full h-9 px-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1">
                    <Phone className="size-3.5 text-slate-400" />
                    <span>মোবাইল নম্বর *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="০১৭১২-৩৪৫৬৭৮"
                    className="w-full h-9 px-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1">
                  <MapPin className="size-3.5 text-slate-400" />
                  <span>ডেলিভারি ঠিকানা (বাসা / দোকান) *</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="বাড়ি নম্বর, তলা, রোড, এলাকা"
                  className="w-full p-2.5 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  বিশেষ নির্দেশিকা (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="যেমন: ওজন মেপে দিবেন, কত তলায় উঠবে"
                  className="w-full h-9 px-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600"
                />
              </div>

              {/* Delivery Assurance Strip */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-600 space-y-1">
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <Scale className="size-4 text-emerald-600" />
                  <span>দরজায় ডিজিটাল স্কেলে ওজন যাচাই</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  ডেলিভারিম্যানের সামনে খালি ও ভর্তি সিলিন্ডারের ওজন স্কেলে মেপে সিল দেখে তবেই ক্যাশ পরিশোধ করবেন।
                </p>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-11 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm rounded-sm shadow-xs cursor-pointer flex items-center justify-center gap-2"
                >
                  <Flame className="size-4" />
                  <span>গ্যাস এক্সপ্রেস অর্ডার নিশ্চিত করুন (৳{price.toLocaleString()})</span>
                  <ArrowRight className="size-4" />
                </Button>
              </div>

            </form>
          ) : (
            /* GAS ORDER SUCCESS SCREEN */
            <div className="space-y-4 text-center py-2 animate-in fade-in duration-200">
              <div className="size-14 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mx-auto shadow-xs">
                <Flame className="size-8" />
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700 bg-orange-50 px-2.5 py-0.5 rounded-sm">
                  গ্যাস এক্সপ্রেস অর্ডার সফল
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
                  অর্ডার আইডি: {orderId}
                </h3>
                <p className="text-xs text-slate-600 mt-1 max-w-sm mx-auto">
                  {selectedBrand.fullName} ({gasParams.size === "12kg" ? "১২ কেজি" : "৩৫ কেজি"}) এক্সপ্রেস ভ্যানে পাঠানো হচ্ছে।
                </p>
              </div>

              {/* SLA Capsule */}
              <div className="p-3 rounded-sm bg-orange-50/70 border border-orange-200 text-left text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-slate-500 font-medium">প্রত্যাশিত ডেলিভারি সময়:</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-xs bg-orange-100 text-orange-800">
                    ৩০ মিনিটে এক্সপ্রেস ভ্যান
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
                  <Truck className="size-4 text-orange-600" />
                  <span>স্থানীয় ডিপো থেকে সরাসরি আপনার ঠিকানায়</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-2 pt-2 border-t border-orange-200/80">
                  ঠিকানা: {address} • {phone}
                </div>
              </div>

              {/* Reminder Alert */}
              {gasParams.type === "refill" && (
                <div className="p-2.5 rounded-sm bg-amber-50 border border-amber-200 text-left text-[11px] text-amber-900 flex items-start gap-2">
                  <AlertCircle className="size-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>খালি সিলিন্ডার প্রস্তুত রাখুন: </strong>
                    রাইডার পৌঁছালে আপনার ({emptyBrandNote}) খালি সিলিন্ডারটি দরজায় দিয়ে ওজন মেপে ভর্তি সিলিন্ডার বুঝে নিন।
                  </div>
                </div>
              )}

              {/* Payment & Doorstep Scale Notice */}
              <div className="p-3.5 rounded-sm bg-white border border-slate-200 text-left space-y-2 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Scale className="size-4 text-orange-600" />
                    <span>দরজায় ডিজিটাল স্কেলে ওজন যাচাই</span>
                  </span>
                  <span className="text-sm font-black text-orange-700">
                    বিল: ৳{price}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  আমাদের ভ্যান প্রতিনিধি আপনার দরজায় ডিজিটাল স্কেল দিয়ে সিলিন্ডারের সঠিক ওজন মেপে বুঝিয়ে দেবে। পণ্য যাচাই করে নগদ বিল পরিশোধ করুন।
                </p>
              </div>

              {/* Close Button */}
              <div className="pt-2">
                <Button
                  onClick={handleFinish}
                  className="w-full h-10 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-sm cursor-pointer"
                >
                  হোমপেজে ফিরে যান
                </Button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default GasCheckoutModal;

