import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Droplet Hover Effect.
 * Wraps any element. On hover, a small water droplet rises from the bottom and falls.
 * Used on service cards & feature tiles.
 */
export const DropletHover = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {children}
      <AnimatePresence>
        {hover && (
          <>
            {[0, 0.15, 0.3].map((d, i) => (
              <motion.span
                key={i}
                aria-hidden
                initial={{ y: 0, opacity: 0, scale: 0.6 }}
                animate={{ y: -28 - i * 8, opacity: [0, 1, 0], scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, delay: d, repeat: Infinity, repeatDelay: 0.2 }}
                className="pointer-events-none absolute bottom-3 right-4 w-2 h-2 rounded-full bg-orange shadow-[0_0_8px_hsl(var(--orange))]"
                style={{ left: `${70 + i * 6}%` }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
