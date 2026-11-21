import { mailto } from "../data/content";
import { useLang } from "../i18n/context";
import { BlueprintK } from "./BlueprintK";
import { MagneticLink } from "./ui/MagneticLink";
import { Reveal } from "./ui/Reveal";
import { SplitTitle } from "./ui/SplitTitle";
import styles from "./Hero.module.css";

export function Hero() {
  const { t } = useLang();
  return (
    <section className={styles.hero} id="topo">
      <div className={`container ${styles.grid}`}>
        <div>
          <SplitTitle
            as="h1"
            className={styles.title}
            text={t.hero.title}
            delay={1}
            onMount
          />
          <Reveal delay={1.6}>
            <p className={styles.lead}>{t.hero.lead}</p>
          </Reveal>
          <Reveal delay={1.8} className={styles.actions}>
            <MagneticLink className="btn" href={mailto(t.subjects.problem)}>
              {t.hero.cta}
            </MagneticLink>
            <MagneticLink className="btn btn--ghost" href="#servicos">
              {t.hero.how}
            </MagneticLink>
          </Reveal>
        </div>
        <BlueprintK />
      </div>
    </section>
  );
}
