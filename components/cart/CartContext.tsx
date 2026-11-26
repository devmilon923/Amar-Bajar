"use client";

import * as React from "react";
import {
  BazarItem,
  PharmacyItem,
  GroceryProduct,
  GAS_BRANDS,
} from "@/lib/data/products";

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
  productKind?: "fresh" | "frozen";
  category?: string;
  isFresh?: boolean;
  isFrozen?: boolean;
  prescriptionRequired?: boolean;
  prescriptionFile?: string | null;
}

export interface GasCartItem {
  brandId: string;
  brandName: string;
  fullName: string;
  size: "12kg" | "35kg";
  type: "refill" | "new";
  price: number;
  image: string;
}

export type DeliveryType = "standard" | "express";

interface CartContextType {
  items: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  deliveryFee: number;
  cartTotal: number;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  checkoutScope: "fresh" | "frozen" | null;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: (scope?: "fresh" | "frozen") => void;
  closeCheckout: () => void;
  addItem: (
    product: CartItem | BazarItem | PharmacyItem | GroceryProduct,
    productType?: "grocery" | "medicine",
  ) => void;
  addGenericProduct: (
    product: CartItem | GroceryProduct | BazarItem | PharmacyItem,
  ) => void;
  decrementItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  clearFreshItems: () => void;
  clearFrozenItems: () => void;
  setItemPrescription: (id: string, fileName: string | null) => void;
  hasMissingPrescriptions: boolean;
  prescriptionFile: string | null;
  setPrescriptionFile: (fileName: string | null) => void;
  hasPrescriptionRequiredItems: boolean;
  hasFreshItems: boolean;
  hasFrozenItems: boolean;
  freshItems: CartItem[];
  frozenItems: CartItem[];
  freshSubtotal: number;
  frozenSubtotal: number;
  gasItem: GasCartItem | null;
  addGasItem: (
    brandId: string,
    size: "12kg" | "35kg",
    type: "refill" | "new",
  ) => void;
  removeGasItem: () => void;
  hasGasItem: boolean;
  deliveryType: DeliveryType;
  setDeliveryType: (type: DeliveryType) => void;
  isPost3PM: boolean;
  isNightCutoff: boolean;
  // Modal controls for Track 1 Custom Quote and Track 2 Gas Standalone
  isPrescriptionModalOpen: boolean;
  openPrescriptionModal: () => void;
  closePrescriptionModal: () => void;
  isGasModalOpen: boolean;
  openGasModal: (
    brandId?: string,
    size?: "12kg" | "35kg",
    type?: "refill" | "new",
  ) => void;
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

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = React.useState(false);
  const [checkoutScope, setCheckoutScope] = React.useState<
    "fresh" | "frozen" | null
  >(null);
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] =
    React.useState(false);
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
  const [prescriptionFile, setPrescriptionFile] = React.useState<string | null>(
    null,
  );
  const [deliveryType, setDeliveryType] =
    React.useState<DeliveryType>("express");
  const [isPost3PM, setIsPost3PM] = React.useState(false);
  const [isNightCutoff, setIsNightCutoff] = React.useState(false);
  const [lastPlacedOrder, setLastPlacedOrder] = React.useState<any | null>(
    null,
  );

  // Sync delivery & wet-market guardrails to current local wall-clock time
  React.useEffect(() => {
    const syncRealTime = () => {
      const hour = new Date().getHours();
      setIsPost3PM(hour >= 15);
      setIsNightCutoff(hour >= 20 || hour < 8);
    };
    syncRealTime();
    const timer = window.setInterval(syncRealTime, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  // Standalone Gas item in Cart/Bag (initially empty)
  const [gasItem, setGasItem] = React.useState<GasCartItem | null>(null);

  const addGasItem = (
    brandId: string,
    size: "12kg" | "35kg",
    type: "refill" | "new",
  ) => {
    const brand = GAS_BRANDS.find((b) => b.id === brandId) || GAS_BRANDS[0];
    const sizePricing = brand.sizes[size];
    const price =
      type === "refill" ? sizePricing.refillPrice : sizePricing.newPrice;
    setGasItem({
      brandId: brand.id,
      brandName: brand.name,
      fullName: brand.fullName,
      size,
      type,
      price,
      image: brand.image,
    });
  };

  const removeGasItem = () => {
    setGasItem(null);
  };

  // Grouped Grocery Products: Fresh vs Frozen/Warehouse
  const freshItems = React.useMemo(() => {
    return items.filter(
      (item) => item.isFresh === true || item.productKind === "fresh",
    );
  }, [items]);

  const frozenItems = React.useMemo(() => {
    return items.filter(
      (item) => !item.isFresh && item.productKind !== "fresh",
    );
  }, [items]);

  const freshSubtotal = React.useMemo(() => {
    return freshItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  }, [freshItems]);

  const frozenSubtotal = React.useMemo(() => {
    return frozenItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  }, [frozenItems]);

  const hasFreshItems = freshItems.length > 0;
  const hasFrozenItems = frozenItems.length > 0;
  const hasGasItem = gasItem !== null;

  // Derived properties
  const cartCount = React.useMemo(() => {
    return (
      items.reduce((sum, item) => sum + item.quantity, 0) + (gasItem ? 1 : 0)
    );
  }, [items, gasItem]);

  const cartSubtotal = React.useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  const hasPrescriptionRequiredItems = React.useMemo(() => {
    return items.some(
      (item) => item.productType === "medicine" || item.prescriptionRequired,
    );
  }, [items]);

  const hasMissingPrescriptions = React.useMemo(() => {
    return items.some(
      (item) =>
        (item.productType === "medicine" || item.prescriptionRequired) &&
        !item.prescriptionFile,
    );
  }, [items]);

  const deliveryFee =
    hasFreshItems || deliveryType === "express" ? 60 : 35;
  const cartTotal = cartSubtotal + (items.length > 0 ? deliveryFee : 0);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const openCheckout = (scope?: "fresh" | "frozen") => {
    setIsCartOpen(false);
    setCheckoutScope(scope === "fresh" || scope === "frozen" ? scope : null);
    setIsCheckoutOpen(true);
  };
  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setCheckoutScope(null);
  };

  const openPrescriptionModal = () => setIsPrescriptionModalOpen(true);
  const closePrescriptionModal = () => setIsPrescriptionModalOpen(false);

  const openGasModal = (
    brandId?: string,
    size?: "12kg" | "35kg",
    type?: "refill" | "new",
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

  const addItem = (
    product: CartItem | BazarItem | PharmacyItem | GroceryProduct,
    productType?: "grocery" | "medicine",
  ) => {
    const isMed =
      productType === "medicine" ||
      (product as any).category === "Medicine & Healthcare" ||
      !!(product as any).prescriptionRequired;
    const isFresh =
      (product as any).productType === "fresh" ||
      (product as any).isFresh === true;
    const isFrozen =
      (product as any).productType === "frozen" ||
      (product as any).isFrozen === true;
    const isRxReq =
      (product as any).OTC === true ||
      (product as any).prescriptionRequired === true;

    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        bengaliName:
          (product as any).bengaliName || (product as any).name || product.name,
        unit: product.unit,
        price: (product as any).salePrice || product.price,
        originalPrice: (product as any).regularPrice || product.originalPrice,
        image: product.image,
        quantity: 1,
        productType: isMed ? "medicine" : "grocery",
        productKind: isFresh ? "fresh" : "frozen",
        category: (product as any).category,
        isFresh,
        isFrozen,
        prescriptionRequired: isRxReq,
      };
      return [...prev, newItem];
    });
  };

  const addGenericProduct = (
    product: CartItem | GroceryProduct | BazarItem | PharmacyItem,
  ) => {
    addItem(product);
  };

  const decrementItem = (id: string) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        return prev.filter((i) => i.id !== id);
      }
      return prev.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity - 1 } : i,
      );
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  const clearFreshItems = () => {
    setItems((prev) =>
      prev.filter((i) => !i.isFresh && i.productKind !== "fresh"),
    );
  };

  const clearFrozenItems = () => {
    setItems((prev) =>
      prev.filter((i) => i.isFresh === true || i.productKind === "fresh"),
    );
  };

  const setItemPrescription = (id: string, fileName: string | null) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, prescriptionFile: fileName } : item,
      ),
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
        checkoutScope,
        openCart,
        closeCart,
        openCheckout,
        closeCheckout,
        addItem,
        addGenericProduct,
        decrementItem,
        removeItem,
        clearCart,
        clearFreshItems,
        clearFrozenItems,
        setItemPrescription,
        hasMissingPrescriptions,
        prescriptionFile,
        setPrescriptionFile,
        hasPrescriptionRequiredItems,
        hasFreshItems,
        hasFrozenItems,
        freshItems,
        frozenItems,
        freshSubtotal,
        frozenSubtotal,
        gasItem,
        addGasItem,
        removeGasItem,
        hasGasItem,
        deliveryType,
        setDeliveryType,
        isPost3PM,
        isNightCutoff,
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
