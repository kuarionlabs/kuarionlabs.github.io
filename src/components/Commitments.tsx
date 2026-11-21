import { useLang } from "../i18n/context";
import { Reveal } from "./ui/Reveal";
import { SplitTitle } from "./ui/SplitTitle";
import styles from "./Commitments.module.css";

export function Commitments() {
  const { t } = useLang();
  return (
    <section className="section section--flush" aria-label={t.commitments.aria}>
      <div className="container">
        <Reveal>
          <div className="eyebrow">{t.commitments.eyebrow}</div>
        </Reveal>
        <SplitTitle className="title" text={t.commitments.title} />
        <ul className={styles.chips}>
          {t.commitments.items.map((item, i) => (
            <li key={item}>
              <Reveal className={styles.chip} delay={i * 0.11}>
                {item}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
