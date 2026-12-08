"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { buildFlyToHeaderBagArc, type FlyArc } from "@/lib/utils/fly-to-bag";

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

export interface SavedOutfit {
  id: string;
  slug: string;
  name: string;
  categoryName: string;
  priceInr: number;
  image: string;
  sizes: string[];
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
  flyingArcs: FlyArc[];
  launchFlyToBag: (
    entries: Array<{ el: HTMLElement | null; image: string }>,
    label?: string
  ) => void;
  savedItems: SavedOutfit[];
  isSavedOpen: boolean;
  setIsSavedOpen: (open: boolean) => void;
  toggleSaved: (outfit: SavedOutfit) => void;
  isSaved: (id: string) => boolean;
}

const SAVED_STORAGE_KEY = "pitaara_saved_outfits_v1";

const BoutiqueBagContext = createContext<BoutiqueBagContextValue | null>(null);

export function BoutiqueBagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [savedItems, setSavedItems] = useState<SavedOutfit[]>([]);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [flyingArcs, setFlyingArcs] = useState<FlyArc[]>([]);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedOutfit[];
        if (Array.isArray(parsed)) setSavedItems(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const toggleSaved = (outfit: SavedOutfit) => {
    setSavedItems((prev) => {
      const exists = prev.some((s) => s.id === outfit.id);
      const next = exists
        ? prev.filter((s) => s.id !== outfit.id)
        : [outfit, ...prev];
      try {
        window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const isSaved = (id: string) => savedItems.some((s) => s.id === id);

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

  const launchFlyToBag = (
    entries: Array<{ el: HTMLElement | null; image: string }>,
    label?: string
  ) => {
    const arcs: FlyArc[] = [];
    entries.forEach((entry, idx) => {
      const arc = buildFlyToHeaderBagArc(
        entry.el,
        entry.image,
        `fly-${Date.now()}-${idx}`,
        idx * 0.08
      );
      if (arc) arcs.push(arc);
    });

    if (arcs.length > 0) {
      setFlyingArcs((prev) => [...prev, ...arcs]);
      setTimeout(() => triggerBagPulse(label), 520);
      setTimeout(() => {
        const ids = new Set(arcs.map((a) => a.id));
        setFlyingArcs((prev) => prev.filter((a) => !ids.has(a.id)));
      }, 950);
    } else {
      triggerBagPulse(label);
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
        flyingArcs,
        launchFlyToBag,
        savedItems,
        isSavedOpen,
        setIsSavedOpen,
        toggleSaved,
        isSaved,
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
