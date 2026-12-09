import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type PointerEvent } from "react";
import { whatsappUrl } from "../data/content";
import { useLang } from "../i18n/context";
import { BlueprintK } from "./BlueprintK";
import { MagneticLink } from "./ui/MagneticLink";
import { Reveal } from "./ui/Reveal";
import { SplitTitle } from "./ui/SplitTitle";
import styles from "./Hero.module.css";

export function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const yPos = ((e.clientY - rect.top) / rect.height) * 100;
    ref.current.style.setProperty("--mx", `${x.toFixed(1)}%`);
    ref.current.style.setProperty("--my", `${yPos.toFixed(1)}%`);
  }

  return (
    <section className={styles.hero} id="topo" ref={ref} onPointerMove={onPointerMove}>
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={styles.gridLines} aria-hidden="true" />

      <motion.div className={`container ${styles.grid}`} style={{ y }}>
        <div>
          <SplitTitle as="h1" className={styles.title} text={t.hero.title} delay={0.18} onMount />
          <Reveal delay={0.42}>
            <p className={styles.lead}>{t.hero.lead}</p>
          </Reveal>
          <Reveal delay={0.55} className={styles.actions}>
            <MagneticLink
              className="btn"
              href={whatsappUrl(t.subjects.problem)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.hero.cta}
            </MagneticLink>
            <a className={styles.secondary} href="#projetos">
              {t.hero.how}
            </a>
          </Reveal>
        </div>
        <BlueprintK />
      </motion.div>
    </section>
  );
}
