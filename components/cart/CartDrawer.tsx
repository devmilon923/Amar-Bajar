"use client";

import * as React from "react";
import Image from "next/image";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  UploadCloud,
  FileCheck,
  CheckCircle2,
  Clock,
  Zap,
  ArrowRight,
  AlertTriangle,
  Info,
} from "lucide-react";
import { useCart, DeliveryType } from "./CartContext";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const {
    items,
    cartCount,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    isCartOpen,
    closeCart,
    openCheckout,
    addItem,
    decrementItem,
    removeItem,
    clearCart,
    prescriptionFile,
    setPrescriptionFile,
    setItemPrescription,
    hasMissingPrescriptions,
    hasPrescriptionRequiredItems,
    hasFreshItems,
    deliveryType,
    setDeliveryType,
    simulatedTime,
  } = useCart();

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Close on Escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    if (isCartOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPrescriptionFile(file.name);
    }
  };

  const handleSampleRxUpload = () => {
    setPrescriptionFile("prescribed_rx_sample.jpg");
  };

  const hasFreshItemsBlockedByNight = simulatedTime === "post8pm" && hasFreshItems;
  const canProceedToCheckout =
    items.length > 0 && !hasMissingPrescriptions && !hasFreshItemsBlockedByNight;

  // Determine standard delivery slot text based on time guardrail
  const standardSlotText =
    simulatedTime === "post3pm"
      ? "আগামীকাল বিকেল ৪টা – ৫টা স্লট"
      : "আজ বিকেল ৪টা – ৫টা ডেলিভারি (বিকেল ৩টার আগের অর্ডার)";

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-150 animate-in fade-in"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-white border-l border-slate-200 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-150">
          
          {/* 1. Header (Mobile thumb friendly) */}
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-sm bg-emerald-50 text-emerald-700">
                <ShoppingBag className="size-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900">আপনার শপিং ব্যাগ</h2>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                    {cartCount}টি পণ্য
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 font-medium">
                  বাজার ও ওষুধ কম্বাইন্ড ডেলিভারি
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={closeCart}
              className="size-8 flex items-center justify-center rounded-sm text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* 2. Scrollable Cart Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 scrollbar-thin">
            
            {/* Empty State */}
            {items.length === 0 ? (
              <div className="text-center py-16 px-4">
                <div className="size-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                  <ShoppingBag className="size-8" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">আপনার ব্যাগটি এখন খালি</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                  প্রতিদিনের কাঁচাবাজার, নিত্যপণ্য ও প্রয়োজনীয় ওষুধ অর্ডার করতে ব্রাউজ করুন।
                </p>
                <div className="mt-5 flex flex-col sm:flex-row gap-2 justify-center">
                  <button
                    type="button"
                    onClick={closeCart}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-sm text-xs font-bold transition-colors cursor-pointer"
                  >
                    কাঁচাবাজার দেখুন
                  </button>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-sm text-xs font-bold transition-colors cursor-pointer"
                  >
                    ওষুধ খুঁজুন
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Two-Track Informational Banner */}
                <div className="p-3 rounded-sm bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="leading-relaxed">
                    <strong className="text-emerald-900 font-bold">নিরাপদ ডেলিভারি গ্যারান্টি: </strong>
                    পণ্যভেদে আড়ত ও নিজস্ব গোডাউন স্টক থেকে নির্ধারিত সময়ে ডেলিভারি নিশ্চিত করা হয়।
                  </div>
                </div>

                {/* Items List */}
                <div className="space-y-3">
                  {items.map((item) => {
                    const isMedicine = item.productType === "medicine" || item.prescriptionRequired;

                    return (
                      <div
                        key={item.id}
                        className={`p-3 rounded-sm border transition-all ${
                          isMedicine
                            ? item.prescriptionFile
                              ? "bg-slate-50/90 border-slate-200"
                              : "bg-amber-50/40 border-amber-200 shadow-2xs"
                            : "bg-white border-slate-200/90"
                        }`}
                      >
                        {/* Upper row: Thumbnail + Details + Stepper */}
                        <div className="flex items-center justify-between gap-3">
                          {/* Product Thumbnail */}
                          <div className="relative size-14 sm:size-16 rounded-sm bg-white border border-slate-200/80 p-1 shrink-0 flex items-center justify-center overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.bengaliName}
                              width={60}
                              height={60}
                              className="size-full object-contain select-none"
                            />
                          </div>

                          {/* Product Info */}
                          <div className="flex-1 min-w-0 pr-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-[10px] text-slate-500 font-semibold">
                                {item.unit}
                              </span>
                              {item.isFresh && (
                                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-xs bg-emerald-100 text-emerald-800">
                                  তাজা পণ্য
                                </span>
                              )}
                              {isMedicine && (
                                <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-xs border ${
                                  item.prescriptionFile
                                    ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                                    : "bg-amber-100 text-amber-900 border-amber-300"
                                }`}>
                                  {item.prescriptionFile ? "প্রেসক্রিপশন যুক্ত" : "প্রেসক্রিপশন আবশ্যক"}
                                </span>
                              )}
                            </div>

                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate mt-0.5" title={item.bengaliName}>
                              {item.bengaliName}
                            </h4>

                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs font-extrabold text-slate-900">
                                ৳{item.price * item.quantity}
                              </span>
                              <span className="text-[10px] text-slate-400">
                                (৳{item.price} × {item.quantity})
                              </span>
                            </div>
                          </div>

                          {/* Stepper */}
                          <div className="flex items-center border border-slate-200 rounded-sm bg-white shadow-2xs shrink-0">
                            <button
                              type="button"
                              onClick={() => decrementItem(item.id)}
                              className="size-7 sm:size-8 flex items-center justify-center text-slate-600 hover:text-emerald-700 hover:bg-slate-50 transition-colors cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              {item.quantity === 1 ? (
                                <Trash2 className="size-3 text-red-500" />
                              ) : (
                                <Minus className="size-3" />
                              )}
                            </button>
                            <span className="px-1.5 text-xs font-bold text-slate-900 min-w-[20px] text-center select-none">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => addItem(item as any, item.productType)}
                              className="size-7 sm:size-8 flex items-center justify-center text-slate-600 hover:text-emerald-700 hover:bg-slate-50 transition-colors cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="size-3" />
                            </button>
                          </div>
                        </div>

                        {/* Product-Wise Prescription Upload Strip (Feedback 1) */}
                        {isMedicine && (
                          <div className="mt-2.5 pt-2 border-t border-dashed border-slate-200/90">
                            {item.prescriptionFile ? (
                              <div className="p-2 rounded-sm bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs text-emerald-800">
                                <div className="flex items-center gap-1.5 min-w-0 pr-1">
                                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                                  <span className="truncate text-[11px] font-semibold">
                                    {item.prescriptionFile}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <label className="text-[10px] text-emerald-700 hover:text-emerald-900 underline font-bold cursor-pointer">
                                    <span>পরিবর্তন</span>
                                    <input
                                      type="file"
                                      accept="image/*,.pdf"
                                      className="hidden"
                                      onChange={(e) => {
                                        const f = e.target.files?.[0];
                                        if (f) setItemPrescription(item.id, f.name);
                                      }}
                                    />
                                  </label>
                                  <span className="text-slate-300">|</span>
                                  <button
                                    type="button"
                                    onClick={() => setItemPrescription(item.id, null)}
                                    className="text-[10px] text-red-600 hover:text-red-800 font-bold cursor-pointer"
                                  >
                                    মুছুন
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="p-2.5 rounded-sm border border-amber-300 bg-amber-50/70 text-xs">
                                <div className="flex items-center justify-between mb-1.5">
                                  <span className="text-[11px] font-bold text-amber-950 flex items-center gap-1.5">
                                    <AlertTriangle className="size-3.5 text-amber-600 shrink-0" />
                                    <span>এই ওষুধের প্রেসক্রিপশন আবশ্যক</span>
                                  </span>
                                  <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-xs text-red-700 bg-red-100 border border-red-200">
                                    বাধ্যতামূলক
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <label className="flex-1 h-7.5 rounded-sm bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] cursor-pointer shadow-2xs flex items-center justify-center gap-1.5 transition-colors">
                                    <UploadCloud className="size-3.5" />
                                    <span>প্রেসক্রিপশন আপলোড</span>
                                    <input
                                      type="file"
                                      accept="image/*,.pdf"
                                      className="hidden"
                                      onChange={(e) => {
                                        const f = e.target.files?.[0];
                                        if (f) setItemPrescription(item.id, f.name);
                                      }}
                                    />
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => setItemPrescription(item.id, `rx_${item.id}_sample.jpg`)}
                                    className="h-7.5 px-2.5 border border-amber-300 bg-white hover:bg-amber-100 text-amber-900 rounded-sm text-[10px] font-semibold cursor-pointer shrink-0 transition-colors shadow-2xs"
                                    title="ডেমো টেস্টের জন্য নমুনা প্রেসক্রিপশন যুক্ত করুন"
                                  >
                                    ডেমো প্রেসক্রিপশন
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Clear Cart Button */}
                <div className="pt-2 text-right">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-[11px] text-slate-400 hover:text-red-600 transition-colors cursor-pointer inline-flex items-center gap-1"
                  >
                    <Trash2 className="size-3" />
                    <span>সব খালি করুন</span>
                  </button>
                </div>

                {/* Night Cutoff Guardrail Warning */}
                {hasFreshItemsBlockedByNight && (
                  <div className="p-3 rounded-sm bg-red-50 border border-red-300 text-xs text-red-950 flex items-start gap-2.5">
                    <AlertTriangle className="size-4 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold text-red-900">রাত ৮টার পর তাজা কাঁচাবাজারের আড়ত বন্ধ:</strong>
                      <span className="leading-relaxed text-[11px] block mt-0.5">
                        আড়ত বন্ধ থাকায় তাজা শাকসবজি বা তাজা মাছ-মাংসের ডেলিভারি স্থগিত। অনুগ্রহ করে তাজা পণ্যগুলো রিমুভ করুন। রাত ৮টার পর শুধুমাত্র নিজস্ব স্টকে থাকা শুকনো বাজার (চাল, ডাল, তেল), মসলা, ফ্রোজেন পণ্য, গ্যাস ও ওষুধ এক্সপ্রেস ডেলিভারি হবে।
                      </span>
                    </div>
                  </div>
                )}

                {/* 4. DELIVERY OPTION SELECTION (Section 3.ক.2) */}
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1">
                      <Clock className="size-3.5 text-emerald-600" />
                      <span>ডেলিভারি পদ্ধতি বেছে নিন</span>
                    </label>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {hasFreshItems ? "Express আবশ্যক" : "পছন্দসই সময়"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    
                    {/* Option 1: Standard Delivery */}
                    <div
                      onClick={() => {
                        if (!hasFreshItems) setDeliveryType("standard");
                      }}
                      className={`p-3 rounded-sm border transition-all duration-150 select-none ${
                        hasFreshItems
                          ? "opacity-50 cursor-not-allowed bg-slate-50 border-slate-200"
                          : deliveryType === "standard"
                          ? "border-2 border-emerald-600 bg-emerald-50/30 shadow-xs cursor-pointer"
                          : "border border-slate-200 bg-white hover:border-slate-300 cursor-pointer"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`size-3.5 rounded-full border flex items-center justify-center ${
                            deliveryType === "standard" && !hasFreshItems ? "border-emerald-600" : "border-slate-300"
                          }`}>
                            {deliveryType === "standard" && !hasFreshItems && (
                              <span className="size-2 rounded-full bg-emerald-600" />
                            )}
                          </span>
                          <div>
                            <span className="text-xs font-bold text-slate-900 block">
                              Standard Delivery (সাশ্রয়ী)
                            </span>
                            <span className="text-[11px] text-emerald-700 font-semibold block mt-0.5">
                              {standardSlotText}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-slate-900">৳৩৫</span>
                      </div>
                      {hasFreshItems && (
                        <p className="text-[10px] text-amber-700 font-medium mt-1.5 flex items-center gap-1 pl-5">
                          <Info className="size-3 text-amber-600 shrink-0" />
                          কার্টে তাজা কাঁচাবাজার/মাছ-মাংস থাকায় শুধুমাত্র Express প্রযোজ্য।
                        </p>
                      )}
                    </div>

                    {/* Option 2: Express Delivery */}
                    <div
                      onClick={() => setDeliveryType("express")}
                      className={`p-3 rounded-sm border cursor-pointer transition-all duration-150 select-none ${
                        deliveryType === "express"
                          ? "border-2 border-emerald-600 bg-emerald-50/30 shadow-xs"
                          : "border border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`size-3.5 rounded-full border flex items-center justify-center ${
                            deliveryType === "express" ? "border-emerald-600" : "border-slate-300"
                          }`}>
                            {deliveryType === "express" && (
                              <span className="size-2 rounded-full bg-emerald-600" />
                            )}
                          </span>
                          <div>
                            <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                              <span>Express Delivery (জরুরি)</span>
                              <span className="text-[9px] px-1.5 py-0.2 rounded-xs bg-orange-100 text-orange-800 font-bold">
                                সুপারফাস্ট
                              </span>
                            </span>
                            <span className="text-[11px] text-slate-600 block mt-0.5">
                              ইনস্ট্যান্ট ৩০–৪৫ মিনিটে দ্রুত ডেলিভারি (সকাল ৮টা - রাত ১১টা)
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-slate-900">৳৬০</span>
                      </div>
                    </div>

                  </div>
                </div>

              </>
            )}

          </div>

          {/* 3. Sticky Bottom Footer Summary & Checkout Action */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50/90 sticky bottom-0 z-10 space-y-3">
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>পণ্য সাবটোটাল ({cartCount}টি আইটেম):</span>
                  <span className="font-semibold text-slate-900">৳{cartSubtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>
                    ডেলিভারি ফি ({deliveryType === "express" ? "Express" : "Standard"}):
                  </span>
                  <span className="font-semibold text-slate-900">৳{deliveryFee}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-200 text-sm font-bold text-slate-900">
                  <span>সর্বমোট প্রদেয়:</span>
                  <span className="text-emerald-700 text-base font-extrabold">
                    ৳{cartTotal}
                  </span>
                </div>
              </div>

              {/* Checkout Trigger */}
              <Button
                size="lg"
                onClick={openCheckout}
                disabled={!canProceedToCheckout}
                className={`w-full h-11 text-xs sm:text-sm font-bold rounded-sm shadow-xs transition-all duration-150 cursor-pointer flex items-center justify-center gap-2 ${
                  !canProceedToCheckout
                    ? hasFreshItemsBlockedByNight
                      ? "bg-red-600 hover:bg-red-600 text-white opacity-95 cursor-not-allowed"
                      : "bg-amber-600 hover:bg-amber-600 text-white opacity-90 cursor-not-allowed"
                    : "bg-emerald-600 hover:bg-emerald-700 text-white"
                }`}
              >
                {!canProceedToCheckout ? (
                  hasFreshItemsBlockedByNight ? (
                    <>
                      <AlertTriangle className="size-4" />
                      <span>তাজা পণ্য সরান (রাত ৮টার পর আড়ত বন্ধ)</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="size-4" />
                      <span>প্রেসক্রিপশন আপলোড করুন (বাধ্যতামূলক)</span>
                    </>
                  )
                ) : (
                  <>
                    <span>অর্ডার কনফার্মেশনে এগিয়ে যান</span>
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default CartDrawer;

