"use client";

import * as React from "react";
import Link from "next/link";
import { Search, ChevronRight, ArrowLeft, UploadCloud, FileText } from "lucide-react";
import { Navbar } from "@/components/navbar/Navbar";
import { MobileBottomNav } from "@/components/navbar/MobileBottomNav";
import { Footer } from "@/components/landing/Footer";
import { ALL_GROCERY_PRODUCTS, GroceryProduct } from "@/lib/data/products";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductDetailsModal } from "@/components/product/ProductDetailsModal";
import { useCart } from "@/components/cart/CartContext";

export default function PharmacyCatalogPage() {
  const { addItem, decrementItem, items, openPrescriptionModal } = useCart();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filterType, setFilterType] = React.useState<"all" | "otc" | "prescription">("all");
  const [selectedDetailItem, setSelectedDetailItem] = React.useState<GroceryProduct | null>(null);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const medicineProducts = React.useMemo(
    () =>
      ALL_GROCERY_PRODUCTS.filter(
        (p) => p.category === "Medicine & Healthcare",
      ),
    [],
  );

  const getItemCount = (id: string) => {
    return items.find((i) => i.id === id)?.quantity || 0;
  };

  const filteredItems = medicineProducts.filter((item) => {
    const isRx = item.OTC === true || item.prescriptionRequired === true;
    const matchesFilter =
      filterType === "all"
        ? true
        : filterType === "otc"
        ? !isRx
        : isRx;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === ""
        ? true
        : item.name.toLowerCase().includes(query) ||
          (item.generic ?? "").toLowerCase().includes(query) ||
          (item.manufacturer ?? "").toLowerCase().includes(query);

    return matchesFilter && matchesSearch;
  });

  const handleAdd = (item: GroceryProduct) => {
    addItem(item, "medicine");
    setToastMessage(`"${item.name}" কার্টে যোগ করা হয়েছে।`);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleDecrement = (item: GroceryProduct) => {
    decrementItem(item.id);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-white text-slate-900 selection:bg-sky-100 selection:text-sky-900">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 flex items-center gap-2 rounded-sm bg-slate-900 text-white px-4 py-2.5 text-xs font-medium shadow-xl animate-in fade-in slide-in-from-top-2 duration-150 max-w-sm">
          <span className="size-2 rounded-full bg-sky-500 animate-pulse shrink-0" />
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
              <Link href="/" className="hover:text-sky-700 transition-colors flex items-center gap-1">
                <ArrowLeft className="size-3" />
                <span>হোমপেজ</span>
              </Link>
              <ChevronRight className="size-3 text-slate-400" />
              <span className="text-slate-900 font-semibold">জরুরি ওষুধ ও ডিজিটাল ফার্মেসি</span>
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                  জরুরি ওষুধ ও ডিজিটাল ফার্মেসি ক্যাটালগ
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl leading-relaxed">
                  ১০০% আসল প্রেসক্রিপশন মেডিসিন ও হেলথকেয়ার পণ্য — রেজিস্টার্ড ফার্মাসিস্টের ভেরিফিকেশনে ৩০ মিনিটে নিরাপদ ডেলিভারি।
                </p>
              </div>

              <div className="text-xs text-slate-600 bg-white border border-slate-200 px-3 py-2 rounded-sm shrink-0 shadow-2xs self-start sm:self-auto">
                <span className="text-slate-400">ফার্মাসিস্ট ভেরিফাইড: </span>
                <strong className="text-sky-700">ডিজিটাল প্রেসক্রিপশন সেবা</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Prescription Upload Strip */}
        <div className="border-b border-slate-200/80 bg-white py-3.5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="py-3 px-4 rounded-sm border border-sky-200 bg-sky-50/70 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="size-8 rounded-sm bg-sky-600 text-white flex items-center justify-center shrink-0">
                  <UploadCloud className="size-4" />
                </div>
                <div className="text-left">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                    ডাক্তারের প্রেসক্রিপশন আছে? ছবি তুলে সরাসরি আপলোড করুন
                  </h3>
                  <p className="text-[11px] text-slate-600">
                    আমাদের রেজিস্টার্ড ফার্মাসিস্ট যাচাই করে দ্রুত ওষুধ পাঠিয়ে দেবে • প্রেসক্রিপশনে ফ্ল্যাট ১০% ছাড়
                  </p>
                </div>
              </div>

              <div className="shrink-0 w-full sm:w-auto">
                <Button
                  size="sm"
                  type="button"
                  onClick={() => openPrescriptionModal()}
                  className="w-full sm:w-auto bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs h-8.5 px-4 cursor-pointer shadow-2xs transition-colors duration-150 inline-flex items-center gap-1.5"
                >
                  <FileText className="size-3.5" />
                  <span>Order via Prescription (প্রেসক্রিপশন দিয়ে অর্ডার)</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Basic Search & Filter Bar */}
        <div className="border-b border-slate-100 bg-white py-4 sticky top-16 z-30 shadow-2xs">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Schema Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
                <button
                  type="button"
                  onClick={() => setFilterType("all")}
                  className={`px-3 py-1.5 rounded-sm text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    filterType === "all"
                      ? "bg-sky-600 text-white shadow-xs"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  Medicine & Healthcare (সকল ওষুধ - {medicineProducts.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterType("otc")}
                  className={`px-3 py-1.5 rounded-sm text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    filterType === "otc"
                      ? "bg-sky-600 text-white shadow-xs"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  OTC: false (প্রেসক্রিপশন ছাড়া)
                </button>
                <button
                  type="button"
                  onClick={() => setFilterType("prescription")}
                  className={`px-3 py-1.5 rounded-sm text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    filterType === "prescription"
                      ? "bg-sky-600 text-white shadow-xs"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  OTC: true (Rx প্রেসক্রিপশন আবশ্যক)
                </button>
              </div>

              {/* In-Page Search */}
              <div className="relative w-full sm:w-72 shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ওষুধ বা জেনেরিক নাম লিখুন..."
                  className="w-full h-9 pl-9 pr-3 rounded-sm border border-slate-200 bg-slate-50/70 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600 transition-colors"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid: 5 columns on desktop, strictly 1:1 image aspect ratio */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-sm border border-slate-200/80">
              <span className="text-3xl block mb-2">🔍</span>
              <h3 className="text-sm font-bold text-slate-900">কোনো ওষুধ খুঁজে পাওয়া যায়নি</h3>
              <p className="text-xs text-slate-500 mt-1">অন্য কোনো ব্র্যান্ড বা জেনেরিক নাম দিয়ে খুঁজুন অথবা প্রেসক্রিপশন আপলোড করুন।</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setFilterType("all");
                }}
                className="mt-3 px-3 py-1.5 rounded-sm bg-sky-600 text-white text-xs font-semibold"
              >
                সকল ওষুধ দেখুন
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {filteredItems.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  productType="medicine"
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
        productType="medicine"
        count={selectedDetailItem ? getItemCount(selectedDetailItem.id) : 0}
        onAdd={() => selectedDetailItem && handleAdd(selectedDetailItem)}
        onDecrement={() => selectedDetailItem && handleDecrement(selectedDetailItem)}
      />

      <Footer />
      <MobileBottomNav activeTab="pharmacy" />
    </div>
  );
}

