import { motion } from "framer-motion";
import { type ReactNode } from "react";

/**
 * Faucet Reveal.
 * On scroll-into-view (handled by parent's whileInView), this wrapper "drips" the
 * content downward — the element starts above clipped and falls into place like
 * water from a tap. Used to reveal hero & section content.
 */
export const FaucetReveal = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => (
  <motion.div
    initial={{ y: -40, opacity: 0, clipPath: "inset(0 0 100% 0)" }}
    whileInView={{ y: 0, opacity: 1, clipPath: "inset(0 0 0% 0)" }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);
