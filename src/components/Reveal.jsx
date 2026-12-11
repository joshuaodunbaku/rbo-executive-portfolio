import { motion, useReducedMotion } from "framer-motion";

/**
 * Reveal – Editorial scroll-triggered fade-in animation component.
 * Automatically respects user reduced-motion accessibility preferences.
 */
export function Reveal({ children, delay = 0, y = 22, className }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.62,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
