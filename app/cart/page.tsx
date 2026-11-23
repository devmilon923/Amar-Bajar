"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  AlertTriangle,
  UploadCloud,
  CheckCircle2,
  Clock,
  ArrowRight,
  Flame,
  Scale,
  ShieldCheck,
  RotateCcw,
  Info,
  Check,
  Filter,
  Search,
  X,
  FileText,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/navbar/Navbar";
import { MobileBottomNav } from "@/components/navbar/MobileBottomNav";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { useCart, CartItem, GasCartItem } from "@/components/cart/CartContext";
import {
  ALL_GROCERY_PRODUCTS,
  GroceryProduct,
  ProductCategory,
  GAS_BRANDS,
  GasBrand,
} from "@/lib/data/products";
import { CheckoutModal } from "@/components/cart/CheckoutModal";
import { GasCheckoutModal } from "@/components/gas/GasCheckoutModal";

export default function CartPage() {
  const {
    items,
    freshItems,
    frozenItems,
    gasItem,
    addGasItem,
    removeGasItem,
    addItem,
    decrementItem,
    removeItem,
    clearFreshItems,
    clearFrozenItems,
    clearCart,
    setItemPrescription,
    deliveryType,
    setDeliveryType,
    simulatedTime,
    openCheckout,
    openGasModal,
  } = useCart();

  // In-cart Product Picker Drawer / Sheet State
  const [pickerOpen, setPickerOpen] = React.useState<
    "fresh" | "frozen" | "gas" | null
  >(null);
  const [pickerCategory, setPickerCategory] = React.useState<string>("all");
  const [pickerSearch, setPickerSearch] = React.useState<string>("");

  // Track which active checkout flow is open
  const [activeCheckoutPackage, setActiveCheckoutPackage] = React.useState<
    "fresh" | "frozen" | null
  >(null);

  // File upload ref for medicine cards
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [uploadingItemId, setUploadingItemId] = React.useState<string | null>(
    null,
  );

  // Night Cutoff rule
  const isNightCutoff = simulatedTime === "post8pm";
  const hasFreshItemsBlockedByNight = isNightCutoff && freshItems.length > 0;

  // Standard delivery slot text
  const standardSlotText =
    simulatedTime === "post3pm"
      ? "আগামীকাল বিকেল ৪টা – ৫টা স্লট"
      : "আজ বিকেল ৪টা – ৫টা ডেলিভারি (বিকেল ৩টার আগের অর্ডার)";

  // Filter products for in-cart picker
  const pickerProducts = React.useMemo(() => {
    if (pickerOpen === "fresh") {
      return ALL_GROCERY_PRODUCTS.filter(
        (p) =>
          p.productType === "fresh" &&
          (pickerSearch.trim() === "" ||
            p.name.toLowerCase().includes(pickerSearch.toLowerCase()) ||
            (p.bengaliName && p.bengaliName.includes(pickerSearch))),
      );
    }
    if (pickerOpen === "frozen") {
      return ALL_GROCERY_PRODUCTS.filter((p) => {
        const matchesType = p.productType === "frozen";
        const matchesCat =
          pickerCategory === "all" ? true : p.category === pickerCategory;
        const matchesSearch =
          pickerSearch.trim() === ""
            ? true
            : p.name.toLowerCase().includes(pickerSearch.toLowerCase()) ||
              (p.bengaliName && p.bengaliName.includes(pickerSearch));
        return matchesType && matchesCat && matchesSearch;
      });
    }
    return [];
  }, [pickerOpen, pickerCategory, pickerSearch]);

  const handleTriggerUpload = (itemId: string) => {
    setUploadingItemId(itemId);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && uploadingItemId) {
      setItemPrescription(uploadingItemId, file.name);
      setUploadingItemId(null);
    }
  };

  const handleSampleRx = (itemId: string) => {
    setItemPrescription(itemId, "sample_verified_rx.jpg");
  };

  // Check if frozen/dry package has missing prescriptions
  const frozenMissingRx = frozenItems.some(
    (item) =>
      (item.productType === "medicine" || item.prescriptionRequired) &&
      !item.prescriptionFile,
  );

  // Calculate totals
  const freshSubtotal = freshItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0,
  );
  const frozenSubtotal = frozenItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0,
  );
  const freshDeliveryFee = freshItems.length > 0 ? 60 : 0; // Express only
  const frozenDeliveryFee =
    frozenItems.length > 0 ? (deliveryType === "express" ? 60 : 35) : 0;
  const gasTotal = gasItem ? gasItem.price : 0;

  const grandTotal =
    freshSubtotal +
    freshDeliveryFee +
    frozenSubtotal +
    frozenDeliveryFee +
    gasTotal;

  return (
    <div className="relative min-h-screen flex flex-col bg-slate-50/70 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      {/* Hidden file input for inline prescription upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Universal Navbar */}
      <Navbar />

      <main className="flex-1 py-4 sm:py-8">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          {/* Header & Delivery Strategy Notice */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <div className="size-8 rounded-sm bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                    <ShoppingBag className="size-4" />
                  </div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    আপনার ডিজিটাল শপিং ব্যাগ
                  </h1>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  গুণগত মান ও সুরক্ষার সুবিধার্থে <strong>তাজা আড়ত পণ্য</strong>
                  , <strong>গোডাউন স্টক</strong> ও{" "}
                  <strong>গ্যাস সিলিন্ডার</strong> আলাদাভাবে পরিচালিত হয়।
                </p>
              </div>

              {/* Status Pill */}
              <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
                <span className="px-3 py-1.5 rounded-sm bg-white border border-slate-200 text-slate-700 font-semibold shadow-2xs">
                  মোট সক্রিয় প্যাকেজ:{" "}
                  <strong>
                    {
                      [
                        freshItems.length > 0,
                        frozenItems.length > 0,
                        gasItem !== null,
                      ].filter(Boolean).length
                    }
                    টি
                  </strong>
                </span>
              </div>
            </div>

            {/* Night Cutoff Guardrail Banner if active */}
            {isNightCutoff && (
              <div className="mt-3 p-3 rounded-sm bg-amber-500/10 border border-amber-300 text-xs text-amber-950 flex items-start gap-2.5">
                <span className="text-base leading-none">🌙</span>
                <div className="flex-1">
                  <strong className="block font-bold">
                    রাত ৮টার পর কাঁচাবাজার আড়ত বন্ধ:
                  </strong>
                  <span className="text-[11px] text-amber-900 block mt-0.5 leading-relaxed">
                    আড়ত বন্ধ থাকায় তাজা শাকসবজি বা তাজা মাছ-মাংসের ডেলিভারি
                    স্থগিত। তবে নিজস্ব গোডাউনে থাকা শুকনো বাজার (চাল, ডাল, তেল),
                    মসলা, ফ্রোজেন চিকেন/মাছ, এলপি গ্যাস ও ওষুধ এক্সপ্রেস
                    ডেলিভারিতে অর্ডার করতে পারবেন।
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 3 Main Product Track Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
            {/* Left Column (8 cols): 3 Fulfillment Categories */}
            <div className="lg:col-span-8 space-y-5">
              {/* ======================================================== */}
              {/* 1. FRESH MARKET WET PRODUCE (fresh) */}
              {/* ======================================================== */}
              <div
                className={`rounded-sm border bg-white p-4 sm:p-5 shadow-xs transition-all ${
                  freshItems.length > 0
                    ? "border-emerald-300 ring-1 ring-emerald-500/10"
                    : "border-slate-200"
                }`}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                  <div className="flex items-start gap-2.5">
                    <span className="text-2xl shrink-0">🥬</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-sm sm:text-base font-bold text-slate-900">
                          ১. তাজা কাঁচাবাজার ও মাছ-মাংস
                        </h2>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-xs bg-emerald-100 text-emerald-800 border border-emerald-200">
                          আড়ত এক্সপ্রেস (৩০-৪৫ মিনিট)
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        সরাসরি স্থানীয় পাইকারি কাঁচা আড়ত থেকে বাছাইকৃত তাজা
                        পণ্য। একাধিক তাজা পণ্য একসাথে অর্ডার করা যাবে।
                      </p>
                    </div>
                  </div>

                  {freshItems.length > 0 && (
                    <button
                      type="button"
                      onClick={clearFreshItems}
                      className="text-[11px] text-slate-400 hover:text-red-600 transition-colors cursor-pointer self-end sm:self-auto flex items-center gap-1"
                    >
                      <Trash2 className="size-3" />
                      <span>তাজা আইটেম খালি করুন</span>
                    </button>
                  )}
                </div>

                {/* Fresh Items List or Empty State */}
                <div className="py-3">
                  {freshItems.length === 0 ? (
                    <div className="py-6 px-4 text-center rounded-sm bg-slate-50/70 border border-dashed border-slate-200">
                      <p className="text-xs text-slate-500 mb-2.5">
                        তাজা কাঁচাবাজারের কোনো পণ্য এখনো ব্যাগে যোগ করা হয়নি।
                      </p>
                      <Button
                        size="sm"
                        onClick={() => {
                          setPickerOpen("fresh");
                          setPickerSearch("");
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs h-8 px-4 rounded-sm cursor-pointer shadow-xs inline-flex items-center gap-1.5"
                      >
                        <Plus className="size-3.5" />
                        <span>+ তাজা কাঁচাবাজার ও মাছ-মাংস যোগ করুন</span>
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {freshItems.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-sm border border-slate-200/90 bg-white hover:border-slate-300 transition-all flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="size-12 rounded-sm bg-slate-50 border border-slate-100 p-1 shrink-0 flex items-center justify-center">
                              <Image
                                src={item.image}
                                alt={item.name}
                                width={44}
                                height={44}
                                className="size-full object-contain"
                              />
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                                {item.bengaliName || item.name}
                              </h4>
                              <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                                <span>{item.unit}</span>
                                <span>•</span>
                                <span className="font-semibold text-slate-800">
                                  ৳{item.price}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Stepper & Total */}
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="flex items-center border border-slate-200 rounded-sm bg-slate-50">
                              <button
                                type="button"
                                onClick={() => decrementItem(item.id)}
                                className="size-7 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                              >
                                <Minus className="size-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-bold text-slate-900">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => addItem(item, "grocery")}
                                className="size-7 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                              >
                                <Plus className="size-3" />
                              </button>
                            </div>

                            <span className="text-xs sm:text-sm font-bold text-slate-900 min-w-[50px] text-right">
                              ৳{item.price * item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="text-slate-300 hover:text-red-600 p-1 cursor-pointer transition-colors"
                              title="সরিয়ে ফেলুন"
                            >
                              <X className="size-4" />
                            </button>
                          </div>
                        </div>
                      ))}

                      {/* Add more button */}
                      <button
                        type="button"
                        onClick={() => {
                          setPickerOpen("fresh");
                          setPickerSearch("");
                        }}
                        className="w-full py-2 border border-dashed border-emerald-300 hover:border-emerald-500 bg-emerald-50/30 hover:bg-emerald-50/60 rounded-sm text-xs font-bold text-emerald-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                      >
                        <Plus className="size-3.5" />
                        <span>আরও তাজা পণ্য যোগ করুন</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Fresh Section Checkout Footer */}
                {freshItems.length > 0 && (
                  <div className="mt-2 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50/30 p-3 rounded-sm">
                    <div>
                      <div className="text-xs text-slate-600">
                        তাজা পণ্য (
                        {freshItems.reduce((s, i) => s + i.quantity, 0)}টি):{" "}
                        <strong className="text-slate-900">
                          ৳{freshSubtotal}
                        </strong>{" "}
                        + এক্সপ্রেস ফি ৳{freshDeliveryFee}
                      </div>
                      <span className="text-sm font-extrabold text-emerald-800">
                        তাজা বাজার মোট: ৳{freshSubtotal + freshDeliveryFee}
                      </span>
                    </div>

                    <Button
                      size="sm"
                      onClick={() => {
                        if (!hasFreshItemsBlockedByNight) {
                          setActiveCheckoutPackage("fresh");
                          openCheckout();
                        }
                      }}
                      disabled={hasFreshItemsBlockedByNight}
                      className={`h-9 px-4 font-bold text-xs rounded-sm shadow-xs transition-all flex items-center gap-1.5 cursor-pointer ${
                        hasFreshItemsBlockedByNight
                          ? "bg-red-600 text-white cursor-not-allowed opacity-90"
                          : "bg-emerald-600 hover:bg-emerald-700 text-white"
                      }`}
                    >
                      {hasFreshItemsBlockedByNight ? (
                        <>
                          <AlertTriangle className="size-3.5" />
                          <span>রাত ৮টার পর আড়ত বন্ধ</span>
                        </>
                      ) : (
                        <>
                          <span>তাজা বাজার এক্সপ্রেস অর্ডার করুন</span>
                          <ArrowRight className="size-3.5" />
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </div>

              {/* ======================================================== */}
              {/* 2. FROZEN, DRY STAPLES, SPICES & MEDICINE (frozen) */}
              {/* ======================================================== */}
              <div
                className={`rounded-sm border bg-white p-4 sm:p-5 shadow-xs transition-all ${
                  frozenItems.length > 0
                    ? "border-sky-300 ring-1 ring-sky-500/10"
                    : "border-slate-200"
                }`}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                  <div className="flex items-start gap-2.5">
                    <span className="text-2xl shrink-0">❄️</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-sm sm:text-base font-bold text-slate-900">
                          ২. ফ্রোজেন খাদ্য, শুকনো বাজার ও ওষুধ
                        </h2>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-xs bg-sky-100 text-sky-800 border border-sky-200">
                          নিজস্ব গোডাউন স্টক
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        চাল-ডাল-তেল, মসলা, প্যাকেটজাত পানীয়, ফ্রোজেন চিকেন/মাছ
                        এবং প্রেসক্রিপশন ও ওটিসি ওষুধ।
                      </p>
                    </div>
                  </div>

                  {frozenItems.length > 0 && (
                    <button
                      type="button"
                      onClick={clearFrozenItems}
                      className="text-[11px] text-slate-400 hover:text-red-600 transition-colors cursor-pointer self-end sm:self-auto flex items-center gap-1"
                    >
                      <Trash2 className="size-3" />
                      <span>গোডাউন আইটেম খালি করুন</span>
                    </button>
                  )}
                </div>

                {/* Frozen Items List or Empty State */}
                <div className="py-3">
                  {frozenItems.length === 0 ? (
                    <div className="py-6 px-4 text-center rounded-sm bg-slate-50/70 border border-dashed border-slate-200">
                      <p className="text-xs text-slate-500 mb-2.5">
                        শুকনো বাজার, ফ্রোজেন খাদ্য বা ওষুধের কোনো পণ্য এখনো
                        ব্যাগে নেই।
                      </p>
                      <Button
                        size="sm"
                        onClick={() => {
                          setPickerOpen("frozen");
                          setPickerCategory("all");
                          setPickerSearch("");
                        }}
                        className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs h-8 px-4 rounded-sm cursor-pointer shadow-xs inline-flex items-center gap-1.5"
                      >
                        <Plus className="size-3.5" />
                        <span>+ চাল-ডাল, ফ্রোজেন ও ওষুধ যোগ করুন</span>
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {frozenItems.map((item) => {
                        const isRxMedicine =
                          item.productType === "medicine" ||
                          item.prescriptionRequired;
                        const hasRxAttached = !!item.prescriptionFile;

                        return (
                          <div
                            key={item.id}
                            className={`p-3 rounded-sm border transition-all ${
                              isRxMedicine && !hasRxAttached
                                ? "border-amber-300 bg-amber-50/30"
                                : "border-slate-200/90 bg-white"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="size-12 rounded-sm bg-slate-50 border border-slate-100 p-1 shrink-0 flex items-center justify-center">
                                  <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={44}
                                    height={44}
                                    className="size-full object-contain"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                                      {item.bengaliName || item.name}
                                    </h4>
                                    {isRxMedicine && (
                                      <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-xs bg-amber-100 text-amber-800 border border-amber-200">
                                        প্রেসক্রিপশন আবশ্যক
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                                    <span>{item.unit}</span>
                                    <span>•</span>
                                    <span className="font-semibold text-slate-800">
                                      ৳{item.price}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Stepper & Total */}
                              <div className="flex items-center gap-3 shrink-0">
                                <div className="flex items-center border border-slate-200 rounded-sm bg-slate-50">
                                  <button
                                    type="button"
                                    onClick={() => decrementItem(item.id)}
                                    className="size-7 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                                  >
                                    <Minus className="size-3" />
                                  </button>
                                  <span className="w-6 text-center text-xs font-bold text-slate-900">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      addItem(item, item.productType)
                                    }
                                    className="size-7 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                                  >
                                    <Plus className="size-3" />
                                  </button>
                                </div>

                                <span className="text-xs sm:text-sm font-bold text-slate-900 min-w-[50px] text-right">
                                  ৳{item.price * item.quantity}
                                </span>

                                <button
                                  type="button"
                                  onClick={() => removeItem(item.id)}
                                  className="text-slate-300 hover:text-red-600 p-1 cursor-pointer transition-colors"
                                  title="সরিয়ে ফেলুন"
                                >
                                  <X className="size-4" />
                                </button>
                              </div>
                            </div>

                            {/* Dynamic Prescription Upload for this specific medicine */}
                            {isRxMedicine && (
                              <div className="mt-2.5 pt-2 border-t border-slate-100/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 text-[11px]">
                                  {hasRxAttached ? (
                                    <span className="text-emerald-700 font-semibold flex items-center gap-1">
                                      <CheckCircle2 className="size-3.5 text-emerald-600" />
                                      <span>
                                        প্রেসক্রিপশন সংযুক্ত:{" "}
                                        {item.prescriptionFile}
                                      </span>
                                    </span>
                                  ) : (
                                    <span className="text-amber-800 font-semibold flex items-center gap-1">
                                      <AlertTriangle className="size-3.5 text-amber-600 shrink-0" />
                                      <span>
                                        এই ওষুধের জন্য প্রেসক্রিপশন আপলোড
                                        প্রয়োজন *
                                      </span>
                                    </span>
                                  )}
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => handleTriggerUpload(item.id)}
                                    className="h-7 px-2.5 rounded-sm bg-white border border-slate-300 hover:border-sky-600 text-sky-800 text-[10px] font-bold cursor-pointer transition-colors flex items-center gap-1"
                                  >
                                    <UploadCloud className="size-3" />
                                    <span>
                                      {hasRxAttached ? "পরিবর্তন" : "ছবি আপলোড"}
                                    </span>
                                  </button>

                                  {!hasRxAttached && (
                                    <button
                                      type="button"
                                      onClick={() => handleSampleRx(item.id)}
                                      className="h-7 px-2 rounded-sm bg-amber-100/70 hover:bg-amber-200/70 text-amber-900 text-[10px] font-semibold cursor-pointer transition-colors"
                                      title="ডেমো টেস্টের জন্য নমুনা প্রেসক্রিপশন"
                                    >
                                      ডেমো প্রেসক্রিপশন
                                    </button>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {/* Add more button */}
                      <button
                        type="button"
                        onClick={() => {
                          setPickerOpen("frozen");
                          setPickerCategory("all");
                          setPickerSearch("");
                        }}
                        className="w-full py-2 border border-dashed border-sky-300 hover:border-sky-500 bg-sky-50/30 hover:bg-sky-50/60 rounded-sm text-xs font-bold text-sky-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                      >
                        <Plus className="size-3.5" />
                        <span>আরও শুকনো বাজার, ফ্রোজেন বা ওষুধ যোগ করুন</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Delivery Slot Selection for Frozen & Staples */}
                {frozenItems.length > 0 && (
                  <div className="mt-3 p-3 bg-slate-50 border border-slate-200/90 rounded-sm space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800 flex items-center gap-1">
                        <Clock className="size-3.5 text-sky-600" />
                        <span>ডেলিভারি মোড বেছে নিন:</span>
                      </span>
                      <span className="text-[10px] text-slate-500">
                        গোডাউন নিজস্ব স্টক
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div
                        onClick={() => setDeliveryType("standard")}
                        className={`p-2.5 rounded-sm border cursor-pointer select-none transition-all ${
                          deliveryType === "standard"
                            ? "border-sky-600 bg-sky-50/70 font-bold text-slate-900 shadow-2xs"
                            : "border-slate-200 bg-white text-slate-600"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>Standard (সাশ্রয়ী)</span>
                          <span className="font-black">৳৩৫</span>
                        </div>
                        <span className="text-[10px] text-sky-800 block mt-0.5">
                          {standardSlotText}
                        </span>
                      </div>

                      <div
                        onClick={() => setDeliveryType("express")}
                        className={`p-2.5 rounded-sm border cursor-pointer select-none transition-all ${
                          deliveryType === "express"
                            ? "border-sky-600 bg-sky-50/70 font-bold text-slate-900 shadow-2xs"
                            : "border-slate-200 bg-white text-slate-600"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>Express (জরুরি)</span>
                          <span className="font-black">৳৬০</span>
                        </div>
                        <span className="text-[10px] text-slate-500 block mt-0.5">
                          ৩০–৪৫ মিনিটে দ্রুত ডেলিভারি (সকাল ৮টা - রাত ১১টা)
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Frozen Section Checkout Footer */}
                {frozenItems.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-sky-50/30 p-3 rounded-sm">
                    <div>
                      <div className="text-xs text-slate-600">
                        গোডাউন পণ্য (
                        {frozenItems.reduce((s, i) => s + i.quantity, 0)}টি):{" "}
                        <strong className="text-slate-900">
                          ৳{frozenSubtotal}
                        </strong>{" "}
                        + {deliveryType === "express" ? "Express" : "Standard"}{" "}
                        ফি ৳{frozenDeliveryFee}
                      </div>
                      <span className="text-sm font-extrabold text-sky-900">
                        গোডাউন বাজার মোট: ৳{frozenSubtotal + frozenDeliveryFee}
                      </span>
                    </div>

                    <Button
                      size="sm"
                      onClick={() => {
                        if (!frozenMissingRx) {
                          setActiveCheckoutPackage("frozen");
                          openCheckout();
                        }
                      }}
                      disabled={frozenMissingRx}
                      className={`h-9 px-4 font-bold text-xs rounded-sm shadow-xs transition-all flex items-center gap-1.5 cursor-pointer ${
                        frozenMissingRx
                          ? "bg-amber-600 text-white cursor-not-allowed opacity-90"
                          : "bg-sky-600 hover:bg-sky-700 text-white"
                      }`}
                    >
                      {frozenMissingRx ? (
                        <>
                          <AlertTriangle className="size-3.5" />
                          <span>ওষুধের প্রেসক্রিপশন আবশ্যক</span>
                        </>
                      ) : (
                        <>
                          <span>গ্রোসারি ও ফ্রোজেন অর্ডার করুন</span>
                          <ArrowRight className="size-3.5" />
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </div>

              {/* ======================================================== */}
              {/* 3. LPG GAS CYLINDER (STANDALONE TRACK) */}
              {/* ======================================================== */}
              <div
                className={`rounded-sm border bg-white p-4 sm:p-5 shadow-xs transition-all ${
                  gasItem
                    ? "border-orange-300 ring-1 ring-orange-500/10"
                    : "border-slate-200"
                }`}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                  <div className="flex items-start gap-2.5">
                    <span className="text-2xl shrink-0">🔥</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-sm sm:text-base font-bold text-slate-900">
                          ৩. এলপি গ্যাস সিলিন্ডার (স্ট্যান্ডঅ্যালন)
                        </h2>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-xs bg-orange-100 text-orange-800 border border-orange-200">
                          ভারী ভ্যান এক্সপ্রেস • দরজায় ওজন যাচাই
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        নিরাপত্তা বিধিমালার কারণে ভারী সিলিন্ডার গ্রোসারি ব্যাগ
                        ছাড়া বিশেষায়িত ভ্যানে ডেলিভারি করা হয়।
                      </p>
                    </div>
                  </div>

                  {gasItem && (
                    <button
                      type="button"
                      onClick={removeGasItem}
                      className="text-[11px] text-slate-400 hover:text-red-600 transition-colors cursor-pointer self-end sm:self-auto flex items-center gap-1"
                    >
                      <Trash2 className="size-3" />
                      <span>সিলিন্ডার সরান</span>
                    </button>
                  )}
                </div>

                {/* Cylinder Status or Picker */}
                <div className="py-3">
                  {!gasItem ? (
                    <div className="py-6 px-4 text-center rounded-sm bg-slate-50/70 border border-dashed border-slate-200">
                      <p className="text-xs text-slate-500 mb-2.5">
                        বর্তমানে কোনো গ্যাস সিলিন্ডার নির্বাচন করা নেই।
                      </p>
                      <Button
                        size="sm"
                        onClick={() => setPickerOpen("gas")}
                        className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs h-8 px-4 rounded-sm cursor-pointer shadow-xs inline-flex items-center gap-1.5"
                      >
                        <Flame className="size-3.5" />
                        <span>+ গ্যাস সিলিন্ডার নির্বাচন করুন</span>
                      </Button>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-sm bg-orange-50/40 border border-orange-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="size-14 rounded-sm bg-white border border-orange-200 p-1 flex items-center justify-center shrink-0">
                          <Image
                            src={gasItem.image}
                            alt={gasItem.fullName}
                            width={50}
                            height={50}
                            className="size-full object-contain"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-sm font-bold text-slate-900">
                              {gasItem.fullName}
                            </h4>
                            <span className="text-[10px] font-bold px-2 py-0.2 rounded-xs bg-orange-600 text-white">
                              {gasItem.size === "12kg"
                                ? "১২ কেজি"
                                : "৩৫ কেজি কমার্শিয়াল"}
                            </span>
                          </div>
                          <span className="text-xs text-orange-950 font-semibold block mt-0.5">
                            {gasItem.type === "refill"
                              ? "খালি সিলিন্ডার দিয়ে রিফিল বদল (যেকোনো ব্র্যান্ড)"
                              : "সম্পূর্ণ নতুন সিলিন্ডার সংযোগ"}
                          </span>
                          <span className="text-[11px] text-slate-500 flex items-center gap-1 mt-1">
                            <Scale className="size-3 text-emerald-600" />
                            <span>
                              দরজায় ডিজিটাল স্কেলে ওজন মেপে বুঝিয়ে দেওয়া হবে
                            </span>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center sm:flex-col items-end justify-between sm:justify-center gap-2 shrink-0">
                        <div className="text-right">
                          <span className="text-[10px] text-slate-500 block">
                            মোট বিল
                          </span>
                          <span className="text-lg font-black text-slate-900">
                            ৳{gasItem.price.toLocaleString()}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setPickerOpen("gas")}
                          className="text-xs text-orange-700 hover:text-orange-900 font-bold underline cursor-pointer"
                        >
                          ব্র্যান্ড/সাইজ পরিবর্তন
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Gas Section Checkout Footer */}
                {gasItem && (
                  <div className="mt-2 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-orange-50/30 p-3 rounded-sm">
                    <div className="text-xs text-slate-600">
                      এক্সপ্রেস ভ্যান ডেলিভারি • দরজায় ডিজিটাল স্কেলে ওজন যাচাই
                    </div>

                    <Button
                      size="sm"
                      onClick={() =>
                        openGasModal(
                          gasItem.brandId,
                          gasItem.size,
                          gasItem.type,
                        )
                      }
                      className="h-9 px-4 font-bold text-xs bg-orange-600 hover:bg-orange-700 text-white rounded-sm shadow-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Flame className="size-3.5" />
                      <span>গ্যাস এক্সপ্রেস বুকিং করুন</span>
                      <ArrowRight className="size-3.5" />
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column (4 cols): Sticky Order Summary & Multi-track Overview */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white border border-slate-200 rounded-sm p-4 sm:p-5 shadow-xs sticky top-20">
                <h3 className="text-sm font-bold text-slate-900 pb-2.5 border-b border-slate-100">
                  অর্ডার সামারি ও পার্সেল বিবরণ
                </h3>

                <div className="py-3 space-y-3 text-xs">
                  {/* Fresh Summary Item */}
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100/70">
                    <div>
                      <span className="font-bold text-slate-900 block">
                        ১. তাজা কাঁচাবাজার (আড়ত)
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {freshItems.length > 0
                          ? `${freshItems.length} প্রকার পণ্য (Express ৳৬০)`
                          : "কোনো পণ্য নেই"}
                      </span>
                    </div>
                    <span className="font-extrabold text-slate-900">
                      {freshItems.length > 0
                        ? `৳${freshSubtotal + freshDeliveryFee}`
                        : "৳০"}
                    </span>
                  </div>

                  {/* Frozen Summary Item */}
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100/70">
                    <div>
                      <span className="font-bold text-slate-900 block">
                        ২. গোডাউন, ফ্রোজেন ও ওষুধ
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {frozenItems.length > 0
                          ? `${frozenItems.length} প্রকার পণ্য (${deliveryType === "express" ? "Express ৳৬০" : "Standard ৳৩৫"})`
                          : "কোনো পণ্য নেই"}
                      </span>
                    </div>
                    <span className="font-extrabold text-slate-900">
                      {frozenItems.length > 0
                        ? `৳${frozenSubtotal + frozenDeliveryFee}`
                        : "৳০"}
                    </span>
                  </div>

                  {/* Gas Summary Item */}
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100/70">
                    <div>
                      <span className="font-bold text-slate-900 block">
                        ৩. এলপি গ্যাস সিলিন্ডার
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {gasItem
                          ? `${gasItem.brandName} (${gasItem.size === "12kg" ? "১২কেজি" : "৩৫কেজি"})`
                          : "সিলেক্ট করা নেই"}
                      </span>
                    </div>
                    <span className="font-extrabold text-slate-900">
                      {gasItem ? `৳${gasItem.price}` : "৳০"}
                    </span>
                  </div>

                  {/* Grand Total */}
                  <div className="pt-2 flex items-center justify-between text-sm">
                    <span className="font-extrabold text-slate-900">
                      সর্বমোট প্রদেয় বিল:
                    </span>
                    <span className="text-lg font-black text-emerald-700">
                      ৳{grandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Trust Guarantees */}
                <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 text-emerald-600 shrink-0" />
                    <span>১০০% খাঁটি পণ্য ও ওজন যাচাই নিশ্চয়তা</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <RotateCcw className="size-3.5 text-emerald-600 shrink-0" />
                    <span>পণ্য অপছন্দ হলে দরজায় ফিরিয়ে দেওয়ার সুবিধা</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ======================================================== */}
      {/* IN-CART PRODUCT SELECTOR DRAWER / MODAL */}
      {/* ======================================================== */}
      {pickerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-150 animate-in fade-in"
            onClick={() => setPickerOpen(null)}
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-2xl max-h-[88vh] overflow-hidden bg-white rounded-sm shadow-2xl border border-slate-200 z-50 flex flex-col animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-xl">
                  {pickerOpen === "fresh"
                    ? "🥬"
                    : pickerOpen === "frozen"
                      ? "❄️"
                      : "🔥"}
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {pickerOpen === "fresh"
                      ? "তাজা কাঁচাবাজার ও মাছ-মাংস থেকে পণ্য নির্বাচন"
                      : pickerOpen === "frozen"
                        ? "গোডাউন স্টক, ফ্রোজেন খাদ্য ও ওষুধ নির্বাচন"
                        : "এলপি গ্যাস ব্র্যান্ড ও সাইজ নির্বাচন"}
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    {pickerOpen === "fresh"
                      ? "আড়ত থেকে সরাসরি সংগৃহীত তাজা পণ্য"
                      : pickerOpen === "frozen"
                        ? "চাল-ডাল, মসলা, বেভারেজ ও ফার্মেসি"
                        : "১২ কেজি ও ৩৫ কেজি কমার্শিয়াল সিলিন্ডার"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPickerOpen(null)}
                className="size-8 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-sm cursor-pointer"
              >
                <X className="size-4.5" />
              </button>
            </div>

            {/* Filter and Search Bar for Groceries */}
            {pickerOpen !== "gas" && (
              <div className="p-3 bg-slate-50 border-b border-slate-100 space-y-2 shrink-0">
                {/* In-modal search */}
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <input
                    type="text"
                    value={pickerSearch}
                    onChange={(e) => setPickerSearch(e.target.value)}
                    placeholder="পণ্যের নাম লিখে খুঁজুন..."
                    className="w-full h-9 pl-9 pr-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                {/* Subcategory Pills (for Frozen/Warehouse) */}
                {pickerOpen === "frozen" && (
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
                    <button
                      type="button"
                      onClick={() => setPickerCategory("all")}
                      className={`px-2.5 py-1 rounded-sm text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        pickerCategory === "all"
                          ? "bg-slate-900 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      }`}
                    >
                      সব (
                      {
                        ALL_GROCERY_PRODUCTS.filter(
                          (p) => p.productType === "frozen",
                        ).length
                      }
                      )
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerCategory("Grocery & Staples")}
                      className={`px-2.5 py-1 rounded-sm text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        pickerCategory === "Grocery & Staples"
                          ? "bg-sky-600 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      }`}
                    >
                      চাল, ডাল ও তেল
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerCategory("Spices & Masala")}
                      className={`px-2.5 py-1 rounded-sm text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        pickerCategory === "Spices & Masala"
                          ? "bg-sky-600 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      }`}
                    >
                      মসলা
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerCategory("Beverages & Nutrition")}
                      className={`px-2.5 py-1 rounded-sm text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        pickerCategory === "Beverages & Nutrition"
                          ? "bg-sky-600 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      }`}
                    >
                      চা, দুধ ও পুষ্টি
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerCategory("Meat & Fish")}
                      className={`px-2.5 py-1 rounded-sm text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        pickerCategory === "Meat & Fish"
                          ? "bg-sky-600 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      }`}
                    >
                      ফ্রোজেন মাংস/মাছ
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerCategory("Medicine & Healthcare")}
                      className={`px-2.5 py-1 rounded-sm text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        pickerCategory === "Medicine & Healthcare"
                          ? "bg-sky-600 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      }`}
                    >
                      ওষুধ ও ফার্মেসি
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Scrollable Content Body */}
            <div className="p-4 overflow-y-auto flex-1 scrollbar-thin">
              {/* GROCERY / MEDICINE PRODUCT GRID */}
              {pickerOpen !== "gas" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {pickerProducts.map((p) => {
                    const isAlreadyAdded = items.find((i) => i.id === p.id);
                    const qty = isAlreadyAdded?.quantity || 0;

                    return (
                      <div
                        key={p.id}
                        className="p-3 rounded-sm border border-slate-200 bg-white hover:border-slate-300 transition-all flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="size-12 rounded-sm bg-slate-50 border border-slate-100 p-1 shrink-0 flex items-center justify-center">
                            <Image
                              src={p.image}
                              alt={p.name}
                              width={44}
                              height={44}
                              className="size-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <h5 className="text-xs font-bold text-slate-900 truncate">
                              {p.bengaliName || p.name}
                            </h5>
                            <span className="text-[10px] text-slate-500 block">
                              {p.unit}
                            </span>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="text-xs font-extrabold text-slate-900">
                                ৳{p.salePrice}
                              </span>
                              {p.regularPrice && (
                                <span className="text-[10px] text-slate-400 line-through">
                                  ৳{p.regularPrice}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Add / Stepper */}
                        <div className="shrink-0">
                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => addItem(p)}
                              className="h-8 px-3 rounded-sm bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                            >
                              <Plus className="size-3.5" />
                              <span>যোগ করুন</span>
                            </button>
                          ) : (
                            <div className="flex items-center border border-emerald-600 bg-emerald-600 text-white rounded-sm shadow-2xs">
                              <button
                                type="button"
                                onClick={() => decrementItem(p.id)}
                                className="size-7 flex items-center justify-center hover:bg-emerald-700 cursor-pointer"
                              >
                                <Minus className="size-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-bold">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => addItem(p)}
                                className="size-7 flex items-center justify-center hover:bg-emerald-700 cursor-pointer"
                              >
                                <Plus className="size-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* GAS CYLINDER CONFIGURATOR */}
              {pickerOpen === "gas" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {GAS_BRANDS.map((brand) => (
                      <div
                        key={brand.id}
                        className="p-3.5 rounded-sm border border-slate-200 bg-white hover:border-orange-300 transition-all flex flex-col justify-between"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="size-14 rounded-sm bg-slate-50 border border-slate-100 p-1 flex items-center justify-center shrink-0">
                            <Image
                              src={brand.image}
                              alt={brand.fullName}
                              width={50}
                              height={50}
                              className="size-full object-contain"
                            />
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                              {brand.fullName}
                            </h4>
                            <span className="text-[10px] text-orange-700 font-semibold block">
                              {brand.tagline}
                            </span>
                            <span className="text-[10px] text-slate-500 block mt-0.5">
                              দরজায় ডিজিটাল স্কেলে ওজন যাচাই
                            </span>
                          </div>
                        </div>

                        {/* 12kg vs 35kg Quick Choice */}
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              addGasItem(brand.id, "12kg", "refill");
                              setPickerOpen(null);
                            }}
                            className="p-2 rounded-sm border border-slate-200 hover:border-orange-600 hover:bg-orange-50/50 text-left cursor-pointer transition-colors"
                          >
                            <span className="font-bold text-slate-900 block text-[11px]">
                              ১২ কেজি রিফিল
                            </span>
                            <span className="text-orange-700 font-black text-xs">
                              ৳{brand.sizes["12kg"].refillPrice}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              addGasItem(brand.id, "35kg", "refill");
                              setPickerOpen(null);
                            }}
                            className="p-2 rounded-sm border border-slate-200 hover:border-orange-600 hover:bg-orange-50/50 text-left cursor-pointer transition-colors"
                          >
                            <span className="font-bold text-slate-900 block text-[11px]">
                              ৩৫ কেজি রিফিল
                            </span>
                            <span className="text-orange-700 font-black text-xs">
                              ৳{brand.sizes["35kg"].refillPrice}
                            </span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Done Action */}
            <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs shrink-0">
              <span className="text-slate-500">
                পণ্য নির্বাচন শেষ হলে ক্লোজ করুন
              </span>
              <Button
                size="sm"
                onClick={() => setPickerOpen(null)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs h-8 px-4 rounded-sm cursor-pointer"
              >
                সম্পন্ন করুন
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Universal Modals for Checkout and Gas */}
      <CheckoutModal />
      <GasCheckoutModal />

      {/* Global Footer */}
      <Footer />

      {/* Mobile Bottom Navigation with Cart Active */}
      <MobileBottomNav activeTab="cart" />
    </div>
  );
}
