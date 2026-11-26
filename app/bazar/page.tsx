"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, ChevronRight, ArrowLeft, X } from "lucide-react";
import { Navbar } from "@/components/navbar/Navbar";
import { MobileBottomNav } from "@/components/navbar/MobileBottomNav";
import { Footer } from "@/components/landing/Footer";
import {
  ALL_GROCERY_PRODUCTS,
  GroceryProduct,
  ProductCategory,
} from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductDetailsModal } from "@/components/product/ProductDetailsModal";
import { useCart } from "@/components/cart/CartContext";

const CATEGORY_TABS: {
  value: ProductCategory | "all";
  label: string;
  subtitle: string;
}[] = [
  { value: "all", label: "All", subtitle: "সব পণ্য" },
  {
    value: "Grocery & Staples",
    label: "Grocery & Staples",
    subtitle: "নিত্যপণ্য",
  },
  { value: "Meat & Fish", label: "Meat & Fish", subtitle: "মাছ ও মাংস" },
  { value: "Spices & Masala", label: "Spices & Masala", subtitle: "মসলা" },
  {
    value: "Beverages & Nutrition",
    label: "Beverages & Nutrition",
    subtitle: "পানীয়",
  },
  {
    value: "Medicine & Healthcare",
    label: "Medicine & Healthcare",
    subtitle: "ওষুধ",
  },
];

function BazarTypeSync({
  onType,
}: {
  onType: (type: "all" | "fresh" | "frozen") => void;
}) {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");

  React.useEffect(() => {
    if (typeParam === "fresh" || typeParam === "frozen") {
      onType(typeParam);
    }
  }, [typeParam, onType]);

  return null;
}

