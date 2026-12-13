import { motion, type MotionValue } from "framer-motion";
import type { ReactNode } from "react";

export type Panel = { key: string; node: ReactNode; caption?: string; onClick?: () => void; label?: string };

export default function Cylinder({ panels, R, P, ph, rot, auto, gap = 0.94 }: { panels: Panel[]; R: number; P: number; ph: number; rot?: MotionValue<number>; auto?: boolean; gap?: number }) {
  const N = panels.length;
  const step = 360 / N;
  const pw = 2 * R * Math.tan(Math.PI / N) * gap;
  return (
    <div className="absolute inset-0" style={{ perspective: P, perspectiveOrigin: "50% 50%" }}>
      <motion.div style={rot ? { rotateY: rot, transformStyle: "preserve-3d" } : { transformStyle: "preserve-3d" }} className={"absolute left-1/2 top-1/2 " + (auto ? "ring-spin" : "")}>
        {panels.map((pn, i) => (
          <div key={pn.key} className="absolute" style={{ width: pw, height: ph, left: -pw / 2, top: -ph / 2, transform: "rotateY(" + i * step + "deg) translateZ(" + -R + "px)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
            {pn.onClick ? (
              <button type="button" aria-label={pn.label} onClick={pn.onClick} className="block h-full w-full overflow-hidden rounded-[6px] text-left">{pn.node}</button>
            ) : (
              <div className="h-full w-full overflow-hidden rounded-[6px]">{pn.node}</div>
            )}
            {pn.caption && <p className="mt-[6%] whitespace-nowrap text-center font-serif italic text-ink/80" style={{ fontSize: Math.max(14, pw * 0.11) }}>{pn.caption}</p>}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
