import { Play } from "lucide-react";
import { CardGlass } from "../ui/CardGlass";
import { SectionShell } from "../ui/SectionShell";
import styles from "./NursesSection.module.css";

type Nurse = {
  name: string;
  role: string;
  flag: string;
  country: string;
  certs: string[];
  nclex: "Passed" | "Scheduled" | "In prep";
  availability: "Arrival Q3" | "Arrival Q4" | "Documenting";
  video: boolean;
};

const NURSES: Nurse[] = [
  {
    name: "Maria S.",
    role: "ICU RN",
    flag: "🇵🇭",
    country: "Philippines",
    certs: ["BLS", "ACLS"],
    nclex: "Passed",
    availability: "Arrival Q3",
    video: true,
  },
  {
    name: "Asha K.",
    role: "Med-Surg RN",
    flag: "🇰🇪",
    country: "Kenya",
    certs: ["BLS", "TNCC"],
    nclex: "Scheduled",
    availability: "Arrival Q4",
    video: true,
  },
  {
    name: "Priya N.",
    role: "OR RN",
    flag: "🇮🇳",
    country: "India",
    certs: ["BLS", "CNOR (in progress)"],
    nclex: "In prep",
    availability: "Documenting",
    video: false,
  },
];

function NclexBadge({ status }: { status: Nurse["nclex"] }) {
  const tone =
    status === "Passed" ? styles.nclex_ok : status === "Scheduled" ? styles.nclex_mid : styles.nclex_prep;
  return <span className={`${styles.nclex} ${tone}`.trim()}>NCLEX: {status}</span>;
}

export function NursesSection() {
  return (
    <SectionShell
      id="nurses"
      eyebrow="International nurses"
      title="Curated profiles for permanent U.S. placement"
      description="Preview-style marketplace cards — not travel contracts. Every profile is oriented toward long-term hospital employment and immigration-supported relocation."
    >
      <div className={styles.grid}>
        {NURSES.map((n) => (
          <CardGlass key={n.name} className={styles.card} glow={n.nclex === "Passed"}>
            <div className={styles.top}>
              <div className={styles.avatar} aria-hidden="true">
                {n.flag}
              </div>
              <div>
                <p className={styles.name}>{n.name}</p>
                <p className={styles.meta}>
                  {n.role} · {n.country}
                </p>
              </div>
              <span className={styles.badge}>{n.availability}</span>
            </div>
            <ul className={styles.certs}>
              {n.certs.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className={styles.row}>
              <NclexBadge status={n.nclex} />
              {n.video ? (
                <button type="button" className={styles.videoBtn}>
                  <Play size={16} aria-hidden />
                  Intro clip
                </button>
              ) : (
                <span className={styles.videoSoon}>Video onboarding scheduled</span>
              )}
            </div>
          </CardGlass>
        ))}
      </div>
    </SectionShell>
  );
}
