import { SectionShell } from "../ui/SectionShell";
import styles from "./DashboardPreviewSection.module.css";

export function DashboardPreviewSection() {
  return (
    <SectionShell
      id="portal"
      eyebrow="Hospital portal"
      title="Operate international hiring like a healthcare SaaS platform"
      description="A unified workspace for workforce, legal, and clinical stakeholders — from first match to first shift."
      variant="muted"
    >
      <div className={styles.shell} role="img" aria-label="Preview of hospital staffing dashboard interface">
        <div className={styles.chrome}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.url}>portal.edgemont.health</span>
        </div>
        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <p className={styles.navItemActive}>Pipeline</p>
            <p className={styles.navItem}>Credentials</p>
            <p className={styles.navItem}>Immigration</p>
            <p className={styles.navItem}>Finance</p>
          </aside>
          <main className={styles.main}>
            <header className={styles.mainHeader}>
              <div>
                <p className={styles.title}>Candidate tracking</p>
                <p className={styles.subtitle}>Permanent placement queue · International</p>
              </div>
              <div className={styles.pills}>
                <span className={styles.pill}>Interview</span>
                <span className={styles.pillMuted}>Offer</span>
              </div>
            </header>
            <div className={styles.kanban}>
              <div className={styles.col}>
                <p className={styles.colTitle}>Screening</p>
                <div className={styles.card}>RN · ICU · Manila</div>
                <div className={styles.card}>RN · Med-Surg · Nairobi</div>
              </div>
              <div className={styles.col}>
                <p className={styles.colTitle}>Interviews</p>
                <div className={styles.cardStrong}>OR RN · Credential packet 92%</div>
              </div>
              <div className={styles.col}>
                <p className={styles.colTitle}>Credentialing</p>
                <div className={styles.card}>PSV complete</div>
              </div>
            </div>
            <div className={styles.bottom}>
              <div className={styles.panel}>
                <p className={styles.panelTitle}>Timesheets</p>
                <div className={styles.spark} aria-hidden="true" />
                <p className={styles.panelHint}>Payroll-ready hours by unit</p>
              </div>
              <div className={styles.panel}>
                <p className={styles.panelTitle}>Invoices</p>
                <div className={styles.bars} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <p className={styles.panelHint}>Facility-level billing visibility</p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </SectionShell>
  );
}
