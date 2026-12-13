import { motion } from "framer-motion";
import { useProduct } from "../context/ProductContext";

function starPath(points: number, R: number, r: number) {
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = (Math.PI * i) / points - Math.PI / 2;
    d += (i ? "L" : "M") + (500 + rad * Math.cos(a)).toFixed(1) + " " + (500 + rad * Math.sin(a)).toFixed(1);
  }
  return d + "Z";
}
const STAR = starPath(26, 500, 452);
const RING = "WE DISTIL \u00b7 WE MACERATE \u00b7 WE REMEMBER \u00b7 WE WAIT \u00b7 WE DISTIL \u00b7 WE MACERATE \u00b7 WE REMEMBER \u00b7 WE WAIT \u00b7 ";

export default function Sunburst({ size }: { size: number }) {
  const { product } = useProduct();
  const inner = [...product.notes.top, ...product.notes.heart, ...product.notes.base].join(" \u00b7 ").toUpperCase() + " \u00b7 ";
  return (
    <div style={{ width: size, height: size }} className="relative">
      <div className="absolute inset-0 animate-spin-slow">
        <svg viewBox="0 0 1000 1000" className="h-full w-full">
          <motion.path d={STAR} animate={{ fill: product.dark }} transition={{ duration: 0.9 }} />
          <defs>
            <radialGradient id="sbshade" cx="50%" cy="50%" r="50%">
              <stop offset="55%" stopColor="#000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000" stopOpacity=".28" />
            </radialGradient>
            <path id="ringA" d="M500,500 m-388,0 a388,388 0 1,1 776,0 a388,388 0 1,1 -776,0" />
          </defs>
          <path d={STAR} fill="url(#sbshade)" />
          <text fontFamily="Fraunces, serif" fontSize="50" letterSpacing="6" fill="#E9C98B" opacity=".92">
            <textPath href="#ringA" textLength="2420">{RING}</textPath>
          </text>
          <circle cx="500" cy="500" r="330" fill="none" stroke="#E9C98B" strokeOpacity=".35" strokeWidth="1.5" />
          <circle cx="500" cy="500" r="232" fill="none" stroke="#E9C98B" strokeOpacity=".25" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="absolute inset-0 animate-spin-rev">
        <svg viewBox="0 0 1000 1000" className="h-full w-full">
          <defs>
            <path id="ringB" d="M500,500 m-285,0 a285,285 0 1,1 570,0 a285,285 0 1,1 -570,0" />
          </defs>
          <text fontFamily="Manrope, sans-serif" fontSize="17" fontWeight="600" letterSpacing="7" fill="#E9C98B" opacity=".55">
            <textPath href="#ringB" textLength="1770">{inner + inner}</textPath>
          </text>
        </svg>
      </div>
    </div>
  );
}
