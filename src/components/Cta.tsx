import { whatsappUrl } from "../data/content";
import { useLang } from "../i18n/context";
import { MagneticLink } from "./ui/MagneticLink";
import { Reveal } from "./ui/Reveal";
import styles from "./Cta.module.css";

export function Cta() {
  const { t } = useLang();
  return (
    <section className={styles.cta} id="contato" aria-label={t.cta.aria}>
      <div className={`container ${styles.grid}`}>
        <Reveal>
          <h2 className={styles.heading}>
            <span className={styles.bold}>{t.cta.titleBold}</span>
            <span className={styles.accent}>{t.cta.titleAccent}</span>
          </h2>
          <p className={styles.lead}>{t.cta.note}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <MagneticLink
            className={`btn ${styles.button}`}
            href={whatsappUrl(t.subjects.problem)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.cta.button}
          </MagneticLink>
        </Reveal>
      </div>
    </section>
  );
}
