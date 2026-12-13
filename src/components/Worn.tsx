import { useState } from "react";
import { PERFUMES, MOODS } from "../data/perfumes";
import { useViewport } from "../lib/useViewport";
import Cylinder, { type Panel } from "./Cylinder";

const FILTERS = ["All", "Atelier", "Notes", "Flacons"] as const;

export default function Worn() {
  const { h, mob } = useViewport();
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const moods = MOODS.map((m) => ({ k: m.src, cap: m.label, node: <img src={m.src} alt={m.label} className="h-full w-full object-cover" />, t: "Atelier" }));
  const ings = PERFUMES.map((p) => ({ k: p.ingredient, cap: p.ingredientLabel, node: <img src={p.ingredient} alt={p.ingredientLabel} className="h-full w-full object-cover" />, t: "Notes" }));
  const fls = PERFUMES.map((p) => ({ k: p.img, cap: p.name, node: <div className="grid h-full w-full place-items-center" style={{ background: "radial-gradient(circle at 50% 40%, #fff, " + p.tint + ")" }}><img src={p.img} alt={p.name} className="h-[70%] w-auto" /></div>, t: "Flacons" }));
  const pool = [...moods, ...ings, ...fls].filter((x) => f === "All" || x.t === f);
  const order = f === "All" ? [0, 3, 8, 1, 4, 9, 2, 5, 10, 6, 11, 7, 12].map((i) => pool[i]).filter(Boolean) : pool;
  const panels: Panel[] = [];
  for (let i = 0; panels.length < 16; i++) { const x = order[i % order.length]; panels.push({ key: x.k + i, node: x.node, caption: x.cap + " ·" }); }
  return (
    <section id="worn" className="relative overflow-hidden bg-cream pt-20 md:pt-24" style={{ height: mob ? "100svh" : "110vh" }}>
      <div className="relative z-10 flex flex-col gap-4 px-5 md:flex-row md:items-end md:justify-between md:px-10">
        <h2 className="flex items-baseline gap-3"><span className="font-display text-[15vw] leading-none c-dark theme-t md:text-[5.6vw]">WORN</span><span className="font-serif text-[13vw] italic leading-none c-mid theme-t md:text-[5.2vw]">&amp; adored</span></h2>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((x) => (
            <button key={x} type="button" onClick={() => setF(x)} className={"rounded-full px-4 py-2 font-sans text-[10px] font-bold uppercase tracking-[.18em] transition " + (f === x ? "bg-dark text-cream theme-t" : "border border-ink/15 text-ink/60 hover:text-ink")}>{x}</button>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 top-[22%]">
        <Cylinder key={f} panels={panels} R={mob ? 520 : 1150} P={mob ? 300 : 680} ph={mob ? h * 0.42 : h * 0.55} auto />
      </div>
    </section>
  );
}
