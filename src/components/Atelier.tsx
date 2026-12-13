import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useProduct } from "../context/ProductContext";
import { MOODS } from "../data/perfumes";
import { useViewport } from "../lib/useViewport";

function Cap({ n, t }: { n: string; t: string }) {
  return <p className="mt-3 flex items-center gap-2 font-sans text-[9px] font-bold uppercase tracking-[.2em] text-ink/55"><span className="rounded-full bg-white/80 px-2 py-1 text-ink">{n}</span>{t}</p>;
}

export default function Atelier() {
  const { product } = useProduct();
  const { w, mob } = useViewport();
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [tw, setTw] = useState(0);
  useLayoutEffect(() => { if (track.current) setTw(track.current.scrollWidth); }, [w, product.id]);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0.04, 0.96], [0, -Math.max(0, tw - w)]);
  const bottleR = useTransform(p, [0, 0.4], [-80, -62]);
  const pw = (d: number, m: number) => (mob ? m : d) + "vw";
  return (
    <section ref={ref} id="atelier" className="relative bg-cream" style={{ height: mob ? "480vh" : "400vh" }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex h-[66vh] items-stretch gap-[4vw] pl-[5vw] pr-[8vw] md:h-[72vh] md:gap-[2.4vw] md:pl-[4vw]">
          <div className="flex shrink-0 flex-col justify-center" style={{ width: pw(26, 70) }}>
            <p className="font-sans text-[9px] font-bold uppercase tracking-[.24em] text-ink/50">The making of {product.name}</p>
            <h2 className="mt-3 font-display text-[16vw] leading-[.9] c-dark theme-t md:text-[5.4vw]">IN THE</h2>
            <p className="font-serif text-[15vw] italic leading-[.9] c-mid theme-t md:text-[5.2vw]">atelier.</p>
            <p className="mt-5 max-w-[320px] font-sans text-[13px] leading-relaxed text-ink/70">Every extrait is macerated for nine weeks, filtered by hand and poured in batches of three hundred flacons.</p>
          </div>
          <div className="shrink-0" style={{ width: pw(38, 82) }}>
            <div className="relative h-[88%] overflow-hidden rounded-[4px]" style={{ background: "linear-gradient(125deg,#f7f3ee 0%,#e9e2da 30%,#f6f1ea 45%,#dcd3c8 62%,#f3eee7 80%,#e4dcd1 100%)" }}>
              <div className="absolute inset-0 opacity-40" style={{ background: "repeating-linear-gradient(115deg, transparent 0 38px, rgba(150,130,110,.18) 39px 40px, transparent 41px 90px)" }} />
              <motion.img style={{ rotate: bottleR, x: "-50%", y: "-50%" }} src={product.img} alt="" className="absolute left-1/2 top-1/2 h-[46%] w-auto drop-shadow-[18px_30px_22px_rgba(60,40,20,.35)]" />
            </div>
            <Cap n="01" t="Laid to rest on Carrara marble" />
          </div>
          <div className="shrink-0" style={{ width: pw(20, 60) }}>
            <div className="h-[88%] rounded-[4px]" style={{ background: "repeating-linear-gradient(92deg,#6b4429 0 6px,#7a5133 7px 15px,#5e3b23 16px 19px,#80583a 20px 31px), #6b4429", boxShadow: "inset 0 0 80px rgba(0,0,0,.35)" }} />
            <Cap n="02" t="Rested in cedar casks" />
          </div>
          <div className="shrink-0" style={{ width: pw(34, 82) }}>
            <div className="grid h-[88%] place-items-center rounded-[4px]" style={{ background: "radial-gradient(circle at 50% 45%, var(--accent), var(--mid) 55%, var(--dark) 100%)" }}>
              <p className="px-6 text-center font-serif text-[11vw] italic text-cream md:text-[3.4vw]">{product.tagline}</p>
            </div>
            <Cap n="03" t="The character" />
          </div>
          <div className="shrink-0" style={{ width: pw(24, 70) }}>
            <div className="relative h-[88%] overflow-hidden rounded-[4px] bg-dark theme-t">
              <p className="absolute inset-x-0 top-[6%] text-center font-serif text-[16vw] italic leading-none text-cream/15 md:text-[6vw]">{product.second}</p>
              <img src={product.img} alt={product.name} className="absolute bottom-[22%] left-1/2 h-[46%] w-auto -translate-x-1/2 drop-shadow-2xl" />
              <div className="absolute bottom-[10%] left-1/2 h-[14%] w-[62%] -translate-x-1/2 rounded-[50%/24%] bg-gradient-to-b from-[#efe6d8] to-[#bba98d]" />
            </div>
            <Cap n="04" t="On the plinth" />
          </div>
          <div className="shrink-0" style={{ width: pw(24, 70) }}>
            <div className="relative grid h-[88%] place-items-center rounded-[4px]" style={{ background: "linear-gradient(#d9c9ad,#cbb894)", backgroundImage: "linear-gradient(rgba(255,255,255,.35) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.35) 2px, transparent 2px)", backgroundSize: "25% 20%" , backgroundColor: "#d3c19f" }}>
              <div className="bg-[#e6d8bd]/90 px-8 py-6 text-center shadow-lg">
                <p className="font-serif text-4xl tracking-[.2em] c-dark theme-t">GRASSE</p>
                <p className="mt-1 font-serif text-sm italic text-ink/60">since 1987</p>
              </div>
            </div>
            <Cap n="05" t="Our house in Provence" />
          </div>
          <div className="relative flex shrink-0 items-center" style={{ width: pw(34, 80) }}>
            <img src={MOODS[2].src} alt={MOODS[2].label} className="absolute right-0 top-0 h-[70%] w-[55%] rounded-[4px] object-cover" />
            <div className="relative">
              <p className="font-display text-[15vw] leading-[.9] text-ink md:text-[5vw]">Wear it</p>
              <p className="font-serif text-[16vw] italic leading-[.9] c-mid theme-t md:text-[5.6vw]">close.</p>
              <a href="#detail" className="mt-6 inline-block rounded-full bg-dark px-6 py-3 font-sans text-[10px] font-bold uppercase tracking-[.2em] text-cream theme-t">Shop {product.name}</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
