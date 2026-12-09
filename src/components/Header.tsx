import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Fragment, useState } from "react";
import { whatsappUrl } from "../data/content";
import { useLang } from "../i18n/context";
import type { Lang } from "../i18n/copy";
import { EASE } from "../lib/motion";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

const LANGS: readonly { code: Lang; label: string }[] = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
];

/** Menu flutuante minimalista que integra sobre o Hero e ganha vidro fosco ao rolar. */
export function Header() {
  const { lang, setLang, t } = useLang();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > previous && y > 260);
  });

  return (
    <motion.header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <div className={`container ${styles.row}`}>
        <a className={styles.brand} href="#topo" aria-label={t.header.brandLabel}>
          <Logo className={styles.logo} color="#F4F3EF" />
          kuarion labs
        </a>

        <nav className={styles.nav} aria-label={t.header.navLabel}>
          <a className={styles.navLink} href="#projetos">
            {t.projects.eyebrow}
          </a>
          <a className={styles.navLink} href="#servicos">
            {t.services.aria}
          </a>
          <a className={styles.navLink} href="#processo">
            {t.process.aria}
          </a>
        </nav>

        <div className={styles.actions}>
          <div className={styles.lang} role="group" aria-label={t.header.switchLabel}>
            {LANGS.map(({ code, label }, i) => (
              <Fragment key={code}>
                {i > 0 && (
                  <span className={styles.sep} aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  type="button"
                  className={styles.langBtn}
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                >
                  {label}
                </button>
              </Fragment>
            ))}
          </div>
          <a
            className={styles.contact}
            href={whatsappUrl(t.subjects.problem)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.header.contact}
          </a>
        </div>
      </div>
    </motion.header>
  );
}
