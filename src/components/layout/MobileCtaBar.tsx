import { useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";
import styles from "./MobileCtaBar.module.css";

export function MobileCtaBar() {
  const navigate = useNavigate();

  return (
    <div className={styles.wrap} role="region" aria-label="Primary actions">
      <Button variant="secondary" className={styles.btn} onClick={() => navigate("/international-nurses")}>
        Apply as nurse
      </Button>
      <Button className={styles.btn} onClick={() => navigate("/hire")}>
        Hire nurses
      </Button>
    </div>
  );
}