export default function BazarCatalogPage() {
  const { addItem, decrementItem, items, isPost3PM, isNightCutoff } = useCart();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<
    ProductCategory | "all"
  >("all");
  const [specialFilter, setSpecialFilter] = React.useState<
    "all" | "fresh" | "frozen"
  >("all");
  const [selectedDetailItem, setSelectedDetailItem] =
    React.useState<GroceryProduct | null>(null);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const getItemCount = (id: string) => {
    return items.find((i) => i.id === id)?.quantity || 0;
  };

  const filteredItems = ALL_GROCERY_PRODUCTS.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" ? true : item.category === selectedCategory;
    const matchesSpecial =
      specialFilter === "all" ? true : item.productType === specialFilter;
    const matchesSearch =
      searchQuery.trim() === ""
        ? true
        : item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (item.bengaliName &&
            item.bengaliName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSpecial && matchesSearch;
  });

  const handleAdd = (item: GroceryProduct) => {
    addItem(item);
    setToastMessage(`"${item.bengaliName || item.name}" কার্টে যোগ করা হয়েছে।`);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleDecrement = (item: GroceryProduct) => {
    decrementItem(item.id);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-white text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      <React.Suspense fallback={null}>
        <BazarTypeSync onType={setSpecialFilter} />
      </React.Suspense>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 flex items-center gap-2 rounded-sm bg-slate-900 text-white px-4 py-2.5 text-xs font-medium shadow-xl animate-in fade-in slide-in-from-top-2 duration-150 max-w-sm">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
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
                কাঁচাবাজার ও নিত্যপণ্য
              </span>
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                  কাঁচাবাজার ও নিত্যপ্রয়োজনীয় পণ্যের তালিকা
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl leading-relaxed">
                  প্রতিদিনের তাজা শাকসবজি, ডিম, মাছ, মাংস ও চাল-ডাল — আড়ত ও
                  খামার থেকে বাছাইকৃত ১০০% খাঁটি পণ্য ৩০ মিনিটে ডেলিভারি।
                </p>
              </div>

              <div className="text-xs text-slate-600 bg-white border border-slate-200 px-3 py-2 rounded-sm shrink-0 shadow-2xs self-start sm:self-auto">
                <span className="text-slate-400">ডেলিভারি সময়: </span>
                <strong className="text-emerald-700">
                  {isNightCutoff
                    ? "Express ৩০-৪৫ মিনিট (নিজস্ব স্টক)"
                    : isPost3PM
                      ? "Express ৩০-৪৫ মিনিট / Standard আগামীকাল"
                      : "৩০-৪৫ মিনিট"}
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* Night Cutoff Guardrail Alert Banner */}
        {isNightCutoff && (
          <div className="bg-amber-500/10 border-b border-amber-300/80 px-4 py-3">
            <div className="mx-auto max-w-7xl px-0 sm:px-6 lg:px-8 flex items-start sm:items-center gap-3">
              <div className="size-8 rounded-full bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 font-bold">
                🌙
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-amber-950">
                    রাত ৮টার কাঁচাবাজার আড়ত কাটঅফ কার্যকর:
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-xs bg-red-100 text-red-800 border border-red-200">
                    তাজা কাঁচাবাজার বন্ধ
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-xs bg-emerald-100 text-emerald-800 border border-emerald-200">
                    নিজস্ব স্টক ও ফ্রোজেন উন্মুক্ত
                  </span>
                </div>
                <p className="text-[11px] text-amber-900 mt-0.5 leading-relaxed">
                  রাত ৮টার পর স্থানীয় কাঁচা আড়ত বন্ধ থাকায় তাজা শাকসবজি ও তাজা
                  মাছ-মাংসের অর্ডার নেওয়া বন্ধ রয়েছে (কাল সকাল ৮টায় উন্মুক্ত
                  হবে)। নিজস্ব গোডাউনে থাকা শুকনো পণ্য (চাল, ডাল, তেল), মসলা,
                  ফ্রোজেন চিকেন/মাছ এবং এলপি গ্যাস ও ওষুধ এক্সপ্রেস ডেলিভারিতে
                  অর্ডার করতে পারবেন।
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Search & Category Filter Bar */}
        <div className="border-b border-slate-200/80 bg-white/95 backdrop-blur-xs sticky top-16 z-30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Row 1: Clean Underline Schema Category Tabs */}
            <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto scrollbar-none border-b border-slate-100">
              {CATEGORY_TABS.map((tab) => {
                const isActive = selectedCategory === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    title={tab.subtitle}
                    onClick={() => setSelectedCategory(tab.value)}
                    className={`relative py-3 text-xs sm:text-[13px] whitespace-nowrap transition-colors duration-150 cursor-pointer border-b-2 -mb-px flex items-center gap-1.5 ${
                      isActive
                        ? "border-emerald-600 text-emerald-700 font-semibold"
                        : "border-transparent text-slate-500 hover:text-slate-900 font-medium"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.value === "all" && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-sm tabular-nums ${
                          isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {ALL_GROCERY_PRODUCTS.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Row 2: Search Input + Minimal Segmented Type Filter + Result Count */}
            <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              {/* Search */}
              <div className="relative w-full sm:w-72 md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="পণ্য বা বিবরণ খুঁজুন..."
                  className="w-full h-8.5 pl-8.5 pr-8 rounded-sm border border-slate-200 bg-slate-50/60 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600/30 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="অনুসন্ধান মুছুন"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>

              {/* Segmented Control & Count */}
              <div className="flex items-center justify-between sm:justify-end gap-3 overflow-x-auto scrollbar-none">
                <div
                  role="group"
                  aria-label="পণ্যের ধরন ফিল্টার"
                  className="inline-flex items-center p-0.5 rounded-sm bg-slate-100 border border-slate-200/70 shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => setSpecialFilter("all")}
                    className={`px-2.5 py-1 rounded-xs text-[11px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                      specialFilter === "all"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    সব ধরন
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpecialFilter("fresh")}
                    className={`px-2.5 py-1 rounded-xs text-[11px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                      specialFilter === "fresh"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <span className="size-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span>Fresh · তাজা আড়ত</span>
                    {isNightCutoff && (
                      <span className="text-[10px] text-amber-700 font-normal">
                        (বন্ধ)
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpecialFilter("frozen")}
                    className={`px-2.5 py-1 rounded-xs text-[11px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                      specialFilter === "frozen"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <span className="size-1.5 rounded-full bg-sky-500 shrink-0" />
                    <span>Frozen · গোডাউন</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 shrink-0 text-[11px] text-slate-500">
                  <span className="tabular-nums hidden md:inline">
                    {filteredItems.length}টি পণ্য
                  </span>
                  {(selectedCategory !== "all" ||
                    specialFilter !== "all" ||
                    searchQuery !== "") && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory("all");
                        setSpecialFilter("all");
                        setSearchQuery("");
                      }}
                      className="text-slate-500 hover:text-emerald-700 font-medium underline underline-offset-2 cursor-pointer"
                    >
                      রিসেট
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid: 5 columns on desktop, strictly 1:1 image aspect ratio */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-sm border border-slate-200/80">
              <span className="text-3xl block mb-2">🔍</span>
              <h3 className="text-sm font-bold text-slate-900">
                কোনো পণ্য খুঁজে পাওয়া যায়নি
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                অন্য কোনো নাম লিখে অনুসন্ধান করুন বা ফিল্টার পরিবর্তন করুন।
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setSpecialFilter("all");
                }}
                className="mt-3 px-3 py-1.5 rounded-sm bg-emerald-600 text-white text-xs font-semibold"
              >
                সকল পণ্য দেখুন
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {filteredItems.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  productType="grocery"
                  count={getItemCount(item.id)}
                  onAdd={() => handleAdd(item)}
                  onDecrement={() => handleDecrement(item)}
                  onOpenDetails={() => setSelectedDetailItem(item)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Product Details Modal */}
      <ProductDetailsModal
        isOpen={!!selectedDetailItem}
        onClose={() => setSelectedDetailItem(null)}
        product={selectedDetailItem}
        productType="grocery"
        count={selectedDetailItem ? getItemCount(selectedDetailItem.id) : 0}
        onAdd={() => selectedDetailItem && handleAdd(selectedDetailItem)}
        onDecrement={() =>
          selectedDetailItem && handleDecrement(selectedDetailItem)
        }
      />

      <Footer />
      <MobileBottomNav activeTab="bazar" />
    </div>
  );
}
