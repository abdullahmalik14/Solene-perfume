import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { SizeId } from "../data/perfumes";

export type CartItem = { key: string; id: string; name: string; image: string; size: SizeId; unitPrice: number; qty: number; color: string };
export type NewCartItem = Omit<CartItem, "key" | "qty">;

type CartCtx = {
  items: CartItem[]; count: number; subtotal: number;
  addItem: (item: NewCartItem) => void; setQty: (key: string, qty: number) => void; remove: (key: string) => void; clear: () => void;
  cartOpen: boolean; setCartOpen: (o: boolean) => void; checkoutOpen: boolean; setCheckoutOpen: (o: boolean) => void; openCheckout: () => void;
  toast: string | null; bump: number;
};
const CartContext = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [bump, setBump] = useState(0);
  const timer = useRef<number | null>(null);

  const addItem = useCallback((item: NewCartItem) => {
    const key = item.id + "|" + item.size;
    setItems((cur) => {
      const ex = cur.find((e) => e.key === key);
      if (ex) return cur.map((e) => (e.key === key ? { ...e, qty: e.qty + 1 } : e));
      return [...cur, { ...item, key, qty: 1 }];
    });
    setBump((b) => b + 1);
    setToast(item.name + " · " + item.size + " ml");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);
  const setQty = useCallback((key: string, qty: number) => {
    setItems((cur) => (qty < 1 ? cur.filter((e) => e.key !== key) : cur.map((e) => (e.key === key ? { ...e, qty } : e))));
  }, []);
  const remove = useCallback((key: string) => setItems((cur) => cur.filter((e) => e.key !== key)), []);
  const clear = useCallback(() => setItems([]), []);
  const openCheckout = useCallback(() => { setCartOpen(false); setCheckoutOpen(true); }, []);

  useEffect(() => {
    document.documentElement.style.overflow = cartOpen || checkoutOpen ? "hidden" : "";
  }, [cartOpen, checkoutOpen]);

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.unitPrice * i.qty, 0), [items]);
  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);
  const value = useMemo(() => ({ items, count, subtotal, addItem, setQty, remove, clear, cartOpen, setCartOpen, checkoutOpen, setCheckoutOpen, openCheckout, toast, bump }),
    [items, count, subtotal, addItem, setQty, remove, clear, cartOpen, checkoutOpen, openCheckout, toast, bump]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart outside provider");
  return c;
}
