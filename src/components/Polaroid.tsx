import { motion, type MotionStyle } from "framer-motion";

export default function Polaroid({ src, label, className = "", style, rotate = 0 }: { src: string; label: string; className?: string; style?: MotionStyle; rotate?: number }) {
  return (
    <motion.figure style={{ rotate, ...style }} className={"absolute rounded-[3px] bg-white p-1.5 pb-5 shadow-[0_18px_40px_-14px_rgba(40,20,10,.45)] " + className}>
      <img src={src} alt={label} className="aspect-square w-full object-cover" draggable={false} />
      <figcaption className="mt-1 font-sans text-[8px] font-semibold uppercase tracking-[.18em] text-ink/60 md:text-[9px]">{label}</figcaption>
    </motion.figure>
  );
}
