import type { ReactNode } from "react";
import styles from "./SectionShell.module.css";

type Props = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  variant?: "light" | "muted";
};

export function SectionShell({ id, eyebrow, title, description, children, variant = "light" }: Props) {
  const titleId = `${id}-heading`;
  return (
    <section
      id={id}
      className={`${styles.section} ${variant === "muted" ? styles.section_muted : ""}`.trim()}
      aria-labelledby={titleId}
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {description ? <p className={styles.desc}>{description}</p> : null}
          <div className={styles.divider} aria-hidden="true" />
        </header>
        {children}
      </div>
    </section>
  );
}
