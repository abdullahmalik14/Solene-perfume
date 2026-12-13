import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useProduct } from "../context/ProductContext";
import { MOODS } from "../data/perfumes";
import Polaroid from "./Polaroid";

const TIERS = ["top", "heart", "base"] as const;
const LABEL = { top: "Top · the opening", heart: "Heart · the bloom", base: "Base · the trail" };

export default function Movements() {
  const { product } = useProduct();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [t, setT] = useState(0);
  useMotionValueEvent(p, "change", (v) => setT(Math.min(2, Math.floor(v * 3))));
  const rot = useTransform(p, [0, 1], [0, 220]);
  const all = [...product.notes.top, ...product.notes.heart, ...product.notes.base].join("  ·  ").toUpperCase() + "  ·  ";
  const tier = TIERS[t];
  const nextTier = TIERS[(t + 1) % 3];
  const prog = useTransform(p, [0, 1], ["0%", "100%"]);
  return (
    <section ref={ref} id="movements" className="relative bg-cream" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute left-5 top-[12vh] z-10 md:left-10 md:top-[16vh]">
          <h2 className="font-display text-[10vw] leading-[.95] c-dark theme-t md:text-[3.4vw]">THREE MOVEMENTS,</h2>
          <p className="font-serif text-[9vw] italic leading-none c-mid theme-t md:text-[3.2vw]">one signature.</p>
        </div>
        <div className="absolute bottom-[14vh] left-5 z-10 md:bottom-auto md:left-10 md:top-[56vh]">
          <p className="mb-2 flex items-center gap-2 font-sans text-[9px] font-bold uppercase tracking-[.24em] text-ink/50"><span className="h-1.5 w-1.5 rounded-full bg-dark theme-t" />{LABEL[tier]}</p>
          <AnimatePresence mode="wait">
            <motion.ul key={product.id + tier} initial="h" animate="s" exit="x" variants={{ s: { transition: { staggerChildren: 0.08 } } }} className="font-serif text-[30px] italic leading-[1.12] text-ink md:text-[34px]">
              {product.notes[tier].map((n) => (
                <motion.li key={n} variants={{ h: { opacity: 0, y: 24 }, s: { opacity: 1, y: 0 }, x: { opacity: 0, y: -16 } }}>{n}</motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
        <div className="absolute right-10 top-[42vh] z-10 hidden text-right md:block">
          <p className="mb-2 font-sans text-[9px] font-bold uppercase tracking-[.24em] text-ink/40">Next · {nextTier}</p>
          <ul className="font-serif text-2xl italic leading-tight text-ink/45">{product.notes[nextTier].map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
        <div className="absolute left-1/2 top-[52%] h-[min(62vh,86vw)] w-[min(62vh,86vw)] -translate-x-1/2 -translate-y-1/2 md:top-1/2">
          <motion.svg style={{ rotate: rot }} viewBox="0 0 600 600" className="absolute inset-0 h-full w-full">
            <defs><path id="mvRing" d="M300,300 m-262,0 a262,262 0 1,1 524,0 a262,262 0 1,1 -524,0" /></defs>
            <circle cx="300" cy="300" r="290" fill="none" stroke="currentColor" className="text-ink/10" />
            <text fontFamily="Fraunces, serif" fontSize="25" letterSpacing="5" className="theme-t" style={{ fill: "var(--dark)" }}>
              <textPath href="#mvRing" textLength="1640">{all}</textPath>
            </text>
          </motion.svg>
          <img src={product.img} alt={product.name} className="absolute left-1/2 top-1/2 h-[66%] w-auto -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_30px_30px_rgba(40,15,10,.3)]" />
        </div>
        <Polaroid src={product.ingredient} label={product.ingredientLabel} rotate={-7} className="right-[6vw] top-[22vh] w-[22vw] md:right-[22vw] md:top-[16vh] md:w-[7vw]" />
        <Polaroid src={MOODS[0].src} label={MOODS[0].label} rotate={6} className="bottom-[22vh] right-[5vw] hidden w-[7vw] md:right-[24vw] md:block" />
        <div className="absolute inset-x-5 bottom-6 z-10 flex items-center gap-4 md:inset-x-auto md:left-1/2 md:w-[420px] md:-translate-x-1/2">
          {TIERS.map((x, i) => <span key={x} className={"font-sans text-[9px] font-bold uppercase tracking-[.22em] " + (i === t ? "c-dark" : "text-ink/35")}>{x}</span>)}
          <div className="relative h-px flex-1 bg-ink/15"><motion.div style={{ width: prog }} className="absolute inset-y-0 left-0 bg-dark theme-t" /></div>
        </div>
      </div>
    </section>
  );
}
