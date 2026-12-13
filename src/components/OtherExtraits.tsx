import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PERFUMES, MOODS } from "../data/perfumes";
import { useProduct } from "../context/ProductContext";
import { useViewport } from "../lib/useViewport";
import Cylinder, { type Panel } from "./Cylinder";

export default function OtherExtraits() {
  const { setIndex, index } = useProduct();
  const { w, h, mob } = useViewport();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const rot = useTransform(p, [0, 1], [25, -115]);
  const headX = useTransform(p, [0, 0.3], [-60, 0]);
  const pick = (i: number) => { setIndex(i); document.getElementById("detail")?.scrollIntoView({ behavior: "smooth" }); };
  const panels: Panel[] = [];
  const caps = ["Distilled from resin", "Maison de parfum", "Grasse", "Five extraits", "Petal & skin"];
  for (let r = 0; r < 2; r++) {
    PERFUMES.forEach((pf, i) => {
      panels.push({
        key: pf.id + r, label: "View " + pf.name, onClick: () => pick(i), caption: caps[(i + r) % 5] + " ·",
        node: (
          <div className={"relative h-full w-full " + (i === index ? "ring-2 ring-inset ring-[var(--mid)]" : "")} style={{ background: "linear-gradient(180deg," + pf.tint + ", #fff 120%)" }}>
            <img src={pf.img} alt="" className="absolute left-1/2 top-[44%] h-[58%] w-auto -translate-x-1/2 -translate-y-1/2 drop-shadow-xl" />
            <div className="absolute inset-x-0 bottom-0 p-[7%]">
              <p className="font-serif italic leading-none text-ink" style={{ fontSize: "clamp(12px, 1.6vw, 26px)" }}>{pf.name}</p>
              <p className="mt-1 font-sans text-[8px] font-bold uppercase tracking-[.2em] text-ink/50">{pf.family}</p>
            </div>
          </div>
        ),
      });
      if (i % 2 === 1) {
        const m = MOODS[(i + r) % MOODS.length];
        panels.push({ key: m.src + r + i, caption: m.label + " ·", node: <img src={m.src} alt={m.label} className="h-full w-full object-cover" /> });
      }
    });
  }
  const R = mob ? 520 : 1050;
  return (
    <section ref={ref} id="extraits" className="relative bg-cream" style={{ height: "260vh" }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ x: headX }} className="absolute left-5 top-[11vh] z-10 flex items-baseline gap-3 md:left-10 md:top-[12vh]">
          <h2 className="font-display text-[15vw] leading-none c-mid theme-t md:text-[6.4vw]">OTHER</h2>
          <span className="font-serif text-[13vw] italic leading-none c-mid theme-t md:text-[6vw]">extraits</span>
        </motion.div>
        <p className="absolute right-10 top-[15vh] z-10 hidden font-sans text-[9px] font-bold uppercase tracking-[.24em] text-ink/50 md:block">Tap a flacon to discover it →</p>
        <div className="absolute inset-x-0 bottom-0 top-[18vh]">
          <Cylinder panels={panels} R={R} P={mob ? 320 : 760} ph={mob ? h * 0.52 : h * 0.66} rot={rot} />
        </div>
        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-sans text-[9px] font-bold uppercase tracking-[.26em] text-ink/50">{w > 0 && "Scroll to turn the collection"}</div>
      </div>
    </section>
  );
}
