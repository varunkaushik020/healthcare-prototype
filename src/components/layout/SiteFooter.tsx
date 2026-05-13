import { Link } from "react-router-dom";
import styles from "./SiteFooter.module.css";

const FOOTER_LINKS = [
  { to: "/how-it-works", label: "How it works" },
  { to: "/international-nurses", label: "International nurses" },
  { to: "/hospital-portal", label: "Hospital portal" },
  { to: "/compliance", label: "Compliance & security" },
  { to: "/languages", label: "Languages" },
  { to: "/mobile-app", label: "Mobile app" },
  { to: "/testimonials", label: "Client stories" },
  { to: "/hire", label: "Hire nurses" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div>
            <p className={styles.brand}>Edgemont Healthcare Staffing</p>
            <p className={styles.tagline}>
              International nurse deployment for U.S. acute care — not travel staffing.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className={styles.links}>
              {FOOTER_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className={styles.divider} aria-hidden="true" />
        <div className={styles.bottom}>
          <p>© {year} Edgemont Healthcare Staffing. All rights reserved.</p>
          <p className={styles.note}>
            HIPAA-aligned workflows described at a high level; formal BAAs and legal review apply for
            production deployments.
          </p>
        </div>
      </div>
    </footer>
  );
}
