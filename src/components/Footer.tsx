import { CONTACT, whatsappUrl } from "../data/content";
import { useLang } from "../i18n/context";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div>
            <a className={styles.brand} href="#topo" aria-label={t.header.brandLabel}>
              <Logo className={styles.logo} color="#F4F3EF" />
              kuarion labs
            </a>
            <p className={styles.description}>{t.footer.description}</p>
          </div>

          <div>
            <h3 className={styles.colTitle}>{t.footer.navTitle}</h3>
            <ul className={styles.list}>
              <li>
                <a href="#topo">{t.footer.home}</a>
              </li>
              <li>
                <a href="#projetos">{t.footer.projects}</a>
              </li>
              <li>
                <a href="#servicos">{t.footer.services}</a>
              </li>
              <li>
                <a href="#processo">{t.footer.process}</a>
              </li>
              <li>
                <a href="#contato">{t.footer.contact}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>{t.footer.serviceTitle}</h3>
            <ul className={styles.list}>
              <li>{t.footer.serviceLine1}</li>
              <li>{t.footer.serviceLine2}</li>
              <li className={styles.hours}>{t.footer.serviceLine3}</li>
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>{t.footer.contactTitle}</h3>
            <ul className={styles.list}>
              <li>
                <a
                  className={styles.contactLink}
                  href={whatsappUrl(t.subjects.problem)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    className={styles.icon}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  {CONTACT.whatsappDisplay}
                </a>
              </li>
              <li>
                <a className={styles.contactLink} href={`mailto:${CONTACT.email}`}>
                  <svg
                    className={styles.icon}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  className={styles.contactLink}
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    className={styles.icon}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  @kuarionlabs
                </a>
              </li>
              <li>
                <a
                  className={styles.contactLink}
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    className={styles.icon}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.rights}>
            © {year} {t.footer.rights}
          </p>
          <div className={styles.credit}>
            <p className={styles.made}>
              {t.footer.madeBefore}{" "}
              <span className={styles.heart} aria-hidden="true">
                ♥
              </span>{" "}
              {t.footer.madeAfter}{" "}
              <a href="https://kuarionlabs.com/" target="_blank" rel="noopener noreferrer">
                Kuarion Labs
              </a>
            </p>
            <div className={styles.creditLinks}>
              <a href="https://kuarionlabs.com/" target="_blank" rel="noopener noreferrer">
                kuarionlabs.com
              </a>
              <span aria-hidden="true">·</span>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
                @kuarionlabs
              </a>
              <span aria-hidden="true">·</span>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
