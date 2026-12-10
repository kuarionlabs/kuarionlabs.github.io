import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLang } from "../i18n/context";
import { Reveal } from "./ui/Reveal";
import styles from "./Projects.module.css";

/** Velocidade base da fita em slots por segundo. */
const BASE_SPEED = 0.24;

/**
 * Fita 3D curva em movimento contínuo exibindo sites já desenvolvidos.
 * Pausa automaticamente fora da tela (IntersectionObserver), ao passar o mouse ou via botão.
 */
export function Projects() {
  const { t } = useLang();
  const projects = t.projects.items;
  const reduce = useReducedMotion();

  const slots = useMemo(
    () =>
      [...projects, ...projects].map((project, slotIndex) => ({
        project,
        key: `${project.id}-${slotIndex}`,
        duplicate: slotIndex >= projects.length,
      })),
    [projects],
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const phaseRef = useRef(0);
  const speedRef = useRef(BASE_SPEED);
  const hoveredRef = useRef(false);
  const userPausedRef = useRef(false);
  const visibleRef = useRef(true);
  const stageWidthRef = useRef(1180);

  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    userPausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    if (reduce) return;
    const stage = stageRef.current;
    if (!stage) return;

    stageWidthRef.current = stage.clientWidth || 1180;

    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width) stageWidthRef.current = width;
    });
    ro.observe(stage);

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { rootMargin: "120px" },
    );
    io.observe(stage);

    const count = slots.length;
    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (visibleRef.current) {
        const paused = hoveredRef.current || userPausedRef.current;
        const targetSpeed = paused ? 0 : BASE_SPEED;
        const damp = paused ? 16 : 6;
        speedRef.current += (targetSpeed - speedRef.current) * (1 - Math.exp(-damp * dt));
        phaseRef.current = (phaseRef.current + speedRef.current * dt) % count;

        const stageWidth = stageWidthRef.current;
        const cardWidth = Math.min(590, Math.max(280, stageWidth * 0.43));
        const radius = cardWidth * 1.98;
        const angleStepDeg = stageWidth < 640 ? 36 : 29;

        for (let i = 0; i < count; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;

          let offset = (i - phaseRef.current) % count;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;

          const absOffset = Math.abs(offset);
          const theta = (offset * angleStepDeg * Math.PI) / 180;
          const x = Math.sin(theta) * radius;
          const z = (Math.cos(theta) - 1) * radius * 0.92;
          const y = (1 - Math.cos(theta)) * 22;
          const rotateY = -offset * (angleStepDeg * 0.86);
          const scale = Math.max(0.76, 1 - absOffset * 0.085);
          const opacity = Math.max(0, Math.min(1, 1 - Math.max(0, absOffset - 1.5) * 0.95));

          el.style.transform = `perspective(1450px) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(Math.round(100 - absOffset * 20));
          el.style.pointerEvents = opacity > 0.15 ? "auto" : "none";
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [slots.length, reduce]);

  return (
    <section className="section" id="projetos" aria-label={t.projects.aria}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.header}>
            <Reveal>
              <h2 className={styles.heading}>
                <span className={styles.headingBold}>{t.projects.titleBold}</span>{" "}
                <span className={styles.headingAccent}>{t.projects.titleAccent}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className={styles.lead}>{t.projects.lead}</p>
            </Reveal>
          </div>
          {!reduce && (
            <button
              type="button"
              className={styles.toggleBtn}
              aria-pressed={userPaused}
              aria-label={userPaused ? t.projects.playLabel : t.projects.pauseLabel}
              onClick={() => setUserPaused((p) => !p)}
            >
              {userPaused ? (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <polygon points="4,2 14,8 4,14" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <rect x="3" y="2" width="3.5" height="12" rx="1" />
                  <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
                </svg>
              )}
              <span>{userPaused ? t.projects.playLabel : t.projects.pauseLabel}</span>
            </button>
          )}
        </div>
      </div>

      {reduce ? (
        <div className="container">
          <div className={styles.staticGrid}>
            {projects.map((project) => (
              <a
                key={project.id}
                className={styles.staticCard}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={styles.frame}>
                  <img
                    className={styles.image}
                    src={project.image}
                    alt={`${project.title}: ${project.subtitle}`}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className={styles.caption}>
                  <div className={styles.captionRow}>
                    <span className={styles.name}>{project.title}</span>
                    <span className={styles.domain}>{project.domain}</span>
                  </div>
                  <span className={styles.subtitle}>{project.subtitle}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      ) : (
        <div
          ref={stageRef}
          className={styles.stage}
          onMouseEnter={() => {
            hoveredRef.current = true;
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
          }}
          onFocus={() => {
            hoveredRef.current = true;
          }}
          onBlur={() => {
            hoveredRef.current = false;
          }}
        >
          <div className={styles.floor} aria-hidden="true" />
          <div className={styles.ribbon}>
            {slots.map(({ project, key, duplicate }, index) => (
              <a
                key={key}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={styles.card}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden={duplicate || undefined}
                tabIndex={duplicate ? -1 : 0}
              >
                <div className={styles.frame}>
                  <img
                    className={styles.image}
                    src={project.image}
                    alt={duplicate ? "" : `${project.title}: ${project.subtitle}`}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </div>
                <div className={styles.caption}>
                  <div className={styles.captionRow}>
                    <span className={styles.name}>{project.title}</span>
                    <span className={styles.domain}>{project.domain}</span>
                  </div>
                  <span className={styles.subtitle}>{project.subtitle}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
