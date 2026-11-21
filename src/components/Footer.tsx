import { CONTACT } from "../data/content";
import { useLang } from "../i18n/context";
import styles from "./Footer.module.css";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.row}`}>
        <span>
          © {new Date().getFullYear()} Kuarion Labs · {t.footer}
        </span>
        <span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          {" · "}
          <a href={CONTACT.instagram} rel="noopener noreferrer" target="_blank">
            @kuarionlabs
          </a>
        </span>
      </div>
    </footer>
  );
}
