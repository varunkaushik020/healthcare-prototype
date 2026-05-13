import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { CardGlass } from "../ui/CardGlass";
import { SectionShell } from "../ui/SectionShell";
import styles from "./TestimonialsSection.module.css";

type QuoteItem = {
  quote: string;
  name: string;
  title: string;
  org: string;
  kind: "Hospital" | "Nurse" | "Executive";
};

const ITEMS: QuoteItem[] = [
  {
    kind: "Hospital",
    quote:
      "Edgemont runs international nursing like an enterprise program — clear stages, defensible documentation, and a partner mindset with our legal team.",
    name: "Chief Nursing Officer",
    title: "Academic Medical Center",
    org: "Midwest, USA",
  },
  {
    kind: "Nurse",
    quote:
      "I always knew what was next — NCLEX prep, consulate prep, and hospital onboarding. It never felt like travel staffing; it felt like a real relocation path.",
    name: "RN Candidate",
    title: "ICU specialty",
    org: "Southeast Asia",
  },
  {
    kind: "Executive",
    quote:
      "We reduced time-to-fill for hard ICU roles while keeping compliance centralized. The portal preview mirrors how our teams actually work.",
    name: "VP Workforce",
    title: "Health System Operations",
    org: "Sunbelt, USA",
  },
];

export function TestimonialsSection() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  const prev = useCallback(() => {
    setIndex((i) => (i === 0 ? ITEMS.length - 1 : i - 1));
  }, []);

  const next = useCallback(() => {
    setIndex((i) => (i === ITEMS.length - 1 ? 0 : i + 1));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const item = ITEMS[index]!;

  return (
    <SectionShell
      id="testimonials"
      eyebrow="Testimonials"
      title="Voices from hospitals, nurses, and executives"
      description="A single carousel keeps scanning fast — navigate with controls or arrow keys when focused on the page."
      variant="muted"
    >
      <div
        className={styles.carousel}
        role="region"
        aria-roledescription="carousel"
        aria-labelledby="testimonials-heading"
      >
        <CardGlass className={styles.slide} glow>
          <Quote className={styles.quoteIcon} aria-hidden size={28} />
          <p className={styles.kind}>{item.kind}</p>
          <p className={styles.quote}>{item.quote}</p>
          <div className={styles.byline}>
            <p className={styles.name}>{item.name}</p>
            <p className={styles.meta}>
              {item.title} · {item.org}
            </p>
          </div>
        </CardGlass>

        <div className={styles.controls}>
          <button type="button" className={styles.navBtn} onClick={prev} aria-label="Previous testimonial">
            <ChevronLeft size={22} aria-hidden />
          </button>
          <div className={styles.dots} role="tablist" aria-label="Testimonial slides">
            {ITEMS.map((_, i) => (
              <button
                key={String(i)}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={`${styles.dot} ${i === index ? styles.dotActive : ""}`.trim()}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button type="button" className={styles.navBtn} onClick={next} aria-label="Next testimonial">
            <ChevronRight size={22} aria-hidden />
          </button>
        </div>

        <p className="sr-only" aria-live={reduced ? "off" : "polite"}>
          Showing testimonial {index + 1} of {ITEMS.length}: {item.kind}. {item.quote}
        </p>
      </div>
    </SectionShell>
  );
}
