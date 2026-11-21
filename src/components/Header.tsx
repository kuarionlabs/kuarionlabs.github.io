import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { mailto } from "../data/content";
import { useLang } from "../i18n/context";
import type { Lang } from "../i18n/copy";
import { EASE } from "../lib/motion";
import { Logo } from "./Logo";
import { MagneticLink } from "./ui/MagneticLink";
import styles from "./Header.module.css";

const LANGS: readonly { code: Lang; label: string }[] = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
];

/** Menu fixo que some ao rolar para baixo e volta ao rolar para cima. */
export function Header() {
  const { lang, setLang, t } = useLang();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(y > previous && y > 240);
  });

  return (
    <motion.header
      className={styles.header}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <div className={`container ${styles.row}`}>
        <a className={styles.brand} href="#topo" aria-label={t.header.brandLabel}>
          <Logo className={styles.logo} color="#F2F1EE" />
          kuarion labs
        </a>
        <div className={styles.actions}>
          <div className={styles.lang} role="group" aria-label={t.header.switchLabel}>
            {LANGS.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                className={styles.langBtn}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {label}
              </button>
            ))}
          </div>
          <MagneticLink className="btn btn--small" href={mailto(t.subjects.problem)}>
            {t.header.contact}
          </MagneticLink>
        </div>
      </div>
    </motion.header>
  );
}
