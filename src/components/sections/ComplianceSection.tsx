import { FileLock2, Scale, Shield, Users } from "lucide-react";
import { CardGlass } from "../ui/CardGlass";
import { SectionShell } from "../ui/SectionShell";
import styles from "./ComplianceSection.module.css";

const MILESTONES = [
  { label: "Data classification", state: "done" as const },
  { label: "Encrypted document vault", state: "done" as const },
  { label: "Attorney collaboration space", state: "active" as const },
  { label: "Hospital audit export", state: "next" as const },
];

export function ComplianceSection() {
  return (
    <SectionShell
      id="compliance"
      eyebrow="Immigration & compliance"
      title="Security-first workflows for regulated healthcare environments"
      description="HIPAA-aligned handling is described at a high level; your legal team defines BAAs, retention, and scope. Edgemont emphasizes least-privilege access and defensible documentation."
    >
      <div className={styles.grid}>
        <CardGlass className={styles.panel} glow>
          <div className={styles.icons}>
            <Shield size={22} aria-hidden />
            <FileLock2 size={22} aria-hidden />
          </div>
          <h3 className={styles.h3}>HIPAA-ready posture</h3>
          <p className={styles.p}>
            Role-based access, audit trails, and encrypted storage patterns designed for workforce and clinical
            operations teams.
          </p>
        </CardGlass>
        <CardGlass className={styles.panel}>
          <div className={styles.icons}>
            <Scale size={22} aria-hidden />
            <Users size={22} aria-hidden />
          </div>
          <h3 className={styles.h3}>Attorney portal alignment</h3>
          <p className={styles.p}>
            Structured evidence packets for petitions, consular preparation, and hospital legal review — with clear
            ownership at every milestone.
          </p>
        </CardGlass>
        <div className={styles.timeline}>
          <p className={styles.timelineTitle}>Compliance timeline</p>
          <ol className={styles.steps}>
            {MILESTONES.map((m, i) => (
              <li key={m.label} className={styles.step}>
                <span className={styles.stepIndex}>{i + 1}</span>
                <div>
                  <p className={styles.stepLabel}>{m.label}</p>
                  <p className={styles.stepState}>
                    {m.state === "done" ? "Complete" : m.state === "active" ? "In flight" : "Queued"}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionShell>
  );
}
