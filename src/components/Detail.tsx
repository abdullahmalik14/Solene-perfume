import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useProduct } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { MOODS, type SizeId } from "../data/perfumes";
import Polaroid from "./Polaroid";

export default function Detail() {
  const { product } = useProduct();
  const { addItem } = useCart();
  const [size, setSize] = useState<SizeId>(100);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const mq = useTransform(p, [0, 1], ["5%", "-45%"]);
  const mq2 = useTransform(p, [0, 1], ["-45%", "5%"]);
  const by = useTransform(p, [0, 0.5], [120, 0]);
  const br = useTransform(p, [0, 0.5, 1], [-10, 0, 6]);
  const words = product.desc.split(" ");
  const add = () => addItem({ id: product.id, name: product.name, image: product.img, size, unitPrice: product.price[size], color: product.dark });
  return (
    <section ref={ref} id="detail" className="relative overflow-hidden bg-cream pb-16 pt-24 md:pb-24 md:pt-32">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-5 md:grid-cols-[1.15fr_1fr] md:gap-12 md:px-12">
        <div className="order-2 md:order-1">
          <p className="font-sans text-[9px] font-bold uppercase tracking-[.26em] text-ink/50">N° {product.no} — Extrait de parfum</p>
          <AnimatePresence mode="wait">
            <motion.h3 key={product.id} className="mt-4 font-serif text-[26px] font-normal leading-[1.18] text-ink md:text-[40px]" initial="h" whileInView="s" viewport={{ once: false, amount: 0.4 }} exit={{ opacity: 0 }} variants={{ s: { transition: { staggerChildren: 0.025 } } }}>
              {words.map((wd, i) => (
                <motion.span key={i} className="inline-block whitespace-pre" variants={{ h: { opacity: 0, y: 18 }, s: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}>{wd + " "}</motion.span>
              ))}
            </motion.h3>
          </AnimatePresence>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-ink/10 py-5 md:grid-cols-4">
            {[["Concentration", product.concentration], ["Volume", "50 / 100 ml"], ["Character", product.character], ["Season", product.season]].map(([k, v]) => (
              <div key={k}>
                <dt className="font-sans text-[9px] font-bold uppercase tracking-[.22em] text-ink/45">{k}</dt>
                <dd className="mt-1 font-serif text-[15px] text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex rounded-full border border-ink/15 p-1" role="radiogroup" aria-label="Size">
              {([50, 100] as SizeId[]).map((s) => (
                <button key={s} type="button" role="radio" aria-checked={size === s} data-testid={"size-" + s} onClick={() => setSize(s)} className={"rounded-full px-4 py-2 font-sans text-[11px] font-bold transition " + (size === s ? "bg-dark text-cream theme-t" : "text-ink/60 hover:text-ink")}>
                  {s} ml
                </button>
              ))}
            </div>
            <p className="ml-1 font-serif text-[34px] leading-none text-ink md:text-[40px]"><sup className="mr-0.5 text-base">$</sup>{product.price[size]}</p>
            <motion.button whileTap={{ scale: 0.95 }} type="button" data-testid="add-to-cart" onClick={add} className="ml-auto rounded-full bg-dark px-7 py-3.5 font-sans text-[11px] font-bold uppercase tracking-[.2em] text-cream shadow-lg shadow-black/10 transition hover:brightness-110 theme-t md:ml-2">
              Add to cart
            </motion.button>
          </div>
          <p className="mt-4 font-sans text-[11px] text-ink/50">Complimentary engraving · Samples with every order · Free returns</p>
        </div>
        <div className="relative order-1 flex h-[52vh] items-center justify-center md:order-2 md:h-[74vh]">
          <div className="absolute inset-[8%] rounded-full bg-tint theme-t" />
          <AnimatePresence mode="popLayout">
            <motion.img key={product.id} src={product.img} alt={product.name} style={{ y: by, rotate: br }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.6 }} className="relative h-[80%] w-auto drop-shadow-[0_40px_40px_rgba(40,15,10,.3)]" />
          </AnimatePresence>
          <Polaroid src={product.ingredient} label={product.ingredientLabel} rotate={-8} className="left-[4%] top-[6%] w-[24%] md:left-[2%] md:w-[22%]" />
          <Polaroid src={MOODS[0].src} label={MOODS[0].label} rotate={7} className="right-[2%] top-[0%] w-[22%] md:w-[20%]" />
        </div>
      </div>
      <div className="mt-14 select-none whitespace-nowrap md:mt-20" aria-hidden>
        <motion.p style={{ x: mq }} className="font-serif text-[22vw] italic leading-[.95] text-outline md:text-[13vw]">
          {product.name} <span className="not-italic c-accent">✦</span> {product.name} <span className="not-italic c-accent">✦</span> {product.name}
        </motion.p>
        <motion.p style={{ x: mq2 }} className="font-display text-[12vw] uppercase leading-none c-mid theme-t md:text-[6vw]">
          {product.family} · {product.tagline} · {product.family} · {product.tagline}
        </motion.p>
      </div>
    </section>
  );
}
