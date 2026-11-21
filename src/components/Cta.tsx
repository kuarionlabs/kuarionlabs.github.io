import { CONTACT, mailto } from "../data/content";
import { useLang } from "../i18n/context";
import { MagneticLink } from "./ui/MagneticLink";
import { SplitTitle } from "./ui/SplitTitle";
import styles from "./Cta.module.css";

export function Cta() {
  const { t } = useLang();
  return (
    <section className={`section ${styles.cta}`} id="contato" aria-label={t.cta.aria}>
      <div className="container">
        <SplitTitle className={styles.title} text={t.cta.title} />
        <MagneticLink className={`btn ${styles.button}`} href={mailto(t.subjects.problem)}>
          {t.cta.button}
        </MagneticLink>
        <p className={styles.note}>
          {t.cta.note} <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
      </div>
    </section>
  );
}
