import { Fragment } from "react";
import { useLang } from "../i18n/context";
import { Reveal } from "./ui/Reveal";
import styles from "./Services.module.css";

function StripTrack({ items }: { items: readonly string[] }) {
  return (
    <div className={styles.track}>
      {items.map((label) => (
        <Fragment key={label}>
          <span className={styles.word}>{label}</span>
          <span className={styles.slash} aria-hidden="true">
            /
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export function Services() {
  const { t } = useLang();
  return (
    <section className={styles.band} id="servicos" aria-label={t.services.aria}>
      <div className="container">
        <Reveal>
          <div className={styles.eyebrow}>{t.services.eyebrow}</div>
        </Reveal>
      </div>

      <div className={styles.marquee} aria-hidden="true">
        <StripTrack items={t.services.strip} />
        <StripTrack items={t.services.strip} />
      </div>

      <div className="container">
        <div className={styles.grid}>
          {t.services.items.map((service, i) => (
            <Reveal key={service.id} className={styles.item} delay={i * 0.09}>
              <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.name}>{service.title}</h3>
              <p className={styles.text}>{service.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
