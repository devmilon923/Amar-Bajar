"use client";

import * as React from "react";
import { BazarItem, PharmacyItem, BAZAR_ITEMS, PHARMACY_ITEMS } from "@/lib/data/products";

export interface CartItem {
  id: string;
  name: string;
  bengaliName: string;
  unit: string;
  price: number;
  originalPrice?: number;
  image: string;
  quantity: number;
  productType: "grocery" | "medicine";
  isFresh?: boolean;
  isFrozen?: boolean;
  prescriptionRequired?: boolean;
  prescriptionFile?: string | null;
}

export type DeliveryType = "standard" | "express";
export type SimulatedTimeOfDay = "day" | "post3pm" | "post8pm";

interface CartContextType {
  items: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  deliveryFee: number;
  cartTotal: number;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  addItem: (product: BazarItem | PharmacyItem, productType: "grocery" | "medicine") => void;
  decrementItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  setItemPrescription: (id: string, fileName: string | null) => void;
  hasMissingPrescriptions: boolean;
  prescriptionFile: string | null;
  setPrescriptionFile: (fileName: string | null) => void;
  hasPrescriptionRequiredItems: boolean;
  hasFreshItems: boolean;
  deliveryType: DeliveryType;
  setDeliveryType: (type: DeliveryType) => void;
  simulatedTime: SimulatedTimeOfDay;
  setSimulatedTime: (time: SimulatedTimeOfDay) => void;
  // Modal controls for Track 1 Custom Quote and Track 2 Gas Standalone
  isPrescriptionModalOpen: boolean;
  openPrescriptionModal: () => void;
  closePrescriptionModal: () => void;
  isGasModalOpen: boolean;
  openGasModal: (brandId?: string, size?: "12kg" | "35kg", type?: "refill" | "new") => void;
  closeGasModal: () => void;
  gasParams: {
    brandId: string;
    size: "12kg" | "35kg";
    type: "refill" | "new";
  };
  setGasParams: React.Dispatch<
    React.SetStateAction<{
      brandId: string;
      size: "12kg" | "35kg";
      type: "refill" | "new";
    }>
  >;
  lastPlacedOrder: {
    orderId: string;
    deliveryType: DeliveryType;
    estimatedDeliveryTime: string;
    totalAmount: number;
    itemsCount: number;
    recipientName: string;
    recipientPhone: string;
    recipientAddress: string;
    paymentMethod: "cod" | "bkash";
    prescriptionAttached: boolean;
  } | null;
  setLastPlacedOrder: (order: any) => void;
}

const CartContext = React.createContext<CartContextType | undefined>(undefined);

