import { mailto } from "../data/content";
import { useLang } from "../i18n/context";
import { MagneticLink } from "./ui/MagneticLink";
import { Reveal } from "./ui/Reveal";
import styles from "./Courses.module.css";

export function Courses() {
  const { t } = useLang();
  return (
    <section className="section section--flush" aria-label={t.courses.aria}>
      <div className="container">
        <Reveal className={styles.box}>
          <div>
            <span className={styles.pill}>{t.courses.pill}</span>
            <h2 className={styles.title}>{t.courses.title}</h2>
          </div>
          <MagneticLink className="btn" href={mailto(t.subjects.waitlist)}>
            {t.courses.button}
          </MagneticLink>
        </Reveal>
      </div>
    </section>
  );
}
