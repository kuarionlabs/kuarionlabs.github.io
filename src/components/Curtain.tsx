import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { IS_CRAWLER } from "../lib/motion";
import { Logo } from "./Logo";
import styles from "./Curtain.module.css";

/** Cortina de abertura rápida para não atrasar o LCP. */
export function Curtain() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(IS_CRAWLER || Boolean(reduce));

  useEffect(() => {
    document.getElementById("boot")?.remove();
  }, []);

  if (done) return null;

  return (
    <motion.div
      className={styles.curtain}
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => setDone(true)}
    >
      <Logo className={styles.logo} color="#F4F3EF" />
    </motion.div>
  );
}
