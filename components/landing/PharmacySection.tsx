"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_GROCERY_PRODUCTS, GroceryProduct } from "@/lib/data/products";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductDetailsModal } from "@/components/product/ProductDetailsModal";
import { PrescriptionBanner } from "@/components/pharmacy/PrescriptionBanner";
import { useCart } from "@/components/cart/CartContext";

interface PharmacySectionProps {
  onAddToCart?: (item: { id: string; title: string; price: number }) => void;
  onPrescriptionUploaded?: (fileName: string) => void;
}

export function PharmacySection({
  onAddToCart,
}: PharmacySectionProps) {
  const { addItem, decrementItem, items, openPrescriptionModal } = useCart();
  const [selectedDetailItem, setSelectedDetailItem] =
    React.useState<GroceryProduct | null>(null);

  // Landing page displays up to 10 Medicine & Healthcare schema products
  const displayItems = React.useMemo(
    () =>
      ALL_GROCERY_PRODUCTS.filter(
        (p) => p.category === "Medicine & Healthcare",
      ).slice(0, 10),
    [],
  );

  const getItemCount = (id: string) => {
    return items.find((i) => i.id === id)?.quantity || 0;
  };

  const handleAdd = (item: GroceryProduct) => {
    addItem(item, "medicine");
    onAddToCart?.({
      id: item.id,
      title: `${item.name} (${item.unit})`,
      price: item.salePrice,
    });
  };

  const handleDecrement = (item: GroceryProduct) => {
    decrementItem(item.id);
  };

  return (
    <section
      id="pharmacy"
      className="py-8 sm:py-12 bg-slate-50/70 border-b border-slate-200/90"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header: Title + Best Seller Badge -> Description */}
        <div className="mb-5 flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <span className="text-xl">💊</span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                জরুরি ওষুধ ও ফার্মেসি
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
              ১০০% আসল প্রেসক্রিপশন মেডিসিন ও হেলথকেয়ার পণ্য — রেজিস্টার্ড ফার্মাসিস্টের তত্ত্বাবধানে ৩০ মিনিটে নিরাপদ ডেলিভারি।
            </p>
          </div>

          {/* Quick link to pharmacy catalog page */}
          <Link
            href="/pharmacy"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 shrink-0 group py-1"
          >
            <span>সব ওষুধ ও প্রেসক্রিপশন দেখুন</span>
            <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Prescription Upload Strip */}
        <PrescriptionBanner
          onOpen={() => openPrescriptionModal()}
          className="mb-6"
        />

        {/* Product Grid: 5 columns on desktop, strictly 1:1 image aspect ratio */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {displayItems.map((item) => (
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

        {/* Show More Medicines Button (Navigates to dedicated /pharmacy page) */}
        <div className="mt-8 text-center">
          <Link href="/pharmacy">
            <Button
              variant="outline"
              size="lg"
              className="px-6 py-2.5 h-10 border-slate-300 hover:border-sky-600 hover:bg-sky-50/40 text-slate-800 hover:text-sky-700 font-bold text-xs sm:text-sm rounded-sm transition-colors duration-150 cursor-pointer inline-flex items-center gap-2"
            >
              <span>ফার্মেসির সকল ওষুধ দেখুন</span>
              <ArrowRight className="size-4 text-sky-600" />
            </Button>
          </Link>
        </div>

        {/* Product Details Modal */}
        <ProductDetailsModal
          isOpen={!!selectedDetailItem}
          onClose={() => setSelectedDetailItem(null)}
          product={selectedDetailItem}
          productType="medicine"
          count={
            selectedDetailItem ? getItemCount(selectedDetailItem.id) : 0
          }
          onAdd={() => selectedDetailItem && handleAdd(selectedDetailItem)}
          onDecrement={() =>
            selectedDetailItem && handleDecrement(selectedDetailItem)
          }
        />
      </div>
    </section>
  );
}

export default PharmacySection;
