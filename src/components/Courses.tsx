import { whatsappUrl } from "../data/content";
import { useLang } from "../i18n/context";
import { MagneticLink } from "./ui/MagneticLink";
import { Reveal } from "./ui/Reveal";
import styles from "./Courses.module.css";

export function Courses() {
  const { t } = useLang();
  return (
    <section className={styles.section} aria-label={t.courses.aria}>
      <div className="container">
        <Reveal className={styles.row}>
          <div>
            <span className={styles.tag}>{t.courses.pill}</span>
            <h2 className={styles.title}>
              <span className={styles.bold}>{t.courses.titleBold}</span>{" "}
              <span className={styles.accent}>{t.courses.titleAccent}</span>
            </h2>
          </div>
          <MagneticLink
            className="btn"
            href={whatsappUrl(t.subjects.waitlist)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.courses.button}
          </MagneticLink>
        </Reveal>
      </div>
    </section>
  );
}
