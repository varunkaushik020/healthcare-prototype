import { useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";
import styles from "./FinalCtaSection.module.css";

export function FinalCtaSection() {
  const navigate = useNavigate();

  return (
    <section id="final-cta" className={styles.section} aria-labelledby="final-cta-heading">
      <div className={styles.inner}>
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.card}>
          <p className={styles.eyebrow}>Enterprise workforce</p>
          <h2 id="final-cta-heading" className={styles.title}>
            Build Your International Nursing Workforce
          </h2>
          <p className={styles.sub}>
            Partner with Edgemont for permanent placement — structured immigration, hospital-grade credentialing, and a
            deployment experience that protects your brand.
          </p>
          <div className={styles.ctas}>
            <Button onClick={() => navigate("/hospital-portal")}>Book a hospital briefing</Button>
            <Button variant="secondary" onClick={() => navigate("/international-nurses")}>
              Start nurse application
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
