export default function Petal({ color, size = 40, className = "" }: { color: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className}>
      <path d="M20 2 C31 10 33 24 20 38 C7 24 9 10 20 2 Z" fill={color} />
      <path d="M20 5 L20 36" stroke="rgba(0,0,0,.18)" strokeWidth="1" />
    </svg>
  );
}
