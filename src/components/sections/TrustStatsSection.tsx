import { useInView } from "../../hooks/useInView";
import { useAnimatedCounter } from "../../hooks/useAnimatedCounter";
import { SectionShell } from "../ui/SectionShell";
import styles from "./TrustStatsSection.module.css";

const STATS = [
  { label: "U.S. hospital partners", value: 120, suffix: "+" },
  { label: "International nurses deployed", value: 4800, suffix: "+" },
  { label: "Countries represented", value: 32, suffix: "" },
  { label: "Visa petition success (rolling)", value: 97, suffix: "%" },
] as const;

function StatItem({
  label,
  value,
  suffix,
  active,
}: {
  label: string;
  value: number;
  suffix: string;
  active: boolean;
}) {
  const n = useAnimatedCounter(value, active);
  return (
    <div className={styles.stat}>
      <p className={styles.statValue} aria-live="polite">
        {n}
        {suffix}
      </p>
      <p className={styles.statLabel}>{label}</p>
    </div>
  );
}

export function TrustStatsSection() {
  const [ref, inView] = useInView();

  return (
    <SectionShell
      id="trust"
      eyebrow="Trust metrics"
      title="Built for reliability at hospital scale"
      description="Transparent pipeline metrics help executives and workforce leaders evaluate international staffing with confidence."
    >
      <div ref={ref} className={styles.grid} role="list">
        {STATS.map((s) => (
          <div key={s.label} className={styles.card} role="listitem">
            <StatItem label={s.label} value={s.value} suffix={s.suffix} active={inView} />
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
