import { AnimatePresence, motion } from "framer-motion";
import { PERFUMES } from "../data/perfumes";
import { useProduct } from "../context/ProductContext";

const LINKS = [["Fragrances", "#detail"], ["The Maison", "#movements"], ["Atelier", "#atelier"], ["Journal", "#worn"], ["Boutiques", "#contact"]];

export default function MenuOverlay() {
  const { menuOpen, setMenuOpen, setIndex, index } = useProduct();
  const pick = (i: number) => {
    setIndex(i);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          data-testid="menu"
          className="fixed inset-0 z-[55] overflow-y-auto bg-oxblood text-cream"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="mx-auto grid min-h-full max-w-[1400px] grid-cols-1 gap-8 px-6 pb-24 pt-28 md:grid-cols-[1.2fr_1fr] md:gap-16 md:px-14 md:pt-36">
            <nav className="flex flex-col">
              {LINKS.map(([l, h], i) => (
                <div key={l} className="overflow-hidden">
                  <motion.a href={h} onClick={() => setMenuOpen(false)} initial={{ y: "110%" }} animate={{ y: 0 }} exit={{ y: "110%" }} transition={{ duration: 0.7, delay: 0.25 + i * 0.06, ease: [0.22, 1, 0.36, 1] }} className="block font-serif text-[13vw] font-light leading-[1.02] tracking-tight transition hover:italic hover:text-[#E9C98B] md:text-[5.6vw]">
                    {l}
                  </motion.a>
                </div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.45, duration: 0.6 }} className="self-center">
              <p className="mb-3 font-sans text-[9px] font-bold uppercase tracking-[.28em] text-cream/50">The extraits</p>
              <ul className="divide-y divide-cream/15 border-y border-cream/15">
                {PERFUMES.map((p, i) => (
                  <li key={p.id}>
                    <button type="button" aria-label={"Choose " + p.name} onClick={() => pick(i)} className={"group flex w-full items-center gap-4 py-3 text-left transition hover:pl-2 " + (i === index ? "text-[#E9C98B]" : "")}>
                      <span className="font-sans text-[10px] font-bold tracking-widest text-cream/40">{p.no}</span>
                      <span className="h-3 w-3 rounded-full" style={{ background: p.accent }} />
                      <span className="flex-1 font-serif text-xl md:text-2xl">{p.name}</span>
                      <span className="font-sans text-[9px] font-semibold uppercase tracking-[.2em] text-cream/50">{p.family}</span>
                      <span className="opacity-0 transition group-hover:opacity-100">→</span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex justify-between px-6 py-5 font-sans text-[9px] font-bold uppercase tracking-[.22em] text-cream/50 md:px-14">
            <span>Instagram · Journal</span><span>bonjour@solene-parfums.com</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
