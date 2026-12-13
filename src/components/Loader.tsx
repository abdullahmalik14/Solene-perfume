import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";

const PUFFS = [
  { x: 0, y: 0, s: 1, d: 0 }, { x: -18, y: -10, s: 0.8, d: 0.08 }, { x: 22, y: -14, s: 0.9, d: 0.12 }, { x: -30, y: 18, s: 1.1, d: 0.18 },
  { x: 28, y: 22, s: 1, d: 0.22 }, { x: 4, y: -30, s: 0.7, d: 0.1 }, { x: 40, y: -2, s: 0.8, d: 0.28 }, { x: -42, y: -4, s: 0.9, d: 0.3 },
];

export default function Loader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"count" | "smoke" | "out">("count");
  useEffect(() => {
    const c = animate(0, 100, { duration: 1.7, ease: [0.45, 0, 0.2, 1], onUpdate: (v) => setCount(Math.round(v)) });
    const t1 = window.setTimeout(() => setPhase("smoke"), 1900);
    const t2 = window.setTimeout(() => { setPhase("out"); onReveal(); }, 2750);
    const t3 = window.setTimeout(onDone, 3600);
    return () => { c.stop(); window.clearTimeout(t1); window.clearTimeout(t2); window.clearTimeout(t3); };
  }, [onReveal, onDone]);
  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden bg-cream"
      animate={phase === "out" ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      aria-hidden
    >
      <motion.div animate={phase === "count" ? { opacity: 1 } : { opacity: 0, scale: 0.96 }} transition={{ duration: 0.6 }} className="absolute inset-0 flex flex-col items-center justify-center">
        <img src="/img/bottle-saffron-ember.webp" alt="" className="h-14 w-auto md:h-16" />
        <p className="mt-3 font-serif text-5xl font-medium tracking-tight text-oxblood md:text-6xl">SOLÈNE</p>
        <p className="mt-1 font-serif text-sm italic text-oxblood/70">Maison de Parfum</p>
      </motion.div>
      <p className="absolute bottom-5 left-5 font-sans text-[9px] font-semibold uppercase leading-relaxed tracking-[.22em] text-ink/50 md:left-8">Extraits de parfum<br />Grasse — 2026</p>
      <motion.p animate={phase === "count" ? { opacity: 1 } : { opacity: 0 }} className="absolute bottom-2 right-5 font-serif text-7xl font-light tabular-nums leading-none text-oxblood md:right-8 md:text-[9rem]">{String(count).padStart(3, "0")}</motion.p>
      {/* powder / smoke bloom */}
      <div className="pointer-events-none absolute left-1/2 top-[44%]">
        {PUFFS.map((p, i) => (
          <motion.span
            key={i}
            className="absolute block rounded-full"
            style={{ width: 300, height: 300, marginLeft: -150, marginTop: -150, background: "radial-gradient(circle, rgba(196,160,128,.95) 0%, rgba(214,182,150,.75) 40%, rgba(230,205,180,0) 70%)", filter: "blur(18px)" }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
            animate={phase === "count" ? {} : { x: p.x * 14, y: p.y * 12, scale: 7 * p.s, opacity: 1 }}
            transition={{ duration: 1.1, delay: p.d, ease: [0.2, 0.7, 0.2, 1] }}
          />
        ))}
      </div>
      <motion.div className="absolute inset-0 bg-[#d8bb9c]" initial={{ opacity: 0 }} animate={phase === "count" ? { opacity: 0 } : { opacity: 0.85 }} transition={{ duration: 0.9, delay: 0.35 }} />
    </motion.div>
  );
}
