import styles from "./WorldMapHero.module.css";

const NODES = [
  { x: 18, y: 42, label: "Southeast Asia" },
  { x: 48, y: 38, label: "Europe / MENA" },
  { x: 72, y: 36, label: "East Africa" },
  { x: 22, y: 58, label: "Oceania" },
  { x: 28, y: 32, label: "South Asia" },
];

type Props = {
  parallaxY: number;
};

export function WorldMapHero({ parallaxY }: Props) {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <svg
        className={styles.svg}
        viewBox="0 0 100 56"
        style={{ transform: `translate3d(0, ${parallaxY * 0.15}px, 0)` }}
      >
        <defs>
          <linearGradient id="wmGrid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(0,180,197,0.35)" />
            <stop offset="100%" stopColor="rgba(21,101,168,0.15)" />
          </linearGradient>
          <filter id="wmGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect width="100" height="56" fill="url(#wmGrid)" opacity="0.25" rx="4" />
        <path
          fill="rgba(15,74,122,0.12)"
          d="M8 38c4-6 10-8 16-6 3 6-2 12-8 14-5-2-8-5-8-8z M38 22c8-4 18-2 22 6-4 8-14 10-22 6-2-4-2-8 0-12z M62 18c10-2 18 4 20 12-6 6-16 4-22-2 1-6 2-10 2-10z M20 48c6 2 12 0 14-4-2-4-8-6-14-4-2 4 0 8 0 8z"
        />
        {NODES.map((n, i) => (
          <g
            key={n.label}
            transform={`translate(${n.x} ${n.y})`}
            className={styles.node}
            style={{ animationDelay: `${i * 0.35}s` }}
          >
            <circle r="2.2" fill="var(--color-accent-cyan)" filter="url(#wmGlow)" />
            <circle
              className={styles.pulse}
              r="2.2"
              fill="none"
              stroke="var(--color-accent-cyan-bright)"
              strokeWidth="0.35"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
