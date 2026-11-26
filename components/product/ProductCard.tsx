"use client";

import * as React from "react";
import Image from "next/image";
import { Plus, Minus, Moon } from "lucide-react";
import { BazarItem, PharmacyItem, GroceryProduct } from "@/lib/data/products";
import { useCart } from "@/components/cart/CartContext";

type ProductView = {
  name?: string;
  bengaliName?: string;
  category?: string;
  unit?: string;
  salePrice?: number;
  regularPrice?: number;
  price?: number;
  originalPrice?: number;
  productType?: "fresh" | "frozen";
  isFresh?: boolean;
  inStock?: boolean;
  stock?: boolean;
  OTC?: boolean;
  prescriptionRequired?: boolean;
  image?: string;
};

export interface UnifiedProductCardProps {
  product: GroceryProduct | BazarItem | PharmacyItem;
  productType?: "grocery" | "medicine";
  count: number;
  onAdd: () => void;
  onDecrement: () => void;
  onOpenDetails: () => void;
}

export function ProductCard({
  product,
  productType,
  count,
  onAdd,
  onDecrement,
  onOpenDetails,
}: UnifiedProductCardProps) {
  const { isNightCutoff } = useCart();

  // Extract all fields adhering strictly to the product schema
  const p = product as ProductView;
  const name: string = p.name || "";
  const bengaliName: string = p.bengaliName || p.name || "";
  const category: string =
    p.category ||
    (productType === "medicine"
      ? "Medicine & Healthcare"
      : "Grocery & Staples");
  const unit: string = p.unit || "pis";
  const salePrice: number =
    typeof p.salePrice === "number" ? p.salePrice : (p.price ?? 0);
  const regularPrice: number | undefined =
    typeof p.regularPrice === "number" ? p.regularPrice : p.originalPrice;
  const productTypeEnum: "fresh" | "frozen" =
    p.productType || (p.isFresh ? "fresh" : "frozen");
  const inStock: boolean = p.inStock !== false && p.stock !== false;
  const isOTC: boolean = p.OTC === true || p.prescriptionRequired === true;
  const imageSrc: string = p.image || "/products/potato.svg";

  // Time & Stock Guardrail: Post 8 PM - 8 AM, fresh items (vegetables, fresh meat/fish) are closed
  const isMarketClosed = isNightCutoff && productTypeEnum === "fresh";

  return (
    <div
      className={`group flex flex-col justify-between bg-white border rounded-sm overflow-hidden shadow-xs transition-all duration-150 ${
        isMarketClosed || !inStock
          ? "border-slate-200/60 opacity-85"
          : "border-slate-200/90 hover:border-slate-300 hover:shadow-sm"
      }`}
    >
      <div>
        {/* 1. Full-Bleed 1:1 Aspect Ratio Image Container */}
        <div
          onClick={onOpenDetails}
          className="relative aspect-square w-full bg-slate-50/60 border-b border-slate-100 flex items-center justify-center p-2.5 sm:p-3.5 cursor-pointer select-none group/img"
          title="বিস্তারিত দেখতে ক্লিক করুন"
        >
          <Image
            src={imageSrc}
            alt={name}
            width={180}
            height={180}
            className="size-full object-contain group-hover/img:scale-105 transition-transform duration-150 select-none"
          />

          {/* Schema Badges: fresh vs frozen (clean minimal pill on mobile, descriptive on sm+) */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
            {productTypeEnum === "fresh" && !isMarketClosed && (
              <span className="inline-flex items-center gap-1 text-[9px] font-semibold px-1.5 py-0.5 rounded-xs bg-white/95 text-emerald-800 border border-emerald-200/80 shadow-2xs">
                <span className="size-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span>fresh</span>
                <span className="hidden sm:inline text-emerald-700/90">(আড়ত)</span>
              </span>
            )}
            {productTypeEnum === "frozen" && (
              <span className="inline-flex items-center gap-1 text-[9px] font-semibold px-1.5 py-0.5 rounded-xs bg-white/95 text-sky-800 border border-sky-200/80 shadow-2xs">
                <span className="size-1.5 rounded-full bg-sky-500 shrink-0" />
                <span>frozen</span>
                <span className="hidden sm:inline text-sky-700/90">(গোডাউন)</span>
              </span>
            )}
            {isOTC && (
              <span className="hidden sm:inline-block text-[8px] font-bold px-1.5 py-0.2 rounded-xs bg-amber-100 text-amber-900 border border-amber-200 shadow-2xs">
                Rx প্রেসক্রিপশন
              </span>
            )}
          </div>

          {/* Night Guardrail Overlay (Post 8 PM) */}
          {isMarketClosed && (
            <div className="absolute inset-0 bg-slate-900/65 backdrop-blur-[0.5px] flex flex-col items-center justify-center p-2 text-center z-10 animate-in fade-in duration-150">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-white bg-red-600 px-2 py-0.5 rounded-xs shadow-xs">
                <Moon className="size-3" />
                <span>আড়ত বন্ধ</span>
              </span>
              <span className="text-[10px] text-white/95 font-medium mt-1 leading-tight max-w-[130px]">
                রাত ৮টার পর তাজা বাজার বন্ধ (কাল সকালে উন্মুক্ত)
              </span>
            </div>
          )}

          {!inStock && !isMarketClosed && (
            <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center z-10">
              <span className="text-[10px] font-bold text-white bg-slate-800 px-2 py-0.5 rounded-xs">
                স্টক আউট
              </span>
            </div>
          )}
        </div>

        {/* 2. Content Body: Compact essentials on mobile, category & Bengali subtitle on sm+ */}
        <div className="p-2.5 sm:p-3.5 pb-0">
          {/* Category Tag (Desktop/Tablet only so mobile cards stay clean) */}
          <div className="hidden sm:block text-[10px] font-semibold text-emerald-700 truncate mb-1">
            {category}
          </div>

          {/* Schema Product Name (Uniform 2-line box on mobile for aligned grid rows) */}
          <h3
            onClick={onOpenDetails}
            className="text-xs sm:text-sm font-semibold sm:font-bold text-slate-900 line-clamp-2 sm:line-clamp-1 min-h-[32px] sm:min-h-0 leading-snug group-hover:text-emerald-700 transition-colors cursor-pointer"
            title={name}
          >
            {name}
          </h3>

          {/* Bengali Sub-name (Hidden on narrow mobile cards; full info shown in Details modal) */}
          {bengaliName && bengaliName !== name && (
            <span
              onClick={onOpenDetails}
              className="hidden sm:block text-[11px] text-slate-500 truncate mt-0.5 cursor-pointer"
              title={bengaliName}
            >
              {bengaliName}
            </span>
          )}
        </div>
      </div>

      {/* 3. Footer: Price/Unit & Action Button */}
      <div className="p-2.5 sm:p-3.5 pt-2 mt-2 border-t border-slate-100 flex items-center justify-between gap-1.5 sm:gap-2">
        <div className="min-w-0">
          <div className="flex items-baseline gap-1 sm:gap-1.5 flex-wrap">
            <span className="text-[13px] sm:text-[15px] font-bold sm:font-extrabold text-slate-900 leading-tight tabular-nums">
              ৳{salePrice}
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-500">
                /{unit}
              </span>
            </span>
            {regularPrice && regularPrice > salePrice && (
              <span className="text-[10px] sm:text-[11px] text-slate-400 line-through tabular-nums">
                ৳{regularPrice}
              </span>
            )}
          </div>
        </div>

        {/* Add Button / Counter Stepper / Market Closed Disabled State */}
        {isMarketClosed ? (
          <button
            type="button"
            disabled
            className="h-7 sm:h-7.5 px-2 rounded-sm bg-slate-100 text-slate-400 border border-slate-200 text-[10px] font-bold cursor-not-allowed shrink-0"
            title="রাত ৮টার পর তাজা কাঁচাবাজারের আড়ত বন্ধ থাকে"
          >
            আড়ত বন্ধ
          </button>
        ) : !inStock ? (
          <button
            type="button"
            disabled
            className="h-7 sm:h-7.5 px-2 rounded-sm bg-slate-100 text-slate-400 border border-slate-200 text-[10px] font-bold cursor-not-allowed shrink-0"
          >
            স্টক নেই
          </button>
        ) : count === 0 ? (
          <button
            type="button"
            onClick={onAdd}
            className="h-7 sm:h-7.5 px-2 sm:px-2.5 rounded-sm bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] sm:text-xs font-semibold sm:font-bold transition-all duration-150 cursor-pointer flex items-center gap-1 shadow-xs shrink-0"
            aria-label="ব্যাগে যোগ করুন"
          >
            <Plus className="size-3 sm:size-3.5" />
            <span>যোগ</span>
          </button>
        ) : (
          <div className="flex items-center border border-emerald-600 rounded-sm bg-emerald-600 text-white shadow-xs shrink-0">
            <button
              type="button"
              onClick={onDecrement}
              className="size-7 sm:size-7.5 flex items-center justify-center hover:bg-emerald-700 transition-colors cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="size-3" />
            </button>
            <span className="px-1 text-xs font-bold min-w-[18px] text-center select-none tabular-nums">
              {count}
            </span>
            <button
              type="button"
              onClick={onAdd}
              className="size-7 sm:size-7.5 flex items-center justify-center hover:bg-emerald-700 transition-colors cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="size-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
