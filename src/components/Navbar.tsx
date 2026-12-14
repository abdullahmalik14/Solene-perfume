import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useProduct } from "../context/ProductContext";

export default function Navbar({ ready }: { ready: boolean }) {
  const { count, setCartOpen, bump } = useCart();
  const { menuOpen, setMenuOpen } = useProduct();
  const light = menuOpen;
  return (
    <motion.header initial={{ y: -80 }} animate={ready ? { y: 0 } : { y: -80 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }} className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-4 py-4 md:px-8 md:py-5">
      <div className="flex items-center gap-1.5">
        <span className={"grid h-8 w-8 place-items-center rounded-full font-sans text-[9px] font-bold tracking-wider transition " + (light ? "bg-cream text-oxblood" : "bg-dark text-cream theme-t")}>EN</span>
        <span className={"hidden font-sans text-[9px] font-bold tracking-wider md:inline " + (light ? "text-cream/60" : "text-ink/50")}>FR</span>
      </div>
      <a href="#top" className={"absolute left-1/2 flex -translate-x-1/2 flex-col items-center leading-none " + (light ? "text-cream" : "text-ink")}>
        <svg width="14" height="16" viewBox="0 0 14 16" className="mb-1"><rect x="4" y="0" width="6" height="4" rx="1" fill="currentColor" /><rect x="1" y="5" width="12" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
        <span className="font-serif text-[17px] font-medium tracking-[.12em] md:text-[19px]">SOLENE</span>
        <span className="mt-0.5 font-serif text-[9px] italic opacity-70">Parfums</span>
      </a>
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => setMenuOpen(!menuOpen)} data-testid="menu-button" className={"h-8 rounded-full border px-4 font-sans text-[9px] font-bold uppercase tracking-[.22em] transition " + (light ? "border-cream/40 text-cream hover:bg-cream hover:text-oxblood" : "border-ink/20 bg-cream/70 text-ink backdrop-blur hover:bg-ink hover:text-cream")}>
          {menuOpen ? "Close" : "Menu"}
        </button>
        <motion.button key={bump} initial={{ scale: bump ? 1.25 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 12 }} type="button" aria-label="Open cart" data-testid="cart-button" onClick={() => setCartOpen(true)} className={"relative grid h-8 w-8 place-items-center rounded-full transition " + (light ? "bg-cream text-oxblood" : "bg-dark text-cream theme-t")}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 7h12l-1 13H7L6 7Z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>
          {count > 0 && <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-[#E9C98B] px-1 font-sans text-[9px] font-bold text-ink">{count}</span>}
        </motion.button>
      </div>
    </motion.header>
  );
}
