import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PRIMARY_NAV } from "../../nav";
import { CardGlass } from "../ui/CardGlass";
import { SectionShell } from "../ui/SectionShell";
import styles from "./HomeExploreSection.module.css";

const BLURBS = {
  "/how-it-works": "Recruit through deployment in one transparent enterprise workflow.",
  "/international-nurses": "Profiles, NCLEX status, credentials, and availability at a glance.",
  "/hospital-portal": "Pipeline, interviews, credentials, timesheets, and invoices in one workspace.",
  "/compliance": "HIPAA-minded controls, secure documents, and attorney-aligned timelines.",
  "/languages": "English, Tagalog, and Kiswahili touchpoints for inclusive communication.",
  "/mobile-app": "iOS & Android experiences for milestones and secure messaging.",
  "/testimonials": "What hospitals, nurses, and executives say about partnership quality.",
} as const satisfies Record<(typeof PRIMARY_NAV)[number]["to"], string>;

export function HomeExploreSection() {
  return (
    <SectionShell
      id="explore"
      eyebrow="Explore"
      title="Every program area, on its own page"
      description="Open any topic below for a focused reading experience — less scrolling on the homepage, faster scanning for busy hospital leaders."
    >
      <ul className={styles.grid}>
        {PRIMARY_NAV.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className={styles.cardLink}>
              <CardGlass className={styles.card} glow>
                <div className={styles.cardTop}>
                  <h3 className={styles.cardTitle}>{item.label}</h3>
                  <ArrowRight className={styles.arrow} size={20} aria-hidden />
                </div>
                <p className={styles.cardBody}>{BLURBS[item.to]}</p>
                <span className={styles.cta}>View page</span>
              </CardGlass>
            </Link>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