// Initial 3 realistic items for demo (1 Fresh vegetable, 1 Staple, 1 Prescription item)
const INITIAL_DEMO_ITEMS: CartItem[] = [
  {
    id: "b1",
    name: "Fresh Red Potato",
    bengaliName: "নতুন গোল আলু (লাল)",
    unit: "১ কেজি",
    price: 45,
    originalPrice: 55,
    image: "/products/potato.svg",
    quantity: 2,
    productType: "grocery",
    isFresh: true,
  },
  {
    id: "b3",
    name: "Pure Fortified Soyabean Oil",
    bengaliName: "রূপচাঁদা ফর্টিফাইড সয়াবিন তেল",
    unit: "৫ লিটার বোতল",
    price: 890,
    originalPrice: 940,
    image: "/products/oil.svg",
    quantity: 1,
    productType: "grocery",
    isFresh: false,
  },
  {
    id: "p5",
    name: "D-Rise 40000",
    bengaliName: "D-Rise 40000 (ভিটামিন ডি৩)",
    unit: "৪ পিস",
    price: 180,
    originalPrice: 200,
    image: "/products/drise.svg",
    quantity: 1,
    productType: "medicine",
    prescriptionRequired: true,
    prescriptionFile: null, // Allow user to upload prescription for this specific medicine
  },
];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>(INITIAL_DEMO_ITEMS);
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = React.useState(false);
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = React.useState(false);
  const [isGasModalOpen, setIsGasModalOpen] = React.useState(false);
  const [gasParams, setGasParams] = React.useState<{
    brandId: string;
    size: "12kg" | "35kg";
    type: "refill" | "new";
  }>({
    brandId: "bashundhara",
    size: "12kg",
    type: "refill",
  });
  const [prescriptionFile, setPrescriptionFile] = React.useState<string | null>("rx_prescription_demo.jpg");
  const [deliveryType, setDeliveryType] = React.useState<DeliveryType>("express");
  const [simulatedTime, setSimulatedTime] = React.useState<SimulatedTimeOfDay>("day");
  const [lastPlacedOrder, setLastPlacedOrder] = React.useState<any | null>(null);

  // Derived properties
  const cartCount = React.useMemo(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const cartSubtotal = React.useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  const hasPrescriptionRequiredItems = React.useMemo(() => {
    return items.some((item) => item.productType === "medicine");
  }, [items]);

  const hasMissingPrescriptions = React.useMemo(() => {
    return items.some(
      (item) => (item.productType === "medicine" || item.prescriptionRequired) && !item.prescriptionFile
    );
  }, [items]);

  const hasFreshItems = React.useMemo(() => {
    return items.some((item) => item.isFresh === true);
  }, [items]);

  // Automatic delivery enforcement rule: If cart contains Fresh items, force Express delivery
  React.useEffect(() => {
    if (hasFreshItems && deliveryType !== "express") {
      setDeliveryType("express");
    }
  }, [hasFreshItems, deliveryType]);

  const deliveryFee = deliveryType === "express" ? 60 : 35;
  const cartTotal = cartSubtotal + (items.length > 0 ? deliveryFee : 0);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const openCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };
  const closeCheckout = () => setIsCheckoutOpen(false);

  const openPrescriptionModal = () => setIsPrescriptionModalOpen(true);
  const closePrescriptionModal = () => setIsPrescriptionModalOpen(false);

  const openGasModal = (
    brandId?: string,
    size?: "12kg" | "35kg",
    type?: "refill" | "new"
  ) => {
    if (brandId || size || type) {
      setGasParams((prev) => ({
        brandId: brandId || prev.brandId,
        size: size || prev.size,
        type: type || prev.type,
      }));
    }
    setIsGasModalOpen(true);
  };
  const closeGasModal = () => setIsGasModalOpen(false);

  const addItem = (product: BazarItem | PharmacyItem, productType: "grocery" | "medicine") => {
    const isMed = productType === "medicine";
    const med = isMed ? (product as PharmacyItem) : null;
    const groc = !isMed ? (product as BazarItem) : null;

    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        bengaliName: isMed ? med?.name || product.name : groc?.bengaliName || product.name,
        unit: product.unit,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        quantity: 1,
        productType,
        isFresh: groc?.isFresh,
        isFrozen: groc?.isFrozen,
        prescriptionRequired: isMed ? med?.prescriptionRequired : false,
      };
      return [...prev, newItem];
    });
  };

  const decrementItem = (id: string) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        return prev.filter((i) => i.id !== id);
      }
      return prev.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  const setItemPrescription = (id: string, fileName: string | null) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, prescriptionFile: fileName } : item
      )
    );
  };

  return (
    <CartContext.Provider
      value={{
        items,
        cartCount,
        cartSubtotal,
        deliveryFee,
        cartTotal,
        isCartOpen,
        isCheckoutOpen,
        openCart,
        closeCart,
        openCheckout,
        closeCheckout,
        addItem,
        decrementItem,
        removeItem,
        clearCart,
        setItemPrescription,
        hasMissingPrescriptions,
        prescriptionFile,
        setPrescriptionFile,
        hasPrescriptionRequiredItems,
        hasFreshItems,
        deliveryType,
        setDeliveryType,
        simulatedTime,
        setSimulatedTime,
        isPrescriptionModalOpen,
        openPrescriptionModal,
        closePrescriptionModal,
        isGasModalOpen,
        openGasModal,
        closeGasModal,
        gasParams,
        setGasParams,
        lastPlacedOrder,
        setLastPlacedOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
