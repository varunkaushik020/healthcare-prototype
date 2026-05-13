import { useId } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { LANG_LABELS, type LangCode } from "../../i18n/strings";
import { CardGlass } from "../ui/CardGlass";
import { SectionShell } from "../ui/SectionShell";
import styles from "./LanguageSection.module.css";

const LANGS: LangCode[] = ["en", "tl", "sw"];

export function LanguageSection() {
  const { lang, setLang, langAnnouncement } = useLanguage();
  const announceId = useId();

  return (
    <SectionShell
      id="languages"
      eyebrow="Multi-language"
      title="Inclusive experiences for nurses and hospital partners"
      description="Edgemont supports multilingual touchpoints across screening, education, and deployment communications — starting with English, Tagalog, and Kiswahili."
      variant="muted"
    >
      <div className={styles.row}>
        <CardGlass className={styles.card}>
          <p className={styles.label} id={`${announceId}-label`}>
            Preferred interface language
          </p>
          <div className={styles.selector} role="group" aria-labelledby={`${announceId}-label`}>
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                className={`${styles.langBtn} ${lang === code ? styles.langBtnActive : ""}`.trim()}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {LANG_LABELS[code]}
              </button>
            ))}
          </div>
          <p className={styles.hint}>
            Marketing copy can be localized end-to-end in production; this demo updates key hero messaging and
            announces changes for screen readers.
          </p>
        </CardGlass>
        <div className={styles.art} aria-hidden="true">
          <div className={styles.globe} />
          <div className={styles.ring} />
        </div>
      </div>
      <p id={`${announceId}-live`} className="sr-only" aria-live="polite">
        {langAnnouncement}
      </p>
    </SectionShell>
  );
}
