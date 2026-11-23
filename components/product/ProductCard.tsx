"use client";

import * as React from "react";
import Image from "next/image";
import { Plus, Minus, ChevronRight, Moon, AlertCircle } from "lucide-react";
import { BazarItem, PharmacyItem, GroceryProduct } from "@/lib/data/products";
import { useCart } from "@/components/cart/CartContext";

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
  const { simulatedTime } = useCart();

  // Extract all fields adhering strictly to the product schema
  const p = product as any;
  const name: string = p.name || "";
  const bengaliName: string = p.bengaliName || p.name || "";
  const category: string =
    p.category ||
    (productType === "medicine"
      ? "Medicine & Healthcare"
      : "Grocery & Staples");
  const unit: string = p.unit || "pis";
  const salePrice: number =
    typeof p.salePrice === "number" ? p.salePrice : p.price;
  const regularPrice: number | undefined =
    typeof p.regularPrice === "number" ? p.regularPrice : p.originalPrice;
  const productTypeEnum: "fresh" | "frozen" =
    p.productType || (p.isFresh ? "fresh" : "frozen");
  const inStock: boolean = p.inStock !== false && p.stock !== false;
  const isOTC: boolean = p.OTC === true || p.prescriptionRequired === true;

  // Time & Stock Guardrail: Post 8 PM, fresh items (vegetables, fresh meat/fish) are closed
  const isMarketClosed =
    simulatedTime === "post8pm" && productTypeEnum === "fresh";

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
            src={p.image}
            alt={name}
            width={180}
            height={180}
            className="size-full object-contain group-hover/img:scale-105 transition-transform duration-150 select-none"
          />

          {/* Schema Badges: fresh vs frozen */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
            {productTypeEnum === "fresh" && !isMarketClosed && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-xs bg-emerald-100 text-emerald-800 border border-emerald-200/80 shadow-2xs">
                🥬 fresh (আড়ত)
              </span>
            )}
            {productTypeEnum === "frozen" && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-xs bg-sky-100 text-sky-800 border border-sky-200/80 shadow-2xs">
                ❄️ frozen (গোডাউন)
              </span>
            )}
            {isOTC && (
              <span className="text-[8px] font-bold px-1.5 py-0.2 rounded-xs bg-amber-100 text-amber-900 border border-amber-200 shadow-2xs">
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

        {/* 2. Content Body: Category, Unit, Title */}
        <div className="p-3 sm:p-3.5 pb-0">
          {/* Category Tag & Unit (Same Row) */}
          <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500 mb-1">
            <span className="text-emerald-700 font-bold truncate max-w-[65%]">
              {category}
            </span>
            <span className="bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded-xs font-mono font-bold">
              {unit}
            </span>
          </div>

          {/* Schema Product Name */}
          <h3
            onClick={onOpenDetails}
            className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1 leading-snug group-hover:text-emerald-700 transition-colors cursor-pointer"
            title={name}
          >
            {name}
          </h3>

          {/* Bengali Sub-name */}
          {bengaliName && bengaliName !== name && (
            <span
              onClick={onOpenDetails}
              className="text-[11px] text-slate-500 block truncate mt-0.5 cursor-pointer"
              title={bengaliName}
            >
              {bengaliName}
            </span>
          )}
        </div>
      </div>

      {/* 3. Footer: SalePrice, RegularPrice & Primary Add Stepper */}
      <div className="p-3 sm:p-3.5 pt-2 mt-2 border-t border-slate-100 flex items-center justify-between gap-2">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
              ৳{salePrice}
            </span>
            {regularPrice && regularPrice > salePrice && (
              <span className="text-[10px] sm:text-[11px] text-slate-400 line-through">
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
            className="h-7.5 px-2 rounded-sm bg-slate-100 text-slate-400 border border-slate-200 text-[10px] font-bold cursor-not-allowed shrink-0"
            title="রাত ৮টার পর তাজা কাঁচাবাজারের আড়ত বন্ধ থাকে"
          >
            আড়ত বন্ধ
          </button>
        ) : !inStock ? (
          <button
            type="button"
            disabled
            className="h-7.5 px-2 rounded-sm bg-slate-100 text-slate-400 border border-slate-200 text-[10px] font-bold cursor-not-allowed shrink-0"
          >
            স্টক নেই
          </button>
        ) : count === 0 ? (
          <button
            type="button"
            onClick={onAdd}
            className="h-7.5 px-2.5 rounded-sm bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all duration-150 cursor-pointer flex items-center gap-1 shadow-xs shrink-0"
            aria-label="ব্যাগে যোগ করুন"
          >
            <Plus className="size-3.5" />
            <span>যোগ</span>
          </button>
        ) : (
          <div className="flex items-center border border-emerald-600 rounded-sm bg-emerald-600 text-white shadow-xs shrink-0">
            <button
              type="button"
              onClick={onDecrement}
              className="size-7.5 flex items-center justify-center hover:bg-emerald-700 transition-colors cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="size-3" />
            </button>
            <span className="px-1 text-xs font-bold min-w-[18px] text-center select-none">
              {count}
            </span>
            <button
              type="button"
              onClick={onAdd}
              className="size-7.5 flex items-center justify-center hover:bg-emerald-700 transition-colors cursor-pointer"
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
