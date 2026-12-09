import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./BackToTopButton.module.css";

/**
 * BackToTopButton — Smoothly reveals once scrolled past 360px
 * and scrolls the viewport back to the top on click.
 */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className={styles.button}
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.9 }}
          transition={{ duration: 0.24 }}
        >
          <i className="bi bi-arrow-up" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
