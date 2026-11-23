"use client";

import * as React from "react";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "./CartContext";

export function MobileCartFloatingBar() {
  const { cartCount, cartTotal, isCartOpen, isCheckoutOpen, openCart } = useCart();

  if (cartCount === 0 || isCartOpen || isCheckoutOpen) return null;

  return (
    <aside
      aria-label="শপিং ব্যাগ ফ্লোটিং বার"
      className="fixed bottom-20 left-3 right-3 z-30 md:hidden animate-in slide-in-from-bottom-3 duration-150"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={openCart}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openCart();
          }
        }}
        className="w-full h-12 bg-slate-900/95 hover:bg-slate-900 text-white rounded-sm px-4 flex items-center justify-between shadow-xl border border-slate-700/60 backdrop-blur-md cursor-pointer select-none transition-all active:scale-[0.99]"
      >
        <div className="flex items-center gap-2.5">
          <div className="size-7 rounded-sm bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-2xs">
            <ShoppingBag className="size-4" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-white">
              {cartCount}টি পণ্য
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-sm font-extrabold text-emerald-400">
              ৳{cartTotal}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
          <span>ব্যাগ দেখুন</span>
          <ArrowRight className="size-3.5" />
        </div>
      </div>
    </aside>
  );
}

export default MobileCartFloatingBar;

