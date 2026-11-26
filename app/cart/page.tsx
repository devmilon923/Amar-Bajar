"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Minus,
  Trash2,
  AlertTriangle,
  UploadCloud,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Flame,
  Scale,
  ShieldCheck,
  RotateCcw,
  X,
  Leaf,
  Snowflake,
  Moon,
} from "lucide-react";
import { Navbar } from "@/components/navbar/Navbar";
import { MobileBottomNav } from "@/components/navbar/MobileBottomNav";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { useCart, CartItem } from "@/components/cart/CartContext";
import { GAS_BRANDS } from "@/lib/data/products";

interface CartItemRowProps {
  item: CartItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
  badge?: React.ReactNode;
  footerSlot?: React.ReactNode;
}

/**
 * Mobile-first item row: stacks cleanly on compact phones so product names
 * never crush between thumbnail and stepper, then aligns in one row on sm+.
 */
function CartItemRow({
  item,
  onIncrement,
  onDecrement,
  onRemove,
  badge,
  footerSlot,
}: CartItemRowProps) {
  return (
    <div className="px-4 py-3.5 transition-colors">
      <div className="flex items-start sm:items-center justify-between gap-3">
        {/* Thumbnail + Product Meta */}
        <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
          <div className="size-12 sm:size-13 rounded-sm bg-slate-50 border border-slate-100 p-1 shrink-0 flex items-center justify-center">
            <Image
              src={item.image}
              alt={item.name}
              width={48}
              height={48}
              className="size-full object-contain"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4 className="text-[13px] sm:text-sm font-semibold text-slate-900 leading-snug line-clamp-2 sm:truncate">
                {item.bengaliName || item.name}
              </h4>
              {badge}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5 tabular-nums">
              <span>{item.unit}</span>
              <span>·</span>
              <span className="font-medium text-slate-700">৳{item.price}</span>
            </div>
          </div>
        </div>

        {/* Mobile top-right remove button */}
        <button
          type="button"
          onClick={onRemove}
          aria-label="আইটেম সরান"
          className="sm:hidden size-8 -mr-1.5 -mt-1 flex items-center justify-center text-slate-400 hover:text-red-600 rounded-sm cursor-pointer shrink-0"
        >
          <X className="size-4" />
        </button>

        {/* Desktop Stepper, Line Total & Remove */}
        <div className="hidden sm:flex items-center gap-3.5 shrink-0">
          <div className="inline-flex items-center border border-slate-200 rounded-sm bg-slate-50/70">
            <button
              type="button"
              onClick={onDecrement}
              aria-label="পরিমাণ কমান"
              className="size-8 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-7 text-center text-xs font-semibold text-slate-900 tabular-nums">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={onIncrement}
              aria-label="পরিমাণ বাড়ান"
              className="size-8 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              <Plus className="size-3.5" />
            </button>
          </div>

          <span className="text-sm font-bold text-slate-900 min-w-[56px] text-right tabular-nums">
            ৳{(item.price * item.quantity).toLocaleString()}
          </span>

          <button
            type="button"
            onClick={onRemove}
            aria-label="আইটেম সরান"
            className="size-8 flex items-center justify-center text-slate-400 hover:text-red-600 rounded-sm transition-colors cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>

      {/* Mobile Stepper & Subtotal Row */}
      <div className="mt-2.5 pl-[60px] flex items-center justify-between sm:hidden">
        <div className="inline-flex items-center border border-slate-200 rounded-sm bg-slate-50/70">
          <button
            type="button"
            onClick={onDecrement}
            aria-label="পরিমাণ কমান"
            className="size-8 flex items-center justify-center text-slate-600 active:bg-slate-200 transition-colors cursor-pointer"
          >
            <Minus className="size-3.5" />
          </button>
          <span className="w-8 text-center text-xs font-semibold text-slate-900 tabular-nums">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={onIncrement}
            aria-label="পরিমাণ বাড়ান"
            className="size-8 flex items-center justify-center text-slate-600 active:bg-slate-200 transition-colors cursor-pointer"
          >
            <Plus className="size-3.5" />
          </button>
        </div>

        <span className="text-sm font-bold text-slate-900 tabular-nums">
          ৳{(item.price * item.quantity).toLocaleString()}
        </span>
      </div>

      {footerSlot}
    </div>
  );
}

