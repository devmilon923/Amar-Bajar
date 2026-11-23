"use client";

import * as React from "react";
import Image from "next/image";
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  ShieldCheck,
  Building2,
  Pill,
  Sparkles,
  Info,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BazarItem, PharmacyItem, GroceryProduct } from "@/lib/data/products";
import { useCart } from "@/components/cart/CartContext";

export interface ProductDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: GroceryProduct | BazarItem | PharmacyItem | null;
  productType?: "grocery" | "medicine";
  count?: number;
  onAdd?: () => void;
  onDecrement?: () => void;
}

export function ProductDetailsModal({
  isOpen,
  onClose,
  product,
  productType,
  count = 0,
  onAdd,
  onDecrement,
}: ProductDetailsModalProps) {
  // Close on Escape key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const { simulatedTime } = useCart();

  if (!isOpen || !product) return null;

  // Extract all fields strictly from the schema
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
  const image: string = p.image || "/products/potato.svg";
  const description: string =
    p.description ||
    p.useCases ||
    "দৈনন্দিন পরিবারের পুষ্টি ও বিশুদ্ধতার নিশ্চয়তাসহ বাছাইকৃত আসল পণ্য।";

  // Time & Stock Guardrail: Post 8 PM, fresh items (vegetables, fresh meat/fish) are closed
  const isMarketClosed =
    simulatedTime === "post8pm" && productTypeEnum === "fresh";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-150 animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-sm shadow-2xl border border-slate-200 z-50 animate-in fade-in zoom-in-95 duration-150 scrollbar-thin">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-4 sm:px-6 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">
              {productTypeEnum === "fresh" ? "🥬" : "📦"}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              পণ্য স্পেসিফিকেশন ও বিবরণ (Product Schema)
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-8 flex items-center justify-center rounded-sm text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close details"
          >
            <X className="size-4.5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-5">
          {/* Top Row: 1:1 Image Showcase + Essential Headline */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-start">
            {/* 1:1 Aspect Ratio Large Visual */}
            <div className="relative size-40 sm:size-48 shrink-0 bg-slate-50/90 rounded-sm border border-slate-200/90 p-4 flex items-center justify-center overflow-hidden">
              <Image
                src={image}
                alt={name}
                width={200}
                height={200}
                className="size-full object-contain select-none"
              />
            </div>

            {/* Product Essential Identity (Name, Unit, Price) */}
            <div className="flex-1 text-center sm:text-left min-w-0">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-xs border border-emerald-200/80">
                  {category}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-xs ${
                    productTypeEnum === "fresh"
                      ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                      : "bg-sky-100 text-sky-900 border border-sky-300"
                  }`}
                >
                  {productTypeEnum === "fresh"
                    ? "fresh (আড়ত)"
                    : "frozen (গোডাউন)"}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {name}
              </h2>

              {bengaliName && bengaliName !== name && (
                <span className="text-xs text-slate-500 font-medium block mt-0.5">
                  {bengaliName}
                </span>
              )}

              {/* Price & Discount */}
              <div className="flex items-baseline justify-center sm:justify-start gap-2.5 mt-2">
                <span className="text-2xl font-black text-slate-900">
                  ৳{salePrice}
                </span>
                {regularPrice && regularPrice > salePrice && (
                  <span className="text-sm font-semibold text-slate-400 line-through">
                    ৳{regularPrice}
                  </span>
                )}
                {regularPrice && regularPrice > salePrice && (
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-xs border border-emerald-200">
                    ৳{regularPrice - salePrice} সাশ্রয়
                  </span>
                )}
              </div>

              {/* Delivery Chip */}
              <div className="mt-2.5 flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-600 font-medium">
                <Clock className="size-3.5 text-emerald-600 shrink-0" />
                <span>
                  {productTypeEnum === "fresh"
                    ? "আড়ত থেকে সরাসরি Express ৩০-৪৫ মিনিটে ডেলিভারি"
                    : "নিজস্ব গোডাউন থেকে Standard বা Express ডেলিভারি"}
                </span>
              </div>
            </div>
          </div>

          {/* EXACT PRODUCT SCHEMA SPECIFICATION TABLE */}
          <div className="pt-2 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
              <Layers className="size-3.5 text-emerald-600" />
              <span>প্রোডাক্ট স্কিমা মেটাডেটা (Database Attributes)</span>
            </h3>

            <div className="rounded-sm border border-slate-200 overflow-hidden bg-white text-xs">
              <table className="w-full text-left border-collapse">
                <tbody>
                  <tr className="border-b border-slate-100">
                    <td className="p-2.5 font-bold text-slate-500 bg-slate-50/80 w-1/3">
                      name
                    </td>
                    <td className="p-2.5 font-bold text-slate-900">{name}</td>
                  </tr>

                  <tr className="border-b border-slate-100">
                    <td className="p-2.5 font-bold text-slate-500 bg-slate-50/80">
                      category
                    </td>
                    <td className="p-2.5 font-semibold text-emerald-800">
                      <span className="px-2 py-0.5 rounded-xs bg-emerald-50 border border-emerald-200 font-bold">
                        {category}
                      </span>
                    </td>
                  </tr>

                  <tr className="border-b border-slate-100">
                    <td className="p-2.5 font-bold text-slate-500 bg-slate-50/80">
                      unit
                    </td>
                    <td className="p-2.5 font-mono font-bold text-slate-900">
                      {unit}
                    </td>
                  </tr>

                  <tr className="border-b border-slate-100">
                    <td className="p-2.5 font-bold text-slate-500 bg-slate-50/80">
                      salePrice / regularPrice
                    </td>
                    <td className="p-2.5 font-bold text-slate-900">
                      ৳{salePrice}{" "}
                      {regularPrice && (
                        <span className="text-slate-400 line-through text-[11px] ml-1.5 font-normal">
                          ৳{regularPrice}
                        </span>
                      )}
                    </td>
                  </tr>

                  <tr className="border-b border-slate-100">
                    <td className="p-2.5 font-bold text-slate-500 bg-slate-50/80">
                      productType
                    </td>
                    <td className="p-2.5">
                      <span
                        className={`px-2 py-0.5 rounded-xs text-[11px] font-bold ${
                          productTypeEnum === "fresh"
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-sky-100 text-sky-900"
                        }`}
                      >
                        {productTypeEnum === "fresh"
                          ? "fresh (আড়ত থেকে সরাসরি)"
                          : "frozen (নিজস্ব গোডাউন স্টক)"}
                      </span>
                    </td>
                  </tr>

                  <tr className="border-b border-slate-100">
                    <td className="p-2.5 font-bold text-slate-500 bg-slate-50/80">
                      inStock
                    </td>
                    <td className="p-2.5 font-bold">
                      {inStock ? (
                        <span className="text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="size-3.5" />
                          <span>true (স্টকে আছে)</span>
                        </span>
                      ) : (
                        <span className="text-red-600">false (স্টক শেষ)</span>
                      )}
                    </td>
                  </tr>

                  <tr className="border-b border-slate-100">
                    <td className="p-2.5 font-bold text-slate-500 bg-slate-50/80">
                      OTC? (Prescription)
                    </td>
                    <td className="p-2.5 font-bold">
                      {isOTC ? (
                        <span className="text-amber-800 flex items-center gap-1">
                          <AlertTriangle className="size-3.5 text-amber-600" />
                          <span>true (প্রেসক্রিপশন আপলোড আবশ্যক)</span>
                        </span>
                      ) : (
                        <span className="text-slate-600 font-normal">
                          false (প্রেসক্রিপশন ছাড়া সরাসরি ক্রয়যোগ্য)
                        </span>
                      )}
                    </td>
                  </tr>

                  <tr>
                    <td className="p-2.5 font-bold text-slate-500 bg-slate-50/80 align-top">
                      description
                    </td>
                    <td className="p-2.5 text-slate-700 leading-relaxed text-[11px]">
                      {description}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Modal Sticky Footer Action Bar */}
        <div className="sticky bottom-0 bg-white/95 backdrop-blur-xs px-4 sm:px-6 py-3.5 border-t border-slate-200 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">
              মোট প্রদেয়
            </span>
            <span className="text-lg font-black text-slate-900">
              ৳{salePrice * (count > 0 ? count : 1)}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {isMarketClosed ? (
              <span className="px-4 py-2 rounded-sm bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                আড়ত বন্ধ (কাল সকালে উন্মুক্ত)
              </span>
            ) : !inStock ? (
              <span className="px-4 py-2 rounded-sm bg-slate-100 border border-slate-200 text-slate-500 text-xs font-bold">
                স্টক শেষ
              </span>
            ) : count > 0 ? (
              <div className="flex items-center border border-emerald-600 rounded-sm bg-emerald-600 text-white shadow-xs">
                <button
                  type="button"
                  onClick={onDecrement}
                  className="size-9 flex items-center justify-center hover:bg-emerald-700 transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="size-4" />
                </button>
                <span className="px-3 text-xs font-bold min-w-[28px] text-center select-none">
                  {count}
                </span>
                <button
                  type="button"
                  onClick={onAdd}
                  className="size-9 flex items-center justify-center hover:bg-emerald-700 transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            ) : (
              <Button
                onClick={onAdd}
                className="h-9 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-sm shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <ShoppingBag className="size-4" />
                <span>ব্যাগে যোগ করুন</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsModal;
