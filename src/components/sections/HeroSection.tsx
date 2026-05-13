import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { useParallaxLayers } from "../../hooks/useParallaxLayers";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { Button } from "../ui/Button";
import { CardGlass } from "../ui/CardGlass";
import { WorldMapHero } from "./WorldMapHero";
import styles from "./HeroSection.module.css";

const floatVariants = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection() {
  const { heroSub } = useLanguage();
  const navigate = useNavigate();
  const { wrapRef, offsets } = useParallaxLayers();
  const reduced = useReducedMotion();

  return (
    <section id="hero" className={styles.hero} ref={wrapRef} aria-labelledby="hero-heading">
      <div
        className={styles.layerBg}
        style={{ transform: `translate3d(0, ${offsets.bg}px, 0) scale(1.02)` }}
        aria-hidden="true"
      />
      <div
        className={styles.layerGlow}
        style={{ transform: `translate3d(0, ${offsets.mid * 0.6}px, 0)` }}
        aria-hidden="true"
      />
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <motion.p
              className={styles.kicker}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              International placement · U.S. hospitals
            </motion.p>
            <motion.h1
              id="hero-heading"
              className={styles.title}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
            >
              Connecting World-Class International Nurses with U.S. Hospitals
            </motion.h1>
            <motion.p
              className={styles.sub}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
            >
              {heroSub}
            </motion.p>
            <motion.div
              className={styles.ctas}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
            >
              <Button onClick={() => navigate("/hire")}>Hire nurses</Button>
              <Button variant="secondary" onClick={() => navigate("/international-nurses")}>
                Apply as nurse
              </Button>
            </motion.div>
            <ul className={styles.badges} aria-label="Highlights">
              <li>
                <CardGlass className={styles.badgeCard} glow>
                  <ShieldCheck size={18} aria-hidden />
                  <span>Compliance-first operations</span>
                </CardGlass>
              </li>
              <li>
                <CardGlass className={styles.badgeCard}>
                  <Stethoscope size={18} aria-hidden />
                  <span>NCLEX-ready pipeline</span>
                </CardGlass>
              </li>
              <li>
                <CardGlass className={styles.badgeCard}>
                  <Sparkles size={18} aria-hidden />
                  <span>Hospital-grade deployment</span>
                </CardGlass>
              </li>
            </ul>
          </div>

          <div className={styles.visual} style={{ transform: `translate3d(0, ${offsets.fg * -0.35}px, 0)` }}>
            <motion.div
              className={styles.floatUi}
              custom={0}
              variants={floatVariants}
              initial="hidden"
              animate="show"
            >
              <span className={styles.chip}>Live pipeline</span>
              <span className={styles.chipMuted}>Credentialing</span>
            </motion.div>
            <motion.div
              className={styles.floatUiRight}
              custom={1}
              variants={floatVariants}
              initial="hidden"
              animate="show"
            >
              <span className={styles.chipAccent}>Visa readiness</span>
            </motion.div>
            <WorldMapHero parallaxY={offsets.mid} />
            <motion.div
              className={styles.floatCard}
              custom={2}
              variants={floatVariants}
              initial="hidden"
              animate="show"
            >
              <CardGlass className={styles.metricCard} glow>
                <p className={styles.metricLabel}>Deployment window</p>
                <p className={styles.metricValue}>Orchestrated</p>
                <p className={styles.metricHint}>Attorney + hospital workflows aligned</p>
              </CardGlass>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
