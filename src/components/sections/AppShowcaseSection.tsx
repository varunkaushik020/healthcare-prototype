import { MessageSquare, Plane } from "lucide-react";
import { SectionShell } from "../ui/SectionShell";
import styles from "./AppShowcaseSection.module.css";

export function AppShowcaseSection() {
  return (
    <SectionShell
      id="apps"
      eyebrow="Mobile"
      title="iOS & Android apps for deployment continuity"
      description="Secure messaging, milestone tracking, and document status — built for international candidates and hospital coordinators."
    >
      <div className={styles.stage}>
        <div className={styles.phone} data-os="ios">
          <div className={styles.notch} aria-hidden="true" />
          <div className={styles.screen}>
            <header className={styles.screenHeader}>
              <span className={styles.pill} />
              <p className={styles.screenTitle}>Deployment</p>
            </header>
            <div className={styles.thread}>
              <div className={styles.bubble}>Hospital: Credential packet approved</div>
              <div className={styles.bubbleOut}>Candidate: Confirmed arrival window</div>
            </div>
            <div className={styles.composer}>
              <MessageSquare size={16} aria-hidden />
              <span>Message</span>
            </div>
          </div>
        </div>

        <div className={styles.phone} data-os="android">
          <div className={styles.androidBar} aria-hidden="true" />
          <div className={styles.screen}>
            <header className={styles.screenHeader}>
              <Plane size={16} aria-hidden />
              <p className={styles.screenTitle}>Milestones</p>
            </header>
            <ul className={styles.list}>
              <li>Consulate appointment scheduled</li>
              <li>Medical clearance uploaded</li>
              <li>Unit orientation invite sent</li>
            </ul>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
