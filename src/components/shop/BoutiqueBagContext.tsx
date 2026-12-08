"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

export interface BagItem {
  id: string;
  name: string;
  category: string;
  priceInr: number;
  size: string;
  availableSizes?: string[];
  quantity?: number;
  image: string;
}

interface BoutiqueBagContextValue {
  items: BagItem[];
  totalCount: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: BagItem) => void;
  addMany: (newItems: BagItem[]) => void;
  updateItemSize: (id: string, oldSize: string, newSize: string) => void;
  updateItemQuantity: (id: string, size: string, delta: number) => void;
  removeItem: (id: string, size: string) => void;
  clearBag: () => void;
  hasItem: (id: string) => boolean;
  bagPulseKey: number;
  toastMessage: string | null;
  triggerBagPulse: (label?: string) => void;
}

const BoutiqueBagContext = createContext<BoutiqueBagContextValue | null>(null);

export function BoutiqueBagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerBagPulse = (label?: string) => {
    setBagPulseKey((k) => k + 1);
    if (label) {
      setToastMessage(label);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => {
        setToastMessage(null);
      }, 2400);
    }
  };

  const addItem = (item: BagItem) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.id === item.id && i.size === item.size
      );
      if (idx >= 0) {
        return prev.map((entry, i) =>
          i === idx
            ? { ...entry, quantity: (entry.quantity ?? 1) + (item.quantity ?? 1) }
            : entry
        );
      }
      return [...prev, { ...item, quantity: item.quantity ?? 1 }];
    });
  };

  const addMany = (newItems: BagItem[]) => {
    setItems((prev) => {
      const next = [...prev];
      for (const item of newItems) {
        const idx = next.findIndex(
          (i) => i.id === item.id && i.size === item.size
        );
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            quantity: (next[idx].quantity ?? 1) + (item.quantity ?? 1),
          };
        } else {
          next.push({ ...item, quantity: item.quantity ?? 1 });
        }
      }
      return next;
    });
  };

  const updateItemSize = (id: string, oldSize: string, newSize: string) => {
    if (oldSize === newSize) return;
    setItems((prev) => {
      const source = prev.find((i) => i.id === id && i.size === oldSize);
      if (!source) return prev;
      const target = prev.find((i) => i.id === id && i.size === newSize);
      if (target) {
        return prev
          .filter((i) => !(i.id === id && i.size === oldSize))
          .map((i) =>
            i.id === id && i.size === newSize
              ? { ...i, quantity: (i.quantity ?? 1) + (source.quantity ?? 1) }
              : i
          );
      }
      return prev.map((i) =>
        i.id === id && i.size === oldSize ? { ...i, size: newSize } : i
      );
    });
  };

  const updateItemQuantity = (id: string, size: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.id === id && i.size === size
            ? { ...i, quantity: (i.quantity ?? 1) + delta }
            : i
        )
        .filter((i) => (i.quantity ?? 1) > 0)
    );
  };

  const removeItem = (id: string, size: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.id === id && i.size === size))
    );
  };

  const clearBag = () => setItems([]);

  const hasItem = (id: string) => items.some((i) => i.id === id);

  const totalCount = items.reduce((sum, i) => sum + (i.quantity ?? 1), 0);

  return (
    <BoutiqueBagContext.Provider
      value={{
        items,
        totalCount,
        isOpen,
        setIsOpen,
        addItem,
        addMany,
        updateItemSize,
        updateItemQuantity,
        removeItem,
        clearBag,
        hasItem,
        bagPulseKey,
        toastMessage,
        triggerBagPulse,
      }}
    >
      {children}
    </BoutiqueBagContext.Provider>
  );
}

export function useBoutiqueBag() {
  const ctx = useContext(BoutiqueBagContext);
  if (!ctx) {
    throw new Error("useBoutiqueBag must be used within BoutiqueBagProvider");
  }
  return ctx;
}
