import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import { useLang } from "../i18n/context";
import { Reveal } from "./ui/Reveal";
import { SplitTitle } from "./ui/SplitTitle";
import styles from "./Process.module.css";

export function Process() {
  const { t } = useLang();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });

  return (
    <section className="section section--flush" aria-label={t.process.aria}>
      <div className="container">
        <Reveal>
          <div className="eyebrow">{t.process.eyebrow}</div>
        </Reveal>
        <SplitTitle className="title" text={t.process.title} />
        <ol className={styles.line} ref={ref}>
          <motion.i
            className={styles.progress}
            style={{ scaleX: scrollYProgress }}
            aria-hidden="true"
          />
          {t.process.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal className={styles.step} delay={i * 0.1}>
                <small className={styles.index}>{String(i + 1).padStart(2, "0")}</small>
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
