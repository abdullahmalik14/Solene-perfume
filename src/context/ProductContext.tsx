import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PERFUMES, type Perfume } from "../data/perfumes";

type Ctx = { index: number; product: Perfume; dir: number; setIndex: (i: number) => void; next: () => void; prev: () => void; menuOpen: boolean; setMenuOpen: (o: boolean) => void };
const ProductContext = createContext<Ctx | null>(null);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState({ index: 0, dir: 1 });
  const [menuOpen, setMenuOpen] = useState(false);
  const n = PERFUMES.length;
  const setIndex = useCallback((i: number) => setState((s) => ({ index: ((i % n) + n) % n, dir: i >= s.index ? 1 : -1 })), [n]);
  const next = useCallback(() => setState((s) => ({ index: (s.index + 1) % n, dir: 1 })), [n]);
  const prev = useCallback(() => setState((s) => ({ index: (s.index - 1 + n) % n, dir: -1 })), [n]);
  const product = PERFUMES[state.index];
  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--dark", product.dark);
    r.setProperty("--mid", product.mid);
    r.setProperty("--accent", product.accent);
    r.setProperty("--tint", product.tint);
  }, [product]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);
  const value = useMemo(() => ({ index: state.index, dir: state.dir, product, setIndex, next, prev, menuOpen, setMenuOpen }), [state, product, setIndex, next, prev, menuOpen]);
  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProduct() {
  const c = useContext(ProductContext);
  if (!c) throw new Error("useProduct outside provider");
  return c;
}
