"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Flame,
  ChevronRight,
  ArrowLeft,
  Scale,
  ShieldCheck,
  RotateCcw,
  Clock,
  Truck,
  CheckCircle2,
  HelpCircle,
} from "lucide-react";
import { Navbar } from "@/components/navbar/Navbar";
import { MobileBottomNav } from "@/components/navbar/MobileBottomNav";
import { Footer } from "@/components/landing/Footer";
import { GasBookingSection } from "@/components/landing/GasBookingSection";
import { GAS_BRANDS } from "@/lib/data/products";

export default function GasPage() {
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const handleDirectGasOrder = (
    brand: string,
    type: "refill" | "new",
    price: number
  ) => {
    setToastMessage(
      `গ্যাস ডেলিভারি অর্ডার প্রস্তুত: ${brand} (${
        type === "refill" ? "রিফিল" : "নতুন সিলিন্ডার"
      }) - ৳${price.toLocaleString("bn-BD")}`
    );
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-white text-slate-900 selection:bg-orange-100 selection:text-orange-900">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 flex items-center gap-2 rounded-sm bg-slate-900 text-white px-4 py-2.5 text-xs font-medium shadow-xl animate-in fade-in slide-in-from-top-2 duration-150 max-w-sm">
          <span className="size-2 rounded-full bg-orange-500 animate-pulse shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Universal Navbar */}
      <Navbar />

      <main className="flex-1 pb-16 md:pb-12">
        {/* Breadcrumb & Header Banner */}
        <div className="border-b border-slate-200/90 bg-slate-50/70 py-6 sm:py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
              <Link
                href="/"
                className="hover:text-emerald-700 transition-colors flex items-center gap-1"
              >
                <ArrowLeft className="size-3" />
                <span>হোমপেজ</span>
              </Link>
              <ChevronRight className="size-3 text-slate-400" />
              <span className="text-slate-900 font-semibold">
                এলপি গ্যাস সিলিন্ডার
              </span>
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="size-7 rounded-sm bg-orange-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                    <Flame className="size-4" />
                  </div>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                    এলপি গ্যাস ১২ কেজি ও ৩৫ কেজি এক্সপ্রেস ডেলিভারি
                  </h1>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  দরজায় ডিজিটাল স্কেলে ওজন মেপে সিলিন্ডার বুঝে নিন। যেকোনো অনুমোদিত ব্র্যান্ডের খালি সিলিন্ডারের বদলে রিফিল নিন অথবা নতুন সিলিন্ডার সংযোগ বুক করুন।
                </p>
              </div>

              {/* Express Badge */}
              <div className="flex flex-col sm:items-end gap-1 shrink-0">
                <div className="text-xs text-slate-700 bg-white border border-slate-200 px-3 py-2 rounded-sm shadow-2xs">
                  <span className="text-slate-400">ডেলিভারি ধরন: </span>
                  <strong className="text-orange-700">৩০ মিনিটে এক্সপ্রেস ভ্যান</strong>
                </div>
                <span className="text-[10px] text-slate-500 font-medium">
                  গ্রোসারি ব্যাগ থেকে আলাদা বিশেষায়িত ভ্যানে ডেলিভারি
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="border-b border-slate-100 bg-white py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-sm bg-orange-50/50 border border-orange-200/80 flex items-start gap-2.5">
                <Scale className="size-4 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold text-slate-900">দরজায় ওজন মাপার নিশ্চয়তা</strong>
                  <span className="text-[11px] text-slate-500">ডেলিভারিম্যানের সাথে ডিজিটাল স্কেল থাকে</span>
                </div>
              </div>

              <div className="p-3 rounded-sm bg-emerald-50/50 border border-emerald-200/80 flex items-start gap-2.5">
                <RotateCcw className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold text-slate-900">যেকোনো খালি সিলিন্ডার পরিবর্তন</strong>
                  <span className="text-[11px] text-slate-500">ব্র্যান্ড অদল-বদলে কোনো বাড়তি চার্জ নেই</span>
                </div>
              </div>

              <div className="p-3 rounded-sm bg-sky-50/50 border border-sky-200/80 flex items-start gap-2.5">
                <ShieldCheck className="size-4 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold text-slate-900">১০০% ইনট্যাক্ট নিরাপত্তা সিল</strong>
                  <span className="text-[11px] text-slate-500">কোম্পানির অরিজিনাল ক্যাপ ও সিল পরীক্ষিত</span>
                </div>
              </div>

              <div className="p-3 rounded-sm bg-slate-50 border border-slate-200 flex items-start gap-2.5">
                <Truck className="size-4 text-slate-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold text-slate-900">১২ কেজি ও ৩৫ কেজি কমার্শিয়াল</strong>
                  <span className="text-[11px] text-slate-500">বাসা ও রেস্তোরাঁর জন্য দ্রুত সাপ্লাই</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 1-Click Interactive Gas Booking Section */}
        <GasBookingSection onDirectGasOrder={handleDirectGasOrder} />

        {/* Available Brands Showcase Grid */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-4">
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              আমাদের অনুমোদিত এলপি গ্যাস পার্টনার ব্র্যান্ডসমূহ
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              বাংলাদেশ এনার্জি রেগুলেটরি কমিশন (BERC) নির্ধারিত মানসম্পন্ন সকল শীর্ষ ব্র্যান্ড
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {GAS_BRANDS.map((brand) => (
              <div
                key={brand.id}
                className="p-4 rounded-sm border border-slate-200 bg-white hover:border-orange-300 hover:shadow-xs transition-all flex flex-col items-center text-center group"
              >
                <div className="size-20 mb-2 p-1 flex items-center justify-center">
                  <Image
                    src={brand.image}
                    alt={brand.fullName}
                    width={70}
                    height={70}
                    className="size-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <h4 className="text-xs font-bold text-slate-900">{brand.fullName}</h4>
                <span className="text-[10px] text-orange-700 font-semibold mt-0.5">
                  {brand.tagline}
                </span>
                <div className="mt-3 pt-2 border-t border-slate-100 w-full flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">১২ কেজি রিফিল:</span>
                  <span className="font-bold text-slate-900">৳{brand.sizes["12kg"].refillPrice}</span>
                </div>
                <div className="mt-1 w-full flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">৩৫ কেজি রিফিল:</span>
                  <span className="font-bold text-slate-900">৳{brand.sizes["35kg"].refillPrice}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ & Safety Guidelines Accordion */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 pb-8">
          <div className="p-5 sm:p-7 rounded-sm border border-slate-200 bg-slate-50/70">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="size-5 text-orange-600" />
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                এলপি গ্যাস সিলিন্ডার ব্যবহারের প্রয়োজনীয় প্রশ্নোত্তর ও নিরাপত্তা
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-sm bg-white border border-slate-200 space-y-1">
                <h5 className="font-bold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                  <span>অন্য কোম্পানির খালি সিলিন্ডার থাকলে কি রিফিল নেওয়া যাবে?</span>
                </h5>
                <p className="text-[11px] text-slate-600 leading-relaxed pl-5">
                  হ্যাঁ, অবশ্যই। আপনার বাসায় বসুন্ধরা, ওমেরা, বেক্সিমকো বা যমুনার যেকোনো খালি সিলিন্ডার থাকলে সমপরিমাণ ওজনের যেকোনো ব্র্যান্ড দিয়ে রিফিল বদল করে নিতে পারবেন। কোনো বাড়তি ফি নেই।
                </p>
              </div>

              <div className="p-3.5 rounded-sm bg-white border border-slate-200 space-y-1">
                <h5 className="font-bold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                  <span>দরজায় ওজন মাপার ব্যবস্থা কীভাবে কাজ করে?</span>
                </h5>
                <p className="text-[11px] text-slate-600 leading-relaxed pl-5">
                  আমাদের প্রতিটি গ্যাস ডেলিভারি ভ্যানের সাথে ক্যালিব্রেটেড ডিজিটাল ঝুলন্ত স্কেল থাকে। ডেলিভারিম্যান আপনার উপস্থিতিতে খালি সিলিন্ডার ও নতুন ভর্তি সিলিন্ডারের ওজন মেপে নিখুঁত ১২ কেজি বা ৩৫ কেজি গ্যাস নিশ্চিত করবে।
                </p>
              </div>

              <div className="p-3.5 rounded-sm bg-white border border-slate-200 space-y-1">
                <h5 className="font-bold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                  <span>গ্যাস কেন গ্রোসারি অর্ডারের সাথে একই ব্যাগে আসে না?</span>
                </h5>
                <p className="text-[11px] text-slate-600 leading-relaxed pl-5">
                  নিরাপত্তা বিধিমালার কারণে ভারী গ্যাস সিলিন্ডার কখনও খাবার বা ওষুধের ব্যাগে বহন করা হয় না। এটি বিশেষায়িত ট্রলি ভ্যানে স্থানীয় ডিপো থেকে সরাসরি দ্রুত এক্সপ্রেস ডেলিভারিতে পাঠানো হয়।
                </p>
              </div>

              <div className="p-3.5 rounded-sm bg-white border border-slate-200 space-y-1">
                <h5 className="font-bold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                  <span>সিলিন্ডার লিক টেস্ট কি করা হয়?</span>
                </h5>
                <p className="text-[11px] text-slate-600 leading-relaxed pl-5">
                  প্রতিটি সিলিন্ডার ডিপো ছাড়ার আগে এবং আপনার দরজায় ডেলিভারির সময় ভালভ সিল ও লিকেজ টেস্ট ডিটেক্টর দিয়ে পরীক্ষা করা হয়।
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Mobile Bottom Navigation with Gas Tab Active */}
      <MobileBottomNav activeTab="gas" />
    </div>
  );
}

