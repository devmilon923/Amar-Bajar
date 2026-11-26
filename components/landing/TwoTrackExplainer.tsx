import * as React from "react";
import Link from "next/link";
import { ShoppingBag, Flame, CheckCircle2, ArrowRight } from "lucide-react";

export function TwoTrackExplainer() {
  return (
    <section className="py-6 sm:py-8 bg-slate-50 border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="p-4 sm:p-6 bg-white border border-slate-200/80 rounded-sm shadow-xs">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-sm">
              সহজ ও স্মার্ট ডেলিভারি ব্যবস্থা
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
              আমারবাজার যেভাবে কাজ করে (Two-Track System)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Track 1: Grocery & Pharmacy Bag */}
            <div className="p-4 rounded-sm border border-emerald-200 bg-emerald-50/40 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex size-7 items-center justify-center rounded-sm bg-emerald-600 text-white shrink-0">
                    <ShoppingBag className="size-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    ট্র্যাক ১: তাজা বাজার, গোডাউন ও ওষুধের ব্যাগ
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  শাকসবজি, মাছ-মাংস, নিত্যপণ্য এবং প্রয়োজনীয় ওষুধ একই শপিং ব্যাগে গুছিয়ে রাখুন। তাজা আড়ত পণ্য এক্সপ্রেস ডেলিভারিতে এবং গোডাউন পণ্য ও ওষুধ আপনার পছন্দের স্লটে পৌঁছে দেওয়া হয়।
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-emerald-100 flex flex-wrap items-center justify-between gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800">
                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                  <span>এক পেজেই সব প্যাকেজ</span>
                </span>
                <Link
                  href="/cart"
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-sm bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                >
                  <ShoppingBag className="size-3.5" />
                  <span>Shop Now (ব্যাগ সাজান)</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>

            {/* Track 2: Standalone Gas Order */}
            <div className="p-4 rounded-sm border border-orange-200 bg-orange-50/40 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex size-7 items-center justify-center rounded-sm bg-orange-600 text-white shrink-0">
                    <Flame className="size-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    ট্র্যাক ২: এলপি গ্যাস সিলিন্ডার সরাসরি বুকিং (Standalone Express)
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  গ্যাস সিলিন্ডারের অতিরিক্ত ওজন ও নিরাপত্তা সংক্রান্ত কারণে এটি গ্রোসারি অর্ডার ছাড়া আলাদা ১-ক্লিকে বুকিং হয়। দরজায় খালি সিলিন্ডার দিয়ে ডিজিটাল ওজন মেপে সিলিন্ডার বদল করে নিন।
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-orange-100 flex flex-wrap items-center justify-between gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-orange-800">
                  <CheckCircle2 className="size-3.5 text-orange-600 shrink-0" />
                  <span>খালি সিলিন্ডার বদল • ওজন যাচাই</span>
                </span>
                <Link
                  href="/gas"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-orange-700 hover:text-orange-800 transition-colors"
                >
                  <span>গ্যাস বুকিং দেখুন</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TwoTrackExplainer;