interface EmptyTrackPromptProps {
  message: string;
  buttonLabel: string;
  href?: string;
  onClick?: () => void;
}

function EmptyTrackPrompt({
  message,
  buttonLabel,
  href,
  onClick,
}: EmptyTrackPromptProps) {
  const controlClasses =
    "inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-sm border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-xs font-semibold text-slate-800 transition-colors cursor-pointer";

  return (
    <div className="px-4 py-7 text-center">
      <p className="text-xs text-slate-500 mb-3">{message}</p>
      {href ? (
        <Link href={href} className={controlClasses}>
          <Plus className="size-3.5 text-slate-500" />
          <span>{buttonLabel}</span>
        </Link>
      ) : (
        <button type="button" onClick={onClick} className={controlClasses}>
          <Plus className="size-3.5 text-slate-500" />
          <span>{buttonLabel}</span>
        </button>
      )}
    </div>
  );
}

export default function CartPage() {
  const {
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
    setItemPrescription,
    deliveryType,
    setDeliveryType,
    isPost3PM,
    isNightCutoff,
    openCheckout,
    openGasModal,
  } = useCart();

  // In-cart Gas Cylinder Picker Sheet State
  const [isGasPickerOpen, setIsGasPickerOpen] = React.useState(false);
  const [gasPickerType, setGasPickerType] = React.useState<"refill" | "new">(
    "refill",
  );

  // File upload ref for medicine cards
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [uploadingItemId, setUploadingItemId] = React.useState<string | null>(
    null,
  );

  // Escape key closes gas picker sheet
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsGasPickerOpen(false);
    };
    if (isGasPickerOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isGasPickerOpen]);

  // Night Cutoff rule
  const hasFreshItemsBlockedByNight = isNightCutoff && freshItems.length > 0;

  // Standard delivery slot text
  const standardSlotText = isPost3PM
    ? "আগামীকাল বিকেল ৪টা – ৫টা"
    : "আজ বিকেল ৪টা – ৫টা";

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

  // Totals
  const freshCount = freshItems.reduce((sum, i) => sum + i.quantity, 0);
  const frozenCount = frozenItems.reduce((sum, i) => sum + i.quantity, 0);
  const freshSubtotal = freshItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0,
  );
  const frozenSubtotal = frozenItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0,
  );
  const freshDeliveryFee = freshItems.length > 0 ? 60 : 0;
  const frozenDeliveryFee =
    frozenItems.length > 0 ? (deliveryType === "express" ? 60 : 35) : 0;
  const gasTotal = gasItem ? gasItem.price : 0;

  const activeTrackCount = [
    freshItems.length > 0,
    frozenItems.length > 0,
    gasItem !== null,
  ].filter(Boolean).length;

  const grandTotal =
    freshSubtotal +
    freshDeliveryFee +
    frozenSubtotal +
    frozenDeliveryFee +
    gasTotal;

  const scrollToTrack = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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

      <main className="flex-1 pt-4 pb-24 md:py-8">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          {/* Compact Page Header */}
          <div className="mb-4 sm:mb-6">
            <Link
              href="/bazar"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-emerald-700 transition-colors mb-2"
            >
              <ArrowLeft className="size-3.5" />
              <span>কেনাকাটায় ফিরে যান</span>
            </Link>

            <div className="flex items-center justify-between gap-3">
              <div>
                <h1 className="text-lg sm:text-2xl font-bold text-slate-900 tracking-tight">
                  শপিং ব্যাগ
                </h1>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  গুণমান রক্ষায় তাজা বাজার, গোডাউন ও গ্যাস আলাদা ট্র্যাকে ডেলিভারি হয়।
                </p>
              </div>

              <span className="px-2.5 py-1 rounded-sm bg-white border border-slate-200 text-[11px] font-medium text-slate-600 shrink-0 tabular-nums">
                {activeTrackCount > 0 ? `${activeTrackCount}টি সক্রিয় প্যাকেজ` : "ব্যাগ খালি"}
              </span>
            </div>

            {/* Quiet Night Cutoff Notice */}
            {isNightCutoff && (
              <div className="mt-3 p-3 rounded-sm bg-amber-50/80 border border-amber-200 text-xs text-amber-950 flex items-start gap-2.5">
                <Moon className="size-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block">
                    রাত ৮টার পর আড়ত বন্ধ
                  </span>
                  <span className="text-[11px] text-amber-900/90 block mt-0.5 leading-relaxed">
                    তাজা কাঁচাবাজার আগামীকাল সকাল ৮টায় পুনরায় শুরু হবে। গোডাউন স্টক, ওষুধ ও গ্যাস এখনই অর্ডার করা যাবে।
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Quick Overview Strip (visible below lg) */}
          <div className="lg:hidden bg-white border border-slate-200/90 rounded-sm p-3 mb-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-xs font-medium text-slate-500">
                সর্বমোট প্রদেয় বিল
              </span>
              <span className="text-base font-bold text-emerald-700 tabular-nums">
                ৳{grandTotal.toLocaleString()}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToTrack("track-fresh")}
                className="px-2 py-1.5 rounded-sm bg-slate-50 hover:bg-slate-100 text-left transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-1 text-[10px] font-medium text-slate-500">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  তাজা ({freshCount})
                </span>
                <span className="text-xs font-semibold text-slate-900 tabular-nums block mt-0.5">
                  {freshItems.length > 0
                    ? `৳${(freshSubtotal + freshDeliveryFee).toLocaleString()}`
                    : "৳০"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToTrack("track-frozen")}
                className="px-2 py-1.5 rounded-sm bg-slate-50 hover:bg-slate-100 text-left transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-1 text-[10px] font-medium text-slate-500">
                  <span className="size-1.5 rounded-full bg-sky-500" />
                  গোডাউন ({frozenCount})
                </span>
                <span className="text-xs font-semibold text-slate-900 tabular-nums block mt-0.5">
                  {frozenItems.length > 0
                    ? `৳${(frozenSubtotal + frozenDeliveryFee).toLocaleString()}`
                    : "৳০"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToTrack("track-gas")}
                className="px-2 py-1.5 rounded-sm bg-slate-50 hover:bg-slate-100 text-left transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-1 text-[10px] font-medium text-slate-500">
                  <span className="size-1.5 rounded-full bg-orange-500" />
                  গ্যাস ({gasItem ? 1 : 0})
                </span>
                <span className="text-xs font-semibold text-slate-900 tabular-nums block mt-0.5">
                  {gasItem ? `৳${gasItem.price.toLocaleString()}` : "৳০"}
                </span>
              </button>
            </div>
          </div>

          {/* Main Grid: 8 cols Tracks + 4 cols Desktop Sticky Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* Left Column: 3 Fulfillment Cards */}
            <div className="lg:col-span-8 space-y-4">
              {/* ======================================================== */}
              {/* 1. FRESH MARKET WET PRODUCE (fresh) */}
              {/* ======================================================== */}
              <section
                id="track-fresh"
                className="scroll-mt-20 rounded-sm border border-slate-200/90 bg-white overflow-hidden"
              >
                {/* Track Header */}
                <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="size-8 rounded-sm bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <Leaf className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900 truncate">
                        তাজা কাঁচাবাজার ও মাছ-মাংস
                      </h2>
                      <p className="text-[11px] text-slate-500 truncate">
                        সরাসরি আড়ত · এক্সপ্রেস ৩০-৪৫ মিনিট
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {freshItems.length > 0 && (
                      <>
                        <Link
                          href="/bazar?type=fresh"
                          className="h-7 px-2.5 rounded-sm border border-slate-200 hover:bg-slate-50 text-[11px] font-medium text-slate-700 inline-flex items-center gap-1 transition-colors"
                        >
                          <Plus className="size-3" />
                          <span>যোগ করুন</span>
                        </Link>
                        <button
                          type="button"
                          onClick={clearFreshItems}
                          aria-label="তাজা আইটেম খালি করুন"
                          className="size-7 flex items-center justify-center text-slate-400 hover:text-red-600 rounded-sm cursor-pointer transition-colors"
                          title="সব সরান"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Items List or Empty State */}
                {freshItems.length === 0 ? (
                  <EmptyTrackPrompt
                    message="তাজা কাঁচাবাজার বা মাছ-মাংসের কোনো পণ্য ব্যাগে নেই।"
                    buttonLabel="তাজা বাজার যোগ করুন"
                    href="/bazar?type=fresh"
                  />
                ) : (
                  <>
                    <div className="divide-y divide-slate-100">
                      {freshItems.map((item) => (
                        <CartItemRow
                          key={item.id}
                          item={item}
                          onIncrement={() => addItem(item, "grocery")}
                          onDecrement={() => decrementItem(item.id)}
                          onRemove={() => removeItem(item.id)}
                        />
                      ))}
                    </div>

                    {/* Track Checkout Bar */}
                    <div className="px-4 py-3 bg-slate-50/70 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div className="flex items-baseline justify-between sm:block">
                        <span className="text-[11px] text-slate-500 block">
                          পণ্য ৳{freshSubtotal.toLocaleString()} + এক্সপ্রেস ফি ৳{freshDeliveryFee}
                        </span>
                        <span className="text-sm font-bold text-slate-900 tabular-nums">
                          মোট ৳{(freshSubtotal + freshDeliveryFee).toLocaleString()}
                        </span>
                      </div>

                      <Button
                        size="sm"
                        onClick={() => {
                          if (!hasFreshItemsBlockedByNight) {
                            openCheckout("fresh");
                          }
                        }}
                        disabled={hasFreshItemsBlockedByNight}
                        className={`w-full sm:w-auto h-10 sm:h-9 px-4 font-semibold text-xs rounded-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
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
                            <span>তাজা বাজার অর্ডার করুন</span>
                            <ArrowRight className="size-3.5" />
                          </>
                        )}
                      </Button>
                    </div>
                  </>
                )}
              </section>

              {/* ======================================================== */}
              {/* 2. FROZEN, DRY STAPLES, SPICES & MEDICINE (frozen) */}
              {/* ======================================================== */}
              <section
                id="track-frozen"
                className="scroll-mt-20 rounded-sm border border-slate-200/90 bg-white overflow-hidden"
              >
                {/* Track Header */}
                <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="size-8 rounded-sm bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                      <Snowflake className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900 truncate">
                        শুকনো বাজার, ফ্রোজেন ও ওষুধ
                      </h2>
                      <p className="text-[11px] text-slate-500 truncate">
                        নিজস্ব গোডাউন স্টক · চাল-ডাল, মসলা ও ফার্মেসি
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {frozenItems.length > 0 && (
                      <>
                        <Link
                          href="/bazar?type=frozen"
                          className="h-7 px-2.5 rounded-sm border border-slate-200 hover:bg-slate-50 text-[11px] font-medium text-slate-700 inline-flex items-center gap-1 transition-colors"
                        >
                          <Plus className="size-3" />
                          <span>যোগ করুন</span>
                        </Link>
                        <button
                          type="button"
                          onClick={clearFrozenItems}
                          aria-label="গোডাউন আইটেম খালি করুন"
                          className="size-7 flex items-center justify-center text-slate-400 hover:text-red-600 rounded-sm cursor-pointer transition-colors"
                          title="সব সরান"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Items List or Empty State */}
                {frozenItems.length === 0 ? (
                  <EmptyTrackPrompt
                    message="চাল-ডাল, ফ্রোজেন খাবার বা ওষুধের কোনো পণ্য ব্যাগে নেই।"
                    buttonLabel="গোডাউন পণ্য ও ওষুধ যোগ করুন"
                    href="/bazar?type=frozen"
                  />
                ) : (
                  <>
                    <div className="divide-y divide-slate-100">
                      {frozenItems.map((item) => {
                        const isRxMedicine =
                          item.productType === "medicine" ||
                          item.prescriptionRequired;
                        const hasRxAttached = !!item.prescriptionFile;

                        return (
                          <CartItemRow
                            key={item.id}
                            item={item}
                            onIncrement={() => addItem(item, item.productType)}
                            onDecrement={() => decrementItem(item.id)}
                            onRemove={() => removeItem(item.id)}
                            badge={
                              isRxMedicine ? (
                                <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded-xs bg-amber-50 text-amber-800 border border-amber-200/80">
                                  Rx আবশ্যক
                                </span>
                              ) : undefined
                            }
                            footerSlot={
                              isRxMedicine ? (
                                <div className="mt-2.5 pl-[60px] sm:pl-[64px] flex flex-wrap items-center justify-between gap-2">
                                  <div className="text-[11px] flex items-center gap-1.5">
                                    {hasRxAttached ? (
                                      <span className="text-emerald-700 font-medium inline-flex items-center gap-1">
                                        <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                                        <span className="truncate max-w-[180px] sm:max-w-[260px]">
                                          {item.prescriptionFile}
                                        </span>
                                      </span>
                                    ) : (
                                      <span className="text-amber-800 font-medium inline-flex items-center gap-1">
                                        <AlertTriangle className="size-3.5 text-amber-600 shrink-0" />
                                        <span>প্রেসক্রিপশন ছবি প্রয়োজন</span>
                                      </span>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => handleTriggerUpload(item.id)}
                                      className="h-7 px-2.5 rounded-sm bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-[11px] font-medium cursor-pointer transition-colors inline-flex items-center gap-1"
                                    >
                                      <UploadCloud className="size-3 text-sky-600" />
                                      <span>
                                        {hasRxAttached ? "পরিবর্তন" : "আপলোড"}
                                      </span>
                                    </button>
                                    {!hasRxAttached && (
                                      <button
                                        type="button"
                                        onClick={() => handleSampleRx(item.id)}
                                        className="text-[11px] text-slate-500 hover:text-slate-800 underline underline-offset-2 cursor-pointer"
                                      >
                                        স্যাম্পল ব্যবহার
                                      </button>
                                    )}
                                  </div>
                                </div>
                              ) : undefined
                            }
                          />
                        );
                      })}
                    </div>

                    {/* Clean Delivery Slot Selector */}
                    <div className="px-4 py-3 border-t border-slate-100 bg-white">
                      <span className="text-[11px] font-medium text-slate-500 block mb-2">
                        ডেলিভারি সময় বেছে নিন
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setDeliveryType("standard")}
                          className={`p-2.5 rounded-sm border text-left transition-all cursor-pointer ${
                            deliveryType === "standard"
                              ? "border-sky-600 bg-sky-50/40"
                              : "border-slate-200 hover:border-slate-300 bg-white"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-900">
                              Standard
                            </span>
                            <span className="font-bold text-slate-900 tabular-nums">
                              ৳৩৫
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500 block mt-0.5 truncate">
                            {standardSlotText}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeliveryType("express")}
                          className={`p-2.5 rounded-sm border text-left transition-all cursor-pointer ${
                            deliveryType === "express"
                              ? "border-sky-600 bg-sky-50/40"
                              : "border-slate-200 hover:border-slate-300 bg-white"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-900">
                              Express
                            </span>
                            <span className="font-bold text-slate-900 tabular-nums">
                              ৳৬০
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500 block mt-0.5 truncate">
                            ৩০–৪৫ মিনিটে ডেলিভারি
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Track Checkout Bar */}
                    <div className="px-4 py-3 bg-slate-50/70 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div className="flex items-baseline justify-between sm:block">
                        <span className="text-[11px] text-slate-500 block">
                          পণ্য ৳{frozenSubtotal.toLocaleString()} +{" "}
                          {deliveryType === "express" ? "Express" : "Standard"} ৳
                          {frozenDeliveryFee}
                        </span>
                        <span className="text-sm font-bold text-slate-900 tabular-nums">
                          মোট ৳{(frozenSubtotal + frozenDeliveryFee).toLocaleString()}
                        </span>
                      </div>

                      <Button
                        size="sm"
                        onClick={() => {
                          if (!frozenMissingRx) {
                            openCheckout("frozen");
                          }
                        }}
                        disabled={frozenMissingRx}
                        className={`w-full sm:w-auto h-10 sm:h-9 px-4 font-semibold text-xs rounded-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                          frozenMissingRx
                            ? "bg-amber-600 text-white cursor-not-allowed opacity-90"
                            : "bg-sky-600 hover:bg-sky-700 text-white"
                        }`}
                      >
                        {frozenMissingRx ? (
                          <>
                            <AlertTriangle className="size-3.5" />
                            <span>প্রেসক্রিপশন আপলোড করুন</span>
                          </>
                        ) : (
                          <>
                            <span>গোডাউন ও ওষুধ অর্ডার করুন</span>
                            <ArrowRight className="size-3.5" />
                          </>
                        )}
                      </Button>
                    </div>
                  </>
                )}
              </section>

              {/* ======================================================== */}
              {/* 3. LPG GAS CYLINDER (STANDALONE TRACK) */}
              {/* ======================================================== */}
              <section
                id="track-gas"
                className="scroll-mt-20 rounded-sm border border-slate-200/90 bg-white overflow-hidden"
              >
                {/* Track Header */}
                <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="size-8 rounded-sm bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                      <Flame className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900 truncate">
                        এলপি গ্যাস সিলিন্ডার
                      </h2>
                      <p className="text-[11px] text-slate-500 truncate">
                        স্ট্যান্ডঅ্যালন ভ্যান ডেলিভারি · দরজায় ওজন যাচাই
                      </p>
                    </div>
                  </div>

                  {gasItem && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setGasPickerType(gasItem.type);
                          setIsGasPickerOpen(true);
                        }}
                        className="h-7 px-2.5 rounded-sm border border-slate-200 hover:bg-slate-50 text-[11px] font-medium text-slate-700 cursor-pointer transition-colors"
                      >
                        পরিবর্তন
                      </button>
                      <button
                        type="button"
                        onClick={removeGasItem}
                        aria-label="সিলিন্ডার সরান"
                        className="size-7 flex items-center justify-center text-slate-400 hover:text-red-600 rounded-sm cursor-pointer transition-colors"
                        title="সরিয়ে ফেলুন"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Cylinder Body or Empty State */}
                {!gasItem ? (
                  <EmptyTrackPrompt
                    message="কোনো গ্যাস সিলিন্ডার নির্বাচন করা নেই।"
                    buttonLabel="গ্যাস সিলিন্ডার নির্বাচন করুন"
                    onClick={() => setIsGasPickerOpen(true)}
                  />
                ) : (
                  <>
                    <div className="px-4 py-3.5 flex items-start sm:items-center justify-between gap-3">
                      <div className="flex items-start sm:items-center gap-3 min-w-0">
                        <div className="size-12 sm:size-13 rounded-sm bg-slate-50 border border-slate-100 p-1 shrink-0 flex items-center justify-center">
                          <Image
                            src={gasItem.image}
                            alt={gasItem.fullName}
                            width={48}
                            height={48}
                            className="size-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h4 className="text-[13px] sm:text-sm font-semibold text-slate-900">
                              {gasItem.fullName}
                            </h4>
                            <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded-xs bg-slate-100 text-slate-700">
                              {gasItem.size === "12kg"
                                ? "১২ কেজি"
                                : "৩৫ কেজি"}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-600 block mt-0.5">
                            {gasItem.type === "refill"
                              ? "খালি সিলিন্ডার দিয়ে রিফিল বদল"
                              : "সম্পূর্ণ নতুন সিলিন্ডার সংযোগ"}
                          </span>
                          <span className="text-[11px] text-slate-500 inline-flex items-center gap-1 mt-1">
                            <Scale className="size-3 text-emerald-600 shrink-0" />
                            <span>দরজায় ডিজিটাল স্কেলে ওজন যাচাই</span>
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-[10px] text-slate-400 block">
                          মূল্য
                        </span>
                        <span className="text-sm sm:text-base font-bold text-slate-900 tabular-nums">
                          ৳{gasItem.price.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Track Checkout Bar */}
                    <div className="px-4 py-3 bg-slate-50/70 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <span className="text-[11px] text-slate-500">
                        ভ্যান ডেলিভারি ফ্রি · এক্সপ্রেস বুকিং
                      </span>

                      <Button
                        size="sm"
                        onClick={() =>
                          openGasModal(
                            gasItem.brandId,
                            gasItem.size,
                            gasItem.type,
                          )
                        }
                        className="w-full sm:w-auto h-10 sm:h-9 px-4 font-semibold text-xs bg-orange-600 hover:bg-orange-700 text-white rounded-sm flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Flame className="size-3.5" />
                        <span>গ্যাস এক্সপ্রেস বুকিং করুন</span>
                        <ArrowRight className="size-3.5" />
                      </Button>
                    </div>
                  </>
                )}
              </section>
            </div>

            {/* Right Column: Order Summary (Sticky on Desktop) */}
            <aside className="lg:col-span-4">
              <div className="bg-white border border-slate-200/90 rounded-sm p-4 sm:p-5 lg:sticky lg:top-20">
                <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100">
                  অর্ডার সারসংক্ষেপ
                </h3>

                <div className="divide-y divide-slate-100 text-xs">
                  <div className="py-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-medium text-slate-800 block">
                        তাজা কাঁচাবাজার
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {freshItems.length > 0
                          ? `${freshCount}টি পণ্য · Express ৳৬০`
                          : "যোগ করা হয়নি"}
                      </span>
                    </div>
                    <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                      {freshItems.length > 0
                        ? `৳${(freshSubtotal + freshDeliveryFee).toLocaleString()}`
                        : "৳০"}
                    </span>
                  </div>

                  <div className="py-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-medium text-slate-800 block">
                        গোডাউন ও ওষুধ
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {frozenItems.length > 0
                          ? `${frozenCount}টি পণ্য · ${deliveryType === "express" ? "Express ৳৬০" : "Standard ৳৩৫"}`
                          : "যোগ করা হয়নি"}
                      </span>
                    </div>
                    <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                      {frozenItems.length > 0
                        ? `৳${(frozenSubtotal + frozenDeliveryFee).toLocaleString()}`
                        : "৳০"}
                    </span>
                  </div>

                  <div className="py-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-medium text-slate-800 block">
                        এলপি গ্যাস সিলিন্ডার
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {gasItem
                          ? `${gasItem.brandName} · ${gasItem.size === "12kg" ? "১২ কেজি" : "৩৫ কেজি"}`
                          : "সিলেক্ট করা নেই"}
                      </span>
                    </div>
                    <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                      {gasItem ? `৳${gasItem.price.toLocaleString()}` : "৳০"}
                    </span>
                  </div>
                </div>

                {/* Grand Total */}
                <div className="pt-3 mt-1 border-t border-slate-200/80 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">
                    সর্বমোট প্রদেয় বিল
                  </span>
                  <span className="text-lg font-bold text-emerald-700 tabular-nums">
                    ৳{grandTotal.toLocaleString()}
                  </span>
                </div>

                {/* Guarantees */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 text-[11px] text-slate-500 space-y-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-3.5 text-emerald-600 shrink-0" />
                    <span>১০০% খাঁটি পণ্য ও ডিজিটাল ওজন যাচাই</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RotateCcw className="size-3.5 text-emerald-600 shrink-0" />
                    <span>ত্রুটি পেলে ডেলিভারির সময় তাৎক্ষণিক ফেরত</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* ======================================================== */}
      {/* IN-CART GAS CYLINDER PICKER (Bottom Sheet on Mobile, Modal on Desktop) */}
      {/* ======================================================== */}
      {isGasPickerOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-150 animate-in fade-in"
            onClick={() => setIsGasPickerOpen(false)}
          />

          {/* Sheet / Dialog */}
          <div className="relative w-full sm:max-w-2xl max-h-[88vh] overflow-hidden bg-white rounded-t-xl sm:rounded-sm shadow-2xl border-t sm:border border-slate-200 z-50 flex flex-col animate-in fade-in slide-in-from-bottom-4 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-150">
            {/* Mobile Drag Handle Indicator */}
            <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mt-2.5 sm:hidden shrink-0" />

            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="size-8 rounded-sm bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <Flame className="size-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 truncate">
                    এলপি গ্যাস সিলিন্ডার নির্বাচন
                  </h3>
                  <span className="text-[11px] text-slate-500 block truncate">
                    ১২ কেজি ও ৩৫ কেজি সিলিন্ডার
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsGasPickerOpen(false)}
                aria-label="বন্ধ করুন"
                className="size-8 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-sm cursor-pointer shrink-0"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Gas Refill vs New Segmented Toggle */}
            <div className="px-4 py-2.5 bg-slate-50/70 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
              <span className="text-xs font-medium text-slate-600">
                অর্ডারের ধরন:
              </span>
              <div className="inline-flex items-center p-0.5 rounded-sm bg-slate-200/70">
                <button
                  type="button"
                  onClick={() => setGasPickerType("refill")}
                  className={`px-3 py-1 rounded-xs text-xs font-medium transition-all cursor-pointer ${
                    gasPickerType === "refill"
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  রিফিল বদল
                </button>
                <button
                  type="button"
                  onClick={() => setGasPickerType("new")}
                  className={`px-3 py-1 rounded-xs text-xs font-medium transition-all cursor-pointer ${
                    gasPickerType === "new"
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  নতুন সিলিন্ডার
                </button>
              </div>
            </div>

            {/* Scrollable Gas Cylinder List */}
            <div className="p-3.5 sm:p-4 overflow-y-auto flex-1 scrollbar-thin">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {GAS_BRANDS.map((brand) => {
                  const price12 =
                    gasPickerType === "refill"
                      ? brand.sizes["12kg"].refillPrice
                      : brand.sizes["12kg"].newPrice;
                  const price35 =
                    gasPickerType === "refill"
                      ? brand.sizes["35kg"].refillPrice
                      : brand.sizes["35kg"].newPrice;

                  return (
                    <div
                      key={brand.id}
                      className="p-3 rounded-sm border border-slate-200/90 bg-white flex flex-col justify-between"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="size-12 rounded-sm bg-slate-50 border border-slate-100 p-1 flex items-center justify-center shrink-0">
                          <Image
                            src={brand.image}
                            alt={brand.fullName}
                            width={44}
                            height={44}
                            className="size-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                            {brand.fullName}
                          </h4>
                          <span className="text-[11px] text-slate-500 block truncate">
                            {brand.tagline}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => {
                            addGasItem(brand.id, "12kg", gasPickerType);
                            setIsGasPickerOpen(false);
                          }}
                          className="p-2 rounded-sm border border-slate-200 hover:border-orange-600 hover:bg-orange-50/40 text-left cursor-pointer transition-colors"
                        >
                          <span className="text-[11px] font-medium text-slate-600 block">
                            ১২ কেজি
                          </span>
                          <span className="text-xs font-bold text-slate-900 tabular-nums">
                            ৳{price12.toLocaleString()}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            addGasItem(brand.id, "35kg", gasPickerType);
                            setIsGasPickerOpen(false);
                          }}
                          className="p-2 rounded-sm border border-slate-200 hover:border-orange-600 hover:bg-orange-50/40 text-left cursor-pointer transition-colors"
                        >
                          <span className="text-[11px] font-medium text-slate-600 block">
                            ৩৫ কেজি
                          </span>
                          <span className="text-xs font-bold text-slate-900 tabular-nums">
                            ৳{price35.toLocaleString()}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Done Action */}
            <div className="px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs shrink-0">
              <span className="text-slate-500">
                নির্বাচন শেষে সম্পন্ন করুন চাপুন
              </span>
              <Button
                size="sm"
                onClick={() => setIsGasPickerOpen(false)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs h-8 px-4 rounded-sm cursor-pointer"
              >
                সম্পন্ন করুন
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer />

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav activeTab="cart" />
    </div>
  );
}
