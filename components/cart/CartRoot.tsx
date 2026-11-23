"use client";

import * as React from "react";
import { CartProvider, useCart } from "./CartContext";
import { CartDrawer } from "./CartDrawer";
import { CheckoutModal } from "./CheckoutModal";
import { MobileCartFloatingBar } from "./MobileCartFloatingBar";
import { PrescriptionOrderModal } from "@/components/pharmacy/PrescriptionOrderModal";
import { GasCheckoutModal } from "@/components/gas/GasCheckoutModal";
import { DemoTimeSwitcher } from "@/components/ui/DemoTimeSwitcher";

function CartModalsContainer() {
  const { isPrescriptionModalOpen, closePrescriptionModal } = useCart();

  return (
    <>
      <CartDrawer />
      <CheckoutModal />
      <MobileCartFloatingBar />
      <PrescriptionOrderModal
        isOpen={isPrescriptionModalOpen}
        onClose={closePrescriptionModal}
      />
      <GasCheckoutModal />
      <DemoTimeSwitcher />
    </>
  );
}

export function CartRoot({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      {children}
      <CartModalsContainer />
    </CartProvider>
  );
}

export default CartRoot;
