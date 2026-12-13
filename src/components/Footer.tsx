import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useProduct } from "../context/ProductContext";

export default function Footer() {
  const { product } = useProduct();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const bigY = useTransform(p, [0.35, 1], ["70%", "0%"]);
  const headY = useTransform(p, [0, 0.5], [80, 0]);
  return (
    <footer ref={ref} id="contact" className="relative overflow-hidden bg-dark text-cream theme-t">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <motion.div style={{ y: headY }}>
            <h2 className="font-display text-[11vw] leading-[.95] md:text-[4.6vw]">LET US COMPOSE</h2>
            <p className="flex flex-wrap items-center gap-3 font-display text-[11vw] leading-[1.05] md:text-[4.6vw]">
              <span className="font-serif font-normal italic text-[#E9C98B]">your</span>
              <span className="inline-flex h-[0.8em] items-center gap-2 rounded-full bg-[#E9C98B] px-[0.35em] text-ink">
                <img src={product.img} alt="" className="h-[0.7em] w-auto" />
                <span className="font-sans text-[0.22em] font-bold tracking-[.2em]">N° {product.no}</span>
              </span>
              <span>SIGNATURE.</span>
            </p>
            <a href="mailto:bonjour@solene-parfums.com" className="mt-8 inline-block border-b border-cream/30 pb-1 font-serif text-2xl transition hover:text-[#E9C98B] md:text-4xl">bonjour@solene-parfums.com</a>
          </motion.div>
          <a href="#detail" className="relative grid h-36 w-36 shrink-0 place-items-center self-start md:h-44 md:w-44">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-badge">
              <defs><path id="badge" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
              <text fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700" letterSpacing="3" fill="#F4EFE8"><textPath href="#badge" textLength="498">BOOK A SCENT CONSULTATION · BOOK A VISIT · </textPath></text>
            </svg>
            <span className="grid h-[58%] w-[58%] place-items-center rounded-full bg-[#E9C98B] text-center font-serif text-sm italic leading-tight text-ink">Book<br />a visit →</span>
          </a>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-cream/15 pt-10 font-sans text-[12px] text-cream/70 md:grid-cols-4">
          <div><p className="mb-3 text-[9px] font-bold uppercase tracking-[.24em] text-cream/40">Maison</p><ul className="space-y-1.5"><li>Fragrances</li><li>The atelier</li><li>Journal</li><li>Gift cards</li></ul></div>
          <div><p className="mb-3 text-[9px] font-bold uppercase tracking-[.24em] text-cream/40">Boutique</p><p>12 Rue des Parfumeurs<br />06130 Grasse, France</p></div>
          <div><p className="mb-3 text-[9px] font-bold uppercase tracking-[.24em] text-cream/40">Follow</p><ul className="space-y-1.5"><li>Instagram</li><li>Pinterest</li><li>TikTok</li></ul></div>
          <form className="col-span-2 md:col-span-1" onSubmit={(e) => e.preventDefault()}>
            <p className="mb-3 text-[9px] font-bold uppercase tracking-[.24em] text-cream/40">Letters from Grasse</p>
            <div className="flex rounded-full border border-cream/25 p-1"><input type="email" placeholder="Your email" aria-label="Email for newsletter" className="min-w-0 flex-1 bg-transparent px-3 text-cream placeholder:text-cream/40 focus:outline-none" /><button className="rounded-full bg-cream px-4 py-2 text-[10px] font-bold uppercase tracking-[.16em] text-ink">Join</button></div>
          </form>
        </div>
      </div>
      <div className="relative mt-10 overflow-hidden pt-[4vw]">
        <motion.p style={{ y: bigY }} className="select-none text-center font-display text-[30vw] leading-[.85] text-[#E9C98B] md:text-[24vw]">SOLÈNE</motion.p>
        <p className="-mt-2 pb-4 text-center font-serif text-xl italic text-[#E9C98B]/80 md:-mt-4 md:text-3xl">Maison de Parfum</p>
      </div>
      <div className="flex flex-col items-center justify-between gap-1 border-t border-cream/15 px-5 py-4 font-sans text-[10px] text-cream/45 md:flex-row md:px-10">
        <span>© 2026 SOLÈNE Parfums. All rights reserved.</span><span>Site by SoftDrake Technologies</span>
      </div>
    </footer>
  );
}
