import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import { useLang } from "../i18n/context";
import { Reveal } from "./ui/Reveal";
import styles from "./Process.module.css";

export function Process() {
  const { t } = useLang();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });

  return (
    <section className={styles.section} id="processo" aria-label={t.process.aria}>
      <div className="container">
        <div className={styles.top}>
          <Reveal>
            <h2 className={styles.heading}>
              <span className={styles.bold}>{t.process.titleBold}</span>{" "}
              <span className={styles.accent}>{t.process.titleAccent}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className={styles.sub}>{t.process.subtitle}</p>
          </Reveal>
        </div>

        <ol className={styles.list} ref={ref}>
          <motion.i
            className={styles.progress}
            style={{ scaleX: scrollYProgress }}
            aria-hidden="true"
          />
          {t.process.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal className={styles.row} delay={i * 0.08}>
                <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.name}>{step.title}</h3>
                <p className={styles.text}>{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
