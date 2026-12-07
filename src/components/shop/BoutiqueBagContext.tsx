"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export interface BagItem {
  id: string;
  name: string;
  category: string;
  priceInr: number;
  size: string;
  image: string;
}

interface BoutiqueBagContextValue {
  items: BagItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: BagItem) => void;
  addMany: (newItems: BagItem[]) => void;
  removeItem: (id: string, size: string) => void;
  clearBag: () => void;
  hasItem: (id: string) => boolean;
}

const BoutiqueBagContext = createContext<BoutiqueBagContextValue | null>(null);

export function BoutiqueBagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = (item: BagItem) => {
    setItems((prev) => {
      const exists = prev.some(
        (i) => i.id === item.id && i.size === item.size
      );
      if (exists) return prev;
      return [...prev, item];
    });
  };

  const addMany = (newItems: BagItem[]) => {
    setItems((prev) => {
      const next = [...prev];
      for (const item of newItems) {
        if (!next.some((i) => i.id === item.id && i.size === item.size)) {
          next.push(item);
        }
      }
      return next;
    });
    setIsOpen(true);
  };

  const removeItem = (id: string, size: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.id === id && i.size === size))
    );
  };

  const clearBag = () => setItems([]);

  const hasItem = (id: string) => items.some((i) => i.id === id);

  return (
    <BoutiqueBagContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addItem,
        addMany,
        removeItem,
        clearBag,
        hasItem,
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
