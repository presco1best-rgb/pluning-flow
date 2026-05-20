import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { type ReactNode } from "react";
import { useContent } from "@/content/ContentContext";

/**
 * Water Flow Page Transition
 * Sweeps a translucent water gradient across the screen on route changes.
 */
export const WaterFlowTransition = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const { content } = useContent();
  const enabled = content.effects.waterFlowTransition;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {enabled && (
          <motion.div
            aria-hidden
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            className="pointer-events-none fixed inset-0 z-[100]"
            style={{
              background:
                "linear-gradient(110deg, transparent 0%, transparent 35%, hsl(200 95% 60% / 0.18) 45%, hsl(195 95% 70% / 0.35) 50%, hsl(200 95% 60% / 0.18) 55%, transparent 65%, transparent 100%)",
            }}
          />
        )}
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
