import { type ReactNode } from "react";

/**
 * Hydro Shine Effect.
 * Wraps any element (typically a button or CTA) and lets a wet "shine" sweep across
 * it on hover. Implemented as an overlay with a moving linear-gradient.
 */
export const HydroShine = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`relative inline-flex overflow-hidden rounded-full group ${className}`}>
    {children}
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[900ms] ease-out"
      style={{
        background:
          "linear-gradient(110deg, transparent 30%, hsl(0 0% 100% / 0.55) 45%, hsl(0 0% 100% / 0.85) 50%, hsl(0 0% 100% / 0.55) 55%, transparent 70%)",
        mixBlendMode: "overlay",
      }}
    />
  </span>
);
