import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { money, totals } from "../lib/money";

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="font-sans text-[9px] font-bold uppercase tracking-[.2em] text-ink/50">{label}</span>
      <input {...rest} className="mt-1 w-full rounded-xl border border-ink/15 bg-white/80 px-3.5 py-3 font-sans text-sm text-ink placeholder:text-ink/30 focus:border-ink/40 focus:outline-none" />
    </label>
  );
}
function Seg({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(" + options.length + ", minmax(0,1fr))" }}>
      {options.map((o) => (
        <button key={o} type="button" onClick={() => onChange(o)} className={"rounded-xl border px-2 py-3 font-sans text-[12px] font-bold transition " + (value === o ? "border-transparent bg-dark text-cream theme-t" : "border-ink/15 bg-white/60 text-ink/70")}>{o}</button>
      ))}
    </div>
  );
}
function Block({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-3 flex items-center gap-2 font-serif text-lg italic text-ink"><span className="grid h-6 w-6 place-items-center rounded-full bg-dark font-sans text-[10px] font-bold not-italic text-cream theme-t">{n}</span>{title}</p>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export default function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, items, subtotal, clear } = useCart();
  const [ship, setShip] = useState("Standard");
  const [pay, setPay] = useState("Card");
  const [done, setDone] = useState<string | null>(null);
  const { shipping, total } = totals(subtotal, ship === "Express");
  const close = () => { setCheckoutOpen(false); if (done) { clear(); setDone(null); } };
  return (
    <AnimatePresence>
      {checkoutOpen && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center md:items-center md:p-6">
          <motion.div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.div data-testid="checkout-modal" role="dialog" aria-label="Checkout" initial={{ y: 60, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ type: "spring", stiffness: 240, damping: 28 }} className="relative flex max-h-[92svh] w-full max-w-[920px] flex-col overflow-hidden rounded-t-[28px] bg-cream shadow-2xl md:rounded-[28px]">
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4 md:px-8">
              <p className="font-serif text-2xl italic text-ink">Checkout</p>
              <button type="button" aria-label="Close checkout" onClick={close} className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink">✕</button>
            </div>
            {done ? (
              <div className="grid place-items-center px-8 py-16 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 14 }} className="grid h-16 w-16 place-items-center rounded-full bg-dark text-2xl text-cream theme-t">✓</motion.div>
                <p className="mt-5 font-serif text-4xl italic text-ink">Merci.</p>
                <p className="mt-2 font-sans text-sm text-ink/60">Order {done} is being wrapped in Grasse.</p>
              </div>
            ) : (
              <form className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-[1.25fr_1fr]" onSubmit={(e) => { e.preventDefault(); setDone("SL-" + (4800 + items.length * 7)); }}>
                <div className="space-y-6 px-6 py-6 md:px-8">
                  <Block n="1" title="Contact"><Field label="Email" type="email" placeholder="you@example.com" autoComplete="off" required /></Block>
                  <Block n="2" title="Delivery">
                    <Seg options={["Standard", "Express"]} value={ship} onChange={setShip} />
                    <div className="grid grid-cols-2 gap-3"><Field label="First name" placeholder="First name" autoComplete="off" required /><Field label="Last name" placeholder="Last name" autoComplete="off" required /></div>
                    <Field label="Address" placeholder="Street and number" autoComplete="off" required />
                    <div className="grid grid-cols-2 gap-3"><Field label="City" placeholder="City" autoComplete="off" required /><Field label="Postcode" placeholder="Postcode" autoComplete="off" required /></div>
                  </Block>
                  <Block n="3" title="Payment">
                    <Seg options={["Card", "Apple Pay", "PayPal"]} value={pay} onChange={setPay} />
                    {pay === "Card" && (<><Field label="Card number" placeholder="1234 1234 1234 1234" inputMode="numeric" autoComplete="off" required /><div className="grid grid-cols-2 gap-3"><Field label="Expiry" placeholder="MM / YY" autoComplete="off" required /><Field label="CVC" placeholder="CVC" autoComplete="off" required /></div></>)}
                    {pay !== "Card" && <p className="rounded-xl bg-white/70 px-4 py-3 font-sans text-sm text-ink/60">You will confirm with {pay} after placing the order.</p>}
                  </Block>
                </div>
                <div className="border-t border-ink/10 bg-white/50 px-6 py-6 md:border-l md:border-t-0 md:px-8">
                  <p className="mb-4 font-sans text-[9px] font-bold uppercase tracking-[.22em] text-ink/50">Order summary</p>
                  <ul className="space-y-3">
                    {items.map((it) => (
                      <li key={it.key} className="flex items-center gap-3">
                        <div className="relative grid h-14 w-12 place-items-center rounded-lg" style={{ background: it.color + "18" }}><img src={it.image} alt="" className="h-12 w-auto" /><span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink font-sans text-[9px] font-bold text-cream">{it.qty}</span></div>
                        <div className="flex-1"><p className="font-serif text-[15px] leading-tight text-ink">{it.name}</p><p className="font-sans text-[10px] text-ink/50">{it.size} ml</p></div>
                        <p className="font-serif text-[15px] text-ink">{money(it.unitPrice * it.qty)}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 space-y-1.5 border-t border-ink/10 pt-4 font-sans text-sm text-ink/60">
                    <div className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></div>
                    <div className="flex justify-between"><span>Shipping · {ship}</span><span>{shipping ? money(shipping) : "Free"}</span></div>
                    <div className="flex justify-between pt-2 font-serif text-2xl text-ink"><span>Total</span><span>{money(total)}</span></div>
                  </div>
                  <button type="submit" className="mt-5 w-full rounded-full bg-dark py-4 font-sans text-[11px] font-bold uppercase tracking-[.22em] text-cream theme-t">Place order · {money(total)}</button>
                  <p className="mt-3 text-center font-sans text-[10px] text-ink/45">Secure checkout · Complimentary gift wrapping</p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
