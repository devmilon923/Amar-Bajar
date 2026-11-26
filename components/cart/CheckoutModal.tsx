"use client";

import * as React from "react";
import {
  X,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  User,
  CreditCard,
  Banknote,
  FileText,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { useCart } from "./CartContext";
import { Button } from "@/components/ui/button";

export interface CheckoutModalProps {
  packageScope?: "fresh" | "frozen" | null;
}

export function CheckoutModal({ packageScope }: CheckoutModalProps = {}) {
  const {
    items,
    cartCount,
    cartTotal,
    freshItems,
    frozenItems,
    freshSubtotal,
    frozenSubtotal,
    isCheckoutOpen,
    checkoutScope,
    closeCheckout,
    clearCart,
    clearFreshItems,
    clearFrozenItems,
    deliveryType,
    prescriptionFile,
    hasPrescriptionRequiredItems,
    isPost3PM,
    setLastPlacedOrder,
  } = useCart();

  const [name, setName] = React.useState("তাহমিদ হাসান");
  const [phone, setPhone] = React.useState("01712-345678");
  const [address, setAddress] = React.useState("বাড়ি #১২, রোড #৪, ধানমন্ডি, ঢাকা");
  const [notes, setNotes] = React.useState("গেট দিয়ে ঢুকে নিচতলায় বেল বাজাবেন");
  const [paymentMethod, setPaymentMethod] = React.useState<"cod" | "bkash">("cod");
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [generatedOrderId, setGeneratedOrderId] = React.useState("");
  const [submittedTotal, setSubmittedTotal] = React.useState<number | null>(null);
  const [submittedDeliveryType, setSubmittedDeliveryType] = React.useState<
    "standard" | "express" | null
  >(null);
  const [submittedScope, setSubmittedScope] = React.useState<
    "fresh" | "frozen" | null
  >(null);
  const [copiedText, setCopiedText] = React.useState<string | null>(null);

  const activeScope = packageScope ?? checkoutScope;
  const displayScope = submittedScope ?? activeScope;

  const scopedItems = React.useMemo(() => {
    if (activeScope === "fresh") return freshItems;
    if (activeScope === "frozen") return frozenItems;
    return items;
  }, [activeScope, freshItems, frozenItems, items]);

  const effectiveDeliveryType =
    activeScope === "fresh" ? "express" : deliveryType;

  const effectiveDeliveryFee = React.useMemo(() => {
    if (scopedItems.length === 0) return 0;
    if (activeScope === "fresh") return 60;
    return deliveryType === "express" ? 60 : 35;
  }, [activeScope, scopedItems.length, deliveryType]);

  const effectiveSubtotal = React.useMemo(() => {
    if (activeScope === "fresh") return freshSubtotal;
    if (activeScope === "frozen") return frozenSubtotal;
    return items.reduce((s, i) => s + i.price * i.quantity, 0);
  }, [activeScope, freshSubtotal, frozenSubtotal, items]);

  const effectiveTotal = React.useMemo(() => {
    if (activeScope === "fresh") {
      return freshItems.length > 0 ? freshSubtotal + 60 : 0;
    }
    if (activeScope === "frozen") {
      const fee = deliveryType === "express" ? 60 : 35;
      return frozenItems.length > 0 ? frozenSubtotal + fee : 0;
    }
    return cartTotal;
  }, [
    activeScope,
    freshItems.length,
    frozenItems.length,
    freshSubtotal,
    frozenSubtotal,
    deliveryType,
    cartTotal,
  ]);

  const effectiveCount = React.useMemo(() => {
    if (activeScope === "fresh") {
      return freshItems.reduce((s, i) => s + i.quantity, 0);
    }
    if (activeScope === "frozen") {
      return frozenItems.reduce((s, i) => s + i.quantity, 0);
    }
    return cartCount;
  }, [activeScope, freshItems, frozenItems, cartCount]);

  const scopedHasRx = React.useMemo(() => {
    if (!activeScope) return hasPrescriptionRequiredItems && Boolean(prescriptionFile);
    return scopedItems.some(
      (i) => (i.productType === "medicine" || i.prescriptionRequired) && Boolean(i.prescriptionFile),
    );
  }, [activeScope, scopedItems, hasPrescriptionRequiredItems, prescriptionFile]);

  const handleCloseModal = React.useCallback(() => {
    setIsSubmitted(false);
    setSubmittedTotal(null);
    setSubmittedDeliveryType(null);
    setSubmittedScope(null);
    closeCheckout();
  }, [closeCheckout]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseModal();
    };
    if (isCheckoutOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCheckoutOpen, handleCloseModal]);

  if (!isCheckoutOpen) return null;

  const shownDeliveryType = submittedDeliveryType ?? effectiveDeliveryType;
  const estimatedDeliveryTime =
    shownDeliveryType === "express"
      ? "৩০-৪৫ মিনিট (ইনস্ট্যান্ট এক্সপ্রেস রাইডার)"
      : isPost3PM
      ? "আগামীকাল বিকেল ৪টা – ৫টা (ব্যাচ ডেলিভারি)"
      : "আজ বিকেল ৪টা – ৫টা (ব্যাচ ডেলিভারি)";

  const displayTotal = submittedTotal ?? effectiveTotal;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `AB-${Math.floor(100000 + Math.random() * 900000)}`;
    const scopeAtSubmit = activeScope ?? null;
    setGeneratedOrderId(orderId);
    setSubmittedTotal(effectiveTotal);
    setSubmittedDeliveryType(effectiveDeliveryType);
    setSubmittedScope(scopeAtSubmit);
    setIsSubmitted(true);

    const orderData = {
      orderId,
      orderType:
        scopeAtSubmit === "fresh"
          ? "fresh_wet_market"
          : scopeAtSubmit === "frozen"
          ? "warehouse_frozen_and_medicine"
          : "combined",
      deliveryType: effectiveDeliveryType,
      estimatedDeliveryTime,
      subtotal: effectiveSubtotal,
      deliveryFee: effectiveDeliveryFee,
      totalAmount: effectiveTotal,
      itemsCount: effectiveCount,
      items: scopedItems.map((i) => ({
        id: i.id,
        name: i.bengaliName || i.name,
        quantity: i.quantity,
        unit: i.unit,
        unitPrice: i.price,
        lineTotal: i.price * i.quantity,
        prescriptionFile: i.prescriptionFile ?? null,
      })),
      recipientName: name,
      recipientPhone: phone,
      recipientAddress: address,
      notes,
      paymentMethod,
      prescriptionAttached: scopedHasRx,
    };

    console.log(
      `[AmarBajar] Individual Order Submitted (${orderData.orderType}):`,
      orderData,
    );

    setLastPlacedOrder(orderData);
    if (scopeAtSubmit === "fresh") {
      clearFreshItems();
    } else if (scopeAtSubmit === "frozen") {
      clearFrozenItems();
    } else {
      clearCart();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-150 animate-in fade-in"
        onClick={handleCloseModal}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-white rounded-sm shadow-2xl border border-slate-200 z-50 animate-in fade-in zoom-in-95 duration-150 scrollbar-thin">
        
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-4 sm:px-6 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">{isSubmitted ? "🎉" : "📋"}</span>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                {isSubmitted ? "অর্ডার ট্র্যাকিং ও নিশ্চিতকরণ" : "চেকআউট ও ডেলিভারি তথ্য"}
              </span>
              {displayScope && (
                <span className="text-[10px] font-medium text-slate-500 block">
                  {displayScope === "fresh"
                    ? "তাজা কাঁচাবাজার ও মাছ-মাংস (আড়ত এক্সপ্রেস)"
                    : "শুকনো বাজার, ফ্রোজেন ও ওষুধ (গোডাউন স্টক)"}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            className="size-8 flex items-center justify-center rounded-sm text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="size-4.5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6">
          {!isSubmitted ? (
            /* STEP 1: Address & Order Form */
            <form onSubmit={handleSubmitOrder} className="space-y-4">
              
              {/* Order Brief Capsule */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-sm flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500 block text-[11px]">ডেলিভারি পদ্ধতি:</span>
                  <span className="font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
                    {effectiveDeliveryType === "express" ? (
                      <>
                        <span className="size-2 rounded-full bg-orange-500 animate-pulse" />
                        <span>Express (৩০-৪৫ মিনিট)</span>
                      </>
                    ) : (
                      <>
                        <span className="size-2 rounded-full bg-emerald-500" />
                        <span>Standard ({isPost3PM ? "আগামীকাল ৪-৫টা" : "আজ ৪-৫টা"})</span>
                      </>
                    )}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-slate-500 block text-[11px]">মোট বিল:</span>
                  <span className="text-sm font-extrabold text-emerald-700">
                    ৳{effectiveTotal}
                  </span>
                </div>
              </div>

              {scopedHasRx && activeScope !== "fresh" && prescriptionFile && (
                <div className="p-2.5 rounded-sm bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium">
                    <FileText className="size-3.5 text-emerald-600" />
                    প্রেসক্রিপশন সংযুক্ত হয়েছে
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700">যাচাইকৃত</span>
                </div>
              )}

              {/* Input Fields */}
              <div className="space-y-3">
                {/* Name */}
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
                    placeholder="আপনার নাম লিখুন"
                    className="w-full h-9 px-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  />
                </div>

                {/* Phone */}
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
                    className="w-full h-9 px-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1">
                    <MapPin className="size-3.5 text-slate-400" />
                    <span>ডেলিভারি ঠিকানা *</span>
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="বাসা/হোল্ডিং নম্বর, রোড নম্বর, এলাকা"
                    className="w-full p-2.5 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  />
                </div>

                {/* Delivery Notes */}
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">
                    ডেলিভারি নির্দেশিকা (ঐচ্ছিক)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="যেমন: গেটে এসে কল করবেন"
                    className="w-full h-9 px-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="pt-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                  পেমেন্ট পদ্ধতি নির্বাচন করুন
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <div
                    onClick={() => setPaymentMethod("cod")}
                    className={`p-3 rounded-sm border cursor-pointer transition-all select-none flex items-center gap-2.5 ${
                      paymentMethod === "cod"
                        ? "border-emerald-600 bg-emerald-50/40 text-slate-900 font-bold"
                        : "border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    <Banknote className="size-4 text-emerald-600 shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold">ক্যাশ অন ডেলিভারি</div>
                      <div className="text-[10px] text-slate-500">পণ্য দেখে দাম দিন</div>
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod("bkash")}
                    className={`p-3 rounded-sm border cursor-pointer transition-all select-none flex items-center gap-2.5 ${
                      paymentMethod === "bkash"
                        ? "border-pink-600 bg-pink-50/40 text-slate-900 font-bold"
                        : "border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    <CreditCard className="size-4 text-pink-600 shrink-0" />
                    <div className="text-left">
                      <div className="text-xs font-bold">বিকাশ / ডিজিটাল</div>
                      <div className="text-[10px] text-slate-500">অনলাইন পেমেন্ট</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Footer Notice */}
              <div className="pt-2 text-[11px] text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-emerald-600 shrink-0" />
                <span>পণ্য বুঝে নিয়ে সন্তুষ্ট হলে তবেই টাকা দিন। ত্রুটিতে সাথে সাথে ফেরত।</span>
              </div>

              {/* Submit CTA */}
              <div className="pt-3">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-sm shadow-xs cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>অর্ডার নিশ্চিত করুন (৳{effectiveTotal})</span>
                  <ArrowRight className="size-4" />
                </Button>
              </div>

            </form>
          ) : (
            /* STEP 2: ORDER SUCCESS & LIVE DEMO TRACKING */
            <div className="space-y-5 text-center py-2 animate-in fade-in duration-200">
              <div className="size-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="size-8" />
              </div>

              <div>
                <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-sm ${
                  paymentMethod === "bkash"
                    ? "text-pink-800 bg-pink-100"
                    : "text-emerald-700 bg-emerald-50"
                }`}>
                  {paymentMethod === "bkash" ? "পেমেন্ট পেন্ডিং (অর্ডার সংরক্ষিত)" : "অর্ডার প্লেসমেন্ট সফল হয়েছে"}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                  {paymentMethod === "bkash"
                    ? "অর্ডারটি সফলভাবে সংরক্ষিত হয়েছে!"
                    : "ধন্যবাদ, আপনার অর্ডারটি গৃহীত হয়েছে!"}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  অর্ডার আইডি: <strong className="text-slate-900 font-bold">{generatedOrderId}</strong>
                </p>
              </div>

              {/* Estimated Arrival Banner */}
              <div className="p-3 rounded-sm bg-slate-50 border border-slate-200 text-left text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-slate-500 font-medium">প্রত্যাশিত ডেলিভারি সময়:</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-xs bg-emerald-100 text-emerald-800">
                    {shownDeliveryType === "express" ? "Express ৩০-৪৫ মিনিট" : "Standard ব্যাচ"}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
                  <Clock className="size-4 text-emerald-600" />
                  <span>{estimatedDeliveryTime}</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-200/80">
                  ঠিকানা: {address} • {phone}
                </div>
              </div>

              {/* COD Confirmation Details */}
              {paymentMethod === "cod" && (
                <div className="p-3.5 rounded-sm bg-emerald-50/70 border border-emerald-200 text-left space-y-2 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-emerald-200/80">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <Banknote className="size-4 text-emerald-600" />
                      <span>ক্যাশ অন ডেলিভারি (Cash on Delivery)</span>
                    </span>
                    <span className="text-xs font-black text-emerald-800">
                      মোট বিল: ৳{displayTotal}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    আমাদের ডেলিভারি প্রতিনিধি আপনার ঠিকানায় পৌঁছালে পণ্য ও ওষুধের চালান দেখে নিয়ে সম্পূর্ণ বিল নগদ পরিশোধ করুন।
                  </p>
                </div>
              )}

              {/* DYNAMIC DIGITAL WALLET PAYMENT GUIDE SECTION (Feedback 2) */}
              {paymentMethod === "bkash" && (
                <div className="p-4 rounded-sm border-2 border-pink-400 bg-pink-50/70 text-left space-y-3 shadow-xs animate-in fade-in slide-in-from-bottom-2 duration-150">
                  <div className="flex items-center justify-between pb-2 border-b border-pink-200">
                    <div className="flex items-center gap-2">
                      <div className="size-6 rounded-full bg-pink-600 text-white flex items-center justify-center text-xs font-black">
                        ৳
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        ডিজিটাল ওয়ালেটে পেমেন্ট করার নির্দেশিকা
                      </h4>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-600 text-white">
                      পেমেন্ট পেন্ডিং
                    </span>
                  </div>

                  {/* Payment Details Pill Box */}
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-sm bg-white border border-pink-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] text-slate-500 block">প্রদেয় মোট টাকা:</span>
                        <span className="text-base font-extrabold text-pink-700">৳{displayTotal}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-left sm:text-right">
                          <span className="text-[10px] text-slate-500 block">ওয়ালেট নম্বর (bKash/Nagad/Upay):</span>
                          <span className="text-xs sm:text-sm font-black text-slate-900 font-mono">01912-345678</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (typeof navigator !== "undefined") {
                              navigator.clipboard?.writeText("01912-345678");
                              setCopiedText("phone");
                              setTimeout(() => setCopiedText(null), 2000);
                            }
                          }}
                          className="px-2 py-1 bg-pink-100 hover:bg-pink-200 text-pink-800 text-[10px] font-bold rounded-xs cursor-pointer transition-colors"
                        >
                          {copiedText === "phone" ? "কপি হয়েছে!" : "নম্বর কপি"}
                        </button>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-sm bg-white border border-pink-200 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-500 block">রেফারেন্স (বাধ্যতামূলক):</span>
                        <span className="text-xs sm:text-sm font-black text-slate-900 font-mono">{generatedOrderId}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (typeof navigator !== "undefined") {
                            navigator.clipboard?.writeText(generatedOrderId);
                            setCopiedText("orderId");
                            setTimeout(() => setCopiedText(null), 2000);
                          }
                        }}
                        className="px-2 py-1 bg-pink-100 hover:bg-pink-200 text-pink-800 text-[10px] font-bold rounded-xs cursor-pointer transition-colors"
                      >
                        {copiedText === "orderId" ? "কপি হয়েছে!" : "রেফারেন্স কপি"}
                      </button>
                    </div>

                    {/* Pay Rule Callout */}
                    <div className="p-2.5 rounded-sm bg-amber-50/90 border border-amber-200 text-[11px] text-amber-950 space-y-1">
                      <div className="font-bold flex items-center gap-1.5 text-amber-900">
                        <AlertCircle className="size-3.5 text-amber-600 shrink-0" />
                        <span>পেমেন্টের নিয়মাবলী (Payment Rules):</span>
                      </div>
                      <ol className="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed font-normal">
                        <li>
                          গ্রাহককে যেকোনো ডিজিটাল ওয়ালেট (bKash, Nagad, Upay) থেকে মোট <strong>৳{displayTotal}</strong> টাকা সেন্ড মানি বা পেমেন্ট করতে হবে।
                        </li>
                        <li>
                          টাকা পাঠানোর সময় <strong>রেফারেন্সে (Reference)</strong> অবশ্যই আপনার অর্ডার আইডি <strong>({generatedOrderId})</strong> যুক্ত করতে হবে।
                        </li>
                        <li>
                          যেকোনো তথ্যে সহায়তা বা সহায়তার প্রয়োজন হলে অবিলম্বে কল করুন: <a href="tel:01912345678" className="font-bold text-pink-700 underline font-mono">01912-345678</a> নম্বরে।
                        </li>
                      </ol>
                    </div>
                  </div>
                </div>
              )}

              {/* Close Button */}
              <div className="pt-2">
                <Button
                  onClick={handleCloseModal}
                  className="w-full h-10 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-sm cursor-pointer"
                >
                  বন্ধ করুন
                </Button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default CheckoutModal;

