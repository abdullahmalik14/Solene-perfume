import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useProduct } from "../context/ProductContext";
import { useViewport } from "../lib/useViewport";
import { MOODS } from "../data/perfumes";
import Polaroid from "./Polaroid";

const POS_D = [[-30, -22], [24, -8], [-20, 24], [-34, 0], [26, 20], [16, -28], [-26, -26], [30, 0], [-6, 30]];
const POS_M = [[-8, -30], [10, 22], [-6, 30], [8, -30], [-10, 24], [6, 30], [-8, -32], [10, 24], [-4, 31]];

function Word({ text, i, n, p }: { text: string; i: number; n: number; p: MotionValue<number> }) {
  const { w, h, mob } = useViewport();
  const c = 0.06 + ((i + 0.5) / n) * 0.88;
  const pos = (mob ? POS_M : POS_D)[i % 9];
  const fromX = pos[0] < 0 ? -w * 0.4 : w * 0.4;
  const r = [c - 0.075, c - 0.03, c + 0.03, c + 0.075];
  const op = useTransform(p, r, [0, 1, 1, 0]);
  const sc = useTransform(p, r, [0.55, 1, 1, 1.25]);
  const x = useTransform(p, [r[0], r[1], r[2], r[3]], [fromX, 0, 0, -fromX * 0.5]);
  const blur = useTransform(p, r, ["blur(10px)", "blur(0px)", "blur(0px)", "blur(8px)"]);
  return (
    <motion.p style={{ opacity: op, scale: sc, x, filter: blur, left: 50 + pos[0] + "%", top: 50 + pos[1] + "%" }} className="pointer-events-none absolute whitespace-nowrap font-display uppercase leading-none c-mid theme-t">
      <span style={{ fontSize: mob ? Math.min(w * 0.15, 64) : Math.min(w * 0.075, h * 0.13) }} className="block -translate-x-1/2 -translate-y-1/2">{text}</span>
    </motion.p>
  );
}

export default function NotesJourney() {
  const { product } = useProduct();
  const { mob } = useViewport();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const notes = [...product.notes.top, ...product.notes.heart, ...product.notes.base];
  const [k, setK] = useState(0);
  useMotionValueEvent(p, "change", (v) => setK(Math.min(notes.length - 1, Math.max(0, Math.floor(((v - 0.06) / 0.88) * notes.length)))));
  const tier = k < 3 ? "Top notes" : k < 6 ? "Heart notes" : "Base notes";
  const brot = useTransform(p, [0, 1], [-6, 6]);
  const ringS = useTransform(p, [0, 0.12], [0.6, 1]);
  const pa = useTransform(p, [0.08, 0.16, 0.34, 0.4], [0, 1, 1, 0]);
  const pb = useTransform(p, [0.38, 0.46, 0.64, 0.7], [0, 1, 1, 0]);
  const pc = useTransform(p, [0.68, 0.76, 0.94, 1], [0, 1, 1, 0]);
  return (
    <section ref={ref} id="notes" className="relative bg-cream" style={{ height: "420vh" }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: "radial-gradient(70% 60% at 50% 50%, #fff 0%, #f4efe8 60%, #eadfd2 100%)" }}>
        <motion.div style={{ scale: ringS, x: "-50%", y: "-50%" }} className="absolute left-1/2 top-1/2 h-[64vh] w-[64vh] max-w-[88vw] rounded-full border border-ink/15" />
        <motion.img style={{ rotate: brot, x: "-50%", y: "-50%" }} src={product.img} alt={product.name} className="absolute left-1/2 top-1/2 h-[42vh] w-auto drop-shadow-[0_30px_30px_rgba(40,15,10,.3)] md:h-[50vh]" />
        <div className="absolute inset-0 z-10">
          {notes.map((t, i) => <Word key={product.id + t} text={t} i={i} n={notes.length} p={p} />)}
        </div>
        <Polaroid src={product.ingredient} label={product.ingredientLabel} rotate={-8} style={{ opacity: pa }} className={mob ? "left-[6vw] top-[16vh] w-[26vw]" : "left-[30vw] top-[18vh] w-[8vw]"} />
        <Polaroid src={MOODS[2].src} label={MOODS[2].label} rotate={6} style={{ opacity: pb }} className={mob ? "right-[6vw] bottom-[14vh] w-[26vw]" : "right-[28vw] bottom-[16vh] w-[8vw]"} />
        <Polaroid src={MOODS[1].src} label={MOODS[1].label} rotate={-5} style={{ opacity: pc }} className={mob ? "right-[8vw] top-[16vh] w-[26vw]" : "right-[30vw] top-[20vh] w-[8vw]"} />
        <div className="absolute bottom-6 left-5 z-20 font-sans text-[9px] font-bold uppercase tracking-[.24em] text-ink/60 md:left-10">{product.name} · <span className="c-mid">{tier}</span></div>
        <div className="absolute bottom-4 right-5 z-20 font-serif text-3xl tabular-nums text-ink md:right-10 md:text-4xl">{String(k + 1).padStart(3, "0")}<span className="text-base text-ink/40"> / {String(notes.length).padStart(3, "0")}</span></div>
      </div>
    </section>
  );
}
