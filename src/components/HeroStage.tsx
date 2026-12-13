import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { PERFUMES, MOODS, type Perfume } from "../data/perfumes";
import { useProduct } from "../context/ProductContext";
import { useViewport } from "../lib/useViewport";
import Sunburst from "./Sunburst";
import Polaroid from "./Polaroid";
import Petal from "./Petal";

type Slot = { x: number; y: number; s: number; r: number; z: number };
function slotFor(o: number, w: number, h: number, mob: boolean): Slot {
  const D: Record<number, Slot> = mob
    ? {
        0: { x: 0, y: -0.02 * h, s: 1, r: 0, z: 6 },
        1: { x: 0.42 * w, y: -0.2 * h, s: 0.46, r: 10, z: 3 },
        2: { x: 0.66 * w, y: 0.06 * h, s: 0.4, r: 16, z: 2 },
        [-2]: { x: -0.66 * w, y: -0.16 * h, s: 0.4, r: -14, z: 2 },
        [-1]: { x: -0.42 * w, y: 0.1 * h, s: 0.48, r: -10, z: 3 },
      }
    : {
        0: { x: 0, y: -0.06 * h, s: 1, r: 0, z: 6 },
        1: { x: 0.25 * w, y: -0.2 * h, s: 0.55, r: 7, z: 3 },
        2: { x: 0.42 * w, y: -0.27 * h, s: 0.44, r: 14, z: 2 },
        [-2]: { x: -0.44 * w, y: 0.14 * h, s: 0.44, r: -8, z: 2 },
        [-1]: { x: -0.27 * w, y: 0.03 * h, s: 0.55, r: -13, z: 3 },
      };
  return D[o];
}

