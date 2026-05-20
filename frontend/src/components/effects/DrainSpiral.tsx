import { motion } from "framer-motion";
import { type ReactNode } from "react";

/**
 * Drain Spiral Transition.
 * Wraps a section that should swirl-in like water down a drain on mount.
 * Used on the 404 page and on confirmation screens.
 */
export const DrainSpiral = ({ children }: { children: ReactNode }) => (
  <motion.div
    initial={{ rotate: -540, scale: 0.2, opacity: 0 }}
    animate={{ rotate: 0, scale: 1, opacity: 1 }}
    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    style={{ transformOrigin: "center center" }}
  >
    {children}
  </motion.div>
);
