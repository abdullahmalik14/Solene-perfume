import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useProduct } from "../context/ProductContext";

export default function FloatingBar() {
  const { product } = useProduct();
  const { addItem, toast } = useCart();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const d = document.getElementById("detail"), f = document.getElementById("contact");
      if (!d || !f) return;
      const y = window.scrollY, vh = window.innerHeight;
      setShow(y > d.offsetTop - vh * 0.3 && y + vh < f.offsetTop + vh * 0.2);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} className="fixed inset-x-0 bottom-4 z-50 flex justify-center pointer-events-none">
            <div className="pointer-events-auto flex items-center gap-3 rounded-full bg-ink/90 py-1.5 pl-1.5 pr-1.5 text-cream shadow-xl backdrop-blur">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-cream"><img src={product.img} alt="" className="h-6 w-auto" /></span>
              <span className="whitespace-nowrap font-sans text-[10px] font-bold uppercase tracking-[.16em]">{product.name} <span className="text-cream/50">· ${product.price[100]}</span></span>
              <button type="button" onClick={() => addItem({ id: product.id, name: product.name, image: product.img, size: 100, unitPrice: product.price[100], color: product.dark })} className="rounded-full bg-cream px-3 py-1.5 font-sans text-[9px] font-bold uppercase tracking-[.16em] text-ink">Add</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div data-testid="toast" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} className="pointer-events-none fixed inset-x-0 top-[68px] z-[70] flex justify-center md:top-[76px]">
            <div className="flex items-center gap-2 whitespace-nowrap rounded-full bg-dark px-4 py-2.5 font-sans text-[11px] font-semibold text-cream shadow-xl theme-t"><span className="grid h-5 w-5 place-items-center rounded-full bg-cream text-[10px] text-ink">✓</span>Added to bag — {toast}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