function Bottle({ p, i, o, ready, away, feat, mx, my }: { p: Perfume; i: number; o: number; ready: boolean; away: MotionValue<number>; feat: MotionValue<number>; mx: MotionValue<number>; my: MotionValue<number> }) {
  const { w, h, mob } = useViewport();
  const { setIndex } = useProduct();
  const prevO = useRef(o);
  const wrap = Math.abs(o - prevO.current) > 2;
  useEffect(() => { prevO.current = o; }, [o]);
  const s = slotFor(o, w, h, mob);
  const H = mob ? 0.36 * h : 0.42 * h;
  const main = o === 0;
  const dirX = o === 0 ? 0 : Math.sign(o);
  // scroll-driven: satellites fly outwards, main bottle settles on the pedestal
  const ax = useTransform(away, (v) => (main ? 0 : dirX * v * w * 0.55));
  const ay = useTransform([away, feat] as MotionValue<number>[], ([a, f]: number[]) => (main ? f * h * (mob ? 0.035 : 0.06) : -a * h * 0.35));
  const aop = useTransform(away, (v) => (main ? 1 : 1 - v));
  const asc = useTransform(feat, (f) => (main ? 1 + f * (mob ? -0.16 : 0.02) : 1));
  const depth = main ? 6 : 22 / s.s;
  const px = useTransform(mx, (v) => v * depth);
  const py = useTransform(my, (v) => v * depth * 0.6);
  const target = ready
    ? { x: s.x, y: s.y, scale: s.s, rotate: s.r, opacity: wrap ? [1, 0, 0, 1] : 1 }
    : { x: s.x * 1.4, y: s.y + h * 0.75, scale: s.s, rotate: s.r - 35, opacity: 0 };
  return (
    <motion.div style={{ x: ax, y: ay, opacity: aop, scale: asc, zIndex: s.z }} className="pointer-events-none absolute left-1/2 top-[47%]">
      <motion.div style={{ x: px, y: py }}>
        <div style={{ transform: "translate(-50%,-50%)" }}>
        <motion.button
          type="button"
          aria-label={main ? p.name : "Show " + p.name}
          onClick={() => !main && setIndex(i)}
          initial={false}
          animate={target}
          transition={{
            default: { type: "spring", stiffness: 60, damping: 15, mass: 1, delay: ready && !prevO.current ? 0 : 0 },
            opacity: { duration: wrap ? 1 : 0.6, times: wrap ? [0, 0.15, 0.85, 1] : undefined },
            y: { type: "spring", stiffness: 60, damping: 15, delay: ready ? Math.abs(o) * 0.07 : 0 },
          }}
          className={"pointer-events-auto block " + (main ? "cursor-default" : "cursor-pointer")}
          style={{ height: H }}
        >
          <span className="block h-full animate-bob" style={{ animationDelay: -i * 1.3 + "s", animationDuration: 5 + i * 0.6 + "s" }}>
            <img src={p.img} alt={p.name} draggable={false} className="h-full w-auto max-w-none select-none drop-shadow-[0_30px_30px_rgba(40,15,10,.28)]" />
          </span>
        </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

const LEAVES = [
  { x: 8, y: 12, s: 340, r: -20 }, { x: 70, y: 4, s: 420, r: 30 }, { x: 40, y: 55, s: 300, r: 140 }, { x: 85, y: 60, s: 360, r: -60 }, { x: -6, y: 62, s: 380, r: 80 },
];
const PETALS = [
  { x: 12, d: 0.0, r: 30, s: 46 }, { x: 28, d: 0.3, r: -60, s: 34 }, { x: 46, d: 0.15, r: 110, s: 28 }, { x: 63, d: 0.45, r: -20, s: 42 }, { x: 78, d: 0.05, r: 70, s: 50 }, { x: 90, d: 0.35, r: -120, s: 32 }, { x: 55, d: 0.6, r: 40, s: 38 }, { x: 20, d: 0.55, r: 160, s: 30 },
];

export default function HeroStage({ ready }: { ready: boolean }) {
  const { index, product, next, prev } = useProduct();
  const { w, h, mob } = useViewport();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const away = useTransform(p, [0.05, 0.3], [0, 1], { clamp: true });
  const feat = useTransform(p, [0.22, 0.5], [0, 1], { clamp: true });
  const featIn = useTransform(p, [0.2, 0.32], [0, 1], { clamp: true });
  const sunY = useTransform(away, [0, 1], [0, h * 0.6]);
  const sunO = useTransform(away, [0.4, 0.9], [1, 0]);
  const heroUi = useTransform(away, [0, 0.5], [1, 0]);
  const t1x = useTransform(p, [0.26, 0.46], [-w * 0.6, 0]);
  const t2x = useTransform(p, [0.3, 0.52], [-w * 0.7, 0]);
  const tagO = useTransform(p, [0.44, 0.56], [0, 1]);
  const pedY = useTransform(p, [0.3, 0.5], [h * 0.45, 0]);
  const petalY = useTransform(p, [0.3, 1], [-0.2, 1.25]);
  const pol = [
    { x: useTransform(p, [0.32, 0.5], [w * 0.5, 0]), y: useTransform(p, [0.32, 0.5], [-h * 0.5, 0]), r: useTransform(p, [0.32, 0.5], [40, 8]) },
    { x: useTransform(p, [0.38, 0.56], [w * 0.4, 0]), y: useTransform(p, [0.38, 0.56], [h * 0.4, 0]), r: useTransform(p, [0.38, 0.56], [-50, -6]) },
    { x: useTransform(p, [0.42, 0.6], [w * 0.6, 0]), y: useTransform(p, [0.42, 0.6], [-h * 0.2, 0]), r: useTransform(p, [0.42, 0.6], [30, 12]) },
  ];
  const mx = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });
  useEffect(() => {
    if (mob) return;
    const on = (e: MouseEvent) => { mx.set((e.clientX / window.innerWidth - 0.5) * 2); my.set((e.clientY / window.innerHeight - 0.5) * 2); };
    window.addEventListener("mousemove", on);
    return () => window.removeEventListener("mousemove", on);
  }, [mob, mx, my]);
  const n = PERFUMES.length;
  const sunSize = mob ? w * 1.5 : Math.min(w * 0.64, h * 1.1);
  const sunCY = mob ? 0.82 * h : 0.8 * h;

  return (
    <section ref={ref} id="top" className="relative" style={{ height: mob ? "300vh" : "320vh" }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-cream">
        {/* feature background: warm tint with blurred leaf shadows */}
        <motion.div style={{ opacity: feat }} className="absolute inset-0 bg-tint theme-t">
          <div className="absolute inset-0" style={{ background: "radial-gradient(120% 80% at 50% 100%, rgba(255,255,255,.55), transparent 60%)" }} />
          {LEAVES.map((l, k) => (
            <svg key={k} viewBox="0 0 100 100" className="absolute blur-[22px]" style={{ left: l.x + "%", top: l.y + "%", width: l.s, height: l.s, transform: "rotate(" + l.r + "deg)", opacity: 0.16 }}>
              <path d="M50 2 C80 25 85 60 50 98 C15 60 20 25 50 2 Z" style={{ fill: "var(--dark)" }} />
              <path d="M10 40 C30 30 45 45 50 60 C35 62 18 55 10 40 Z" style={{ fill: "var(--dark)" }} />
            </svg>
          ))}
        </motion.div>

        {/* sunburst */}
        <motion.div
          initial={false}
          animate={ready ? { y: 0, rotate: 0, opacity: 1 } : { y: h * 0.5, rotate: -40, opacity: 0 }}
          transition={{ type: "spring", stiffness: 40, damping: 16 }}
          className="absolute left-1/2"
          style={{ top: sunCY - sunSize / 2, marginLeft: -sunSize / 2 }}
        >
          <motion.div style={{ y: sunY, opacity: sunO }}>
            <Sunburst size={sunSize} />
          </motion.div>
        </motion.div>

        {/* feature: big type */}
        <motion.div style={{ opacity: featIn }} className="pointer-events-none absolute left-[5vw] top-[11vh] z-[4] md:left-[3.5vw] md:top-[15vh]">
          <motion.h2 style={{ x: t1x }} className="font-display leading-[.86] tracking-tight c-mid theme-t" >
            <span className="block" style={{ fontSize: mob ? Math.min(w * 0.23, (w * 1.3) / product.first.length) : Math.min(w * 0.125, (w * 0.62) / product.first.length * 1.6) }}>{product.first}</span>
          </motion.h2>
          <motion.p style={{ x: t2x }} className="-mt-[2vw] font-serif italic leading-none c-mid theme-t text-[17vw] md:-mt-[1vw] md:text-[8.5vw]">{product.second}</motion.p>
          <motion.div style={{ opacity: tagO }} className="mt-3 md:mt-5">
            <p className="font-serif text-lg italic text-ink/80 md:text-2xl">{product.tagline}</p>
            <div className="mt-2 h-px w-16 bg-ink/30" />
          </motion.div>
        </motion.div>

        {/* pedestal */}
        <motion.div style={{ y: pedY, opacity: featIn }} className="absolute inset-x-0 top-0 z-[5] flex justify-center" >
          <div style={{ marginTop: mob ? h * 0.615 : h * 0.645, width: mob ? w * 0.86 : w * 0.4, height: mob ? h * 0.13 : h * 0.17 }} className="relative">
            <div className="absolute inset-x-0 bottom-0 top-[18%] rounded-b-[10px] bg-gradient-to-b from-[#d6c3a3] via-[#c9b28d] to-[#a88f6a] shadow-[0_40px_60px_-20px_rgba(60,40,20,.45)]" />
            <div className="absolute inset-x-0 top-0 h-[36%] rounded-[50%] bg-gradient-to-b from-[#f3e9d8] to-[#dcc9a9]" />
            <div className="absolute inset-x-[6%] bottom-[12%] h-px bg-black/10" />
            <div className="absolute inset-x-[12%] bottom-[38%] h-px bg-white/30" />
            <div className="absolute left-1/2 top-[4%] h-[24%] w-[46%] -translate-x-1/2 rounded-[50%] bg-white/50 blur-xl" />
          </div>
        </motion.div>

        {/* bottles */}
        <div className="absolute inset-0 z-[6]">
          {PERFUMES.map((pf, i) => {
            const o = ((i - index + n + 2) % n) - 2;
            return <Bottle key={pf.id} p={pf} i={i} o={o} ready={ready} away={away} feat={feat} mx={mx} my={my} />;
          })}
        </div>

        {/* feature: polaroids + petals */}
        <motion.div style={{ opacity: featIn }} className="pointer-events-none absolute inset-0 z-[7]">
          <Polaroid src={product.ingredient} label={product.ingredientLabel} className={mob ? "right-[5vw] top-[25vh] w-[27vw]" : "right-[22vw] top-[16vh] w-[9vw]"} style={{ x: pol[0].x, y: pol[0].y, rotate: pol[0].r }} />
          <Polaroid src={MOODS[2].src} label={MOODS[2].label} className={mob ? "left-[6vw] bottom-[16vh] w-[28vw]" : "right-[28vw] bottom-[24vh] w-[8vw]"} style={{ x: pol[1].x, y: pol[1].y, rotate: pol[1].r }} />
          <Polaroid src={MOODS[1].src} label={MOODS[1].label} className={mob ? "hidden" : "right-[7vw] top-[44vh] w-[9vw]"} style={{ x: pol[2].x, y: pol[2].y, rotate: pol[2].r }} />
          {PETALS.map((pt, k) => (
            <motion.div key={k} className="absolute" style={{ left: pt.x + "%", top: useTransform(petalY, (v) => ((v - pt.d * 0.5) * 115) + "%"), rotate: useTransform(petalY, (v) => pt.r + v * 260) }}>
              <Petal color={product.mid} size={mob ? pt.s * 0.8 : pt.s} className="opacity-80" />
            </motion.div>
          ))}
          <div className="absolute bottom-[5vh] left-[5vw] flex items-center gap-3 md:left-[3.5vw]">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/30 font-serif text-sm c-dark">{product.no}</span>
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[.22em] text-ink/70">Distilled in Grasse <span className="c-mid">— France</span></span>
          </div>
        </motion.div>

        {/* hero UI */}
        <motion.div style={{ opacity: heroUi }} className="absolute inset-0 z-[8] pointer-events-none">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.6, duration: 0.8 }} className="absolute left-5 top-[92px] md:left-10 md:top-[104px]">
            <p className="font-sans text-[9px] font-bold uppercase tracking-[.24em] text-ink/50">Collection N°1</p>
            <p className="mt-2 max-w-[220px] font-serif text-[15px] leading-snug c-dark md:text-[17px]">Five extraits distilled<br />from resin, petal <span className="italic">&amp; skin.</span></p>
            <div className="mt-3 h-px w-10 bg-ink/30" />
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 0.8 }} className="absolute right-5 top-[96px] font-sans text-[9px] font-bold uppercase tracking-[.24em] text-ink/60 md:bottom-8 md:right-10 md:top-auto">Grasse — France</motion.p>
          <div className="absolute inset-x-0 flex flex-col items-center text-center" style={{ top: mob ? 0.765 * h : 0.79 * h }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={product.id} initial={{ y: 40, opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }} exit={{ y: -40, opacity: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="flex flex-col items-center">
                <span className="font-sans text-[9px] font-bold tracking-[.3em] text-[#E9C98B]">N° {product.no} / 05</span>
                <span data-testid="hero-name" className="font-serif text-[40px] italic leading-tight text-cream md:text-[54px]">{product.name}</span>
                <span className="font-sans text-[9px] font-semibold uppercase tracking-[.3em] text-cream/60">{product.family}</span>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="pointer-events-auto absolute inset-x-0 bottom-16 flex items-center justify-center gap-5 md:bottom-7">
            <button type="button" aria-label="Previous fragrance" onClick={prev} className="grid h-10 w-10 place-items-center rounded-full border border-cream/30 text-cream/80 transition hover:bg-cream hover:text-ink">←</button>
            <a href="#detail" className="font-sans text-[9px] font-bold uppercase tracking-[.3em] text-cream/80">Scroll to discover</a>
            <button type="button" aria-label="Next fragrance" onClick={next} className="grid h-10 w-10 place-items-center rounded-full border border-cream/30 text-cream/80 transition hover:bg-cream hover:text-ink">→</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
