import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { money } from "../lib/money";

export default function CartDrawer() {
  const { items, cartOpen, setCartOpen, setQty, remove, subtotal, openCheckout, count } = useCart();
  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-[80]">
          <motion.div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} />
          <motion.aside data-testid="cart-drawer" role="dialog" aria-label="Your bag" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 260, damping: 30 }} className="absolute bottom-0 right-0 top-0 flex w-full max-w-[440px] flex-col bg-cream shadow-2xl">
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <div><p className="font-serif text-2xl italic text-ink">Your bag</p><p className="font-sans text-[10px] font-bold uppercase tracking-[.2em] text-ink/45">{count} {count === 1 ? "flacon" : "flacons"}</p></div>
              <button type="button" aria-label="Close cart" onClick={() => setCartOpen(false)} className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="grid h-full place-items-center text-center"><div><p className="font-serif text-2xl italic text-ink">Your bag is empty.</p><p className="mt-2 font-sans text-sm text-ink/55">Choose an extrait to begin.</p></div></div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((it) => (
                      <motion.li key={it.key} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="flex gap-4 rounded-2xl bg-white/70 p-3">
                        <div className="grid h-24 w-20 shrink-0 place-items-center rounded-xl" style={{ background: it.color + "18" }}><img src={it.image} alt="" className="h-20 w-auto" /></div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex justify-between gap-2"><p className="font-serif text-lg leading-tight text-ink">{it.name}</p><p className="font-serif text-lg text-ink">{money(it.unitPrice * it.qty)}</p></div>
                          <p className="font-sans text-[10px] font-bold uppercase tracking-[.18em] text-ink/45">Extrait · {it.size} ml</p>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-ink/15">
                              <button type="button" aria-label={"Decrease " + it.name} onClick={() => setQty(it.key, it.qty - 1)} className="h-8 w-8 text-ink">−</button>
                              <span className="w-6 text-center font-sans text-sm font-bold text-ink">{it.qty}</span>
                              <button type="button" aria-label={"Increase " + it.name} onClick={() => setQty(it.key, it.qty + 1)} className="h-8 w-8 text-ink">+</button>
                            </div>
                            <button type="button" onClick={() => remove(it.key)} className="font-sans text-[10px] font-bold uppercase tracking-[.16em] text-ink/45 hover:text-ink">Remove</button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>
            <div className="border-t border-ink/10 px-6 py-5">
              <div className="flex justify-between font-sans text-sm text-ink/60"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="mt-1 flex justify-between font-sans text-sm text-ink/60"><span>Samples & engraving</span><span>Complimentary</span></div>
              <button type="button" data-testid="checkout-button" disabled={items.length === 0} onClick={openCheckout} className="mt-4 w-full rounded-full bg-dark py-4 font-sans text-[11px] font-bold uppercase tracking-[.22em] text-cream transition disabled:opacity-40 theme-t">Checkout · {money(subtotal)}</button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
