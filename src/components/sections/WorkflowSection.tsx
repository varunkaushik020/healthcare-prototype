import { ArrowRight } from "lucide-react";
import { CardGlass } from "../ui/CardGlass";
import { SectionShell } from "../ui/SectionShell";
import styles from "./WorkflowSection.module.css";

const STEPS = [
  {
    title: "Recruit",
    body: "Clinical sourcing across vetted markets with specialty alignment to your units.",
  },
  {
    title: "Verify",
    body: "Primary source verification, employment history, and reference rigor for hospital standards.",
  },
  {
    title: "Credential",
    body: "NCLEX readiness, English proficiency, and compact-ready documentation packages.",
  },
  {
    title: "Immigration",
    body: "Attorney-coordinated petitions, consular prep, and transparent milestone tracking.",
  },
  {
    title: "Deployment",
    body: "Orientation scheduling, payroll alignment, and post-arrival clinical onboarding.",
  },
] as const;

export function WorkflowSection() {
  return (
    <SectionShell
      id="workflow"
      eyebrow="How it works"
      title="A single enterprise workflow from recruit to bedside"
      description="Interactive timeline for international placement — engineered for hospital compliance teams and transparent for candidates."
      variant="muted"
    >
      <div className={styles.track} role="list">
        {STEPS.map((step, idx) => (
          <div key={step.title} className={styles.step} role="listitem">
            <CardGlass className={styles.card} glow={idx === 2}>
              <span className={styles.stepIndex}>Step {idx + 1}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepBody}>{step.body}</p>
              {idx < STEPS.length - 1 ? (
                <span className={styles.chevron} aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
              ) : null}
            </CardGlass>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
