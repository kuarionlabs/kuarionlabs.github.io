import { useId, useState } from "react";
import { useLang } from "../i18n/context";
import { Reveal } from "./ui/Reveal";
import styles from "./Commitments.module.css";

export function Commitments() {
  const { t } = useLang();
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={styles.section} aria-label={t.commitments.aria}>
      <div className={`container ${styles.grid}`}>
        <Reveal>
          <h2 className={styles.heading}>
            <span className={styles.bold}>{t.commitments.titleBold}</span>
            <span className={styles.accent}>{t.commitments.titleAccent}</span>
          </h2>
          <p className={styles.sub}>{t.commitments.subtitle}</p>
        </Reveal>

        <ul className={styles.list}>
          {t.commitments.items.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `${baseId}-${i}`;
            return (
              <li key={item.title} className={styles.entry}>
                <Reveal delay={i * 0.06}>
                  <button
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                  >
                    <span>{item.title}</span>
                    <span
                      className={`${styles.mark} ${isOpen ? styles.markOpen : ""}`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  <div
                    id={panelId}
                    className={`${styles.panel} ${isOpen ? styles.panelOpen : ""}`}
                  >
                    <div className={styles.panelInner}>
                      <p className={styles.detail}>{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
