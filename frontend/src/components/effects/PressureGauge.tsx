import { motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Pressure Gauge Meter.
 * Animated semicircular gauge with a needle that swings to `value` (0-100).
 * Used on the instant-quote calculator to make pricing feel tangible.
 */
export const PressureGauge = ({ value, label = "Pressure" }: { value: number; label?: string }) => {
  // 0..100 -> -90deg..+90deg
  const clamped = Math.max(0, Math.min(100, value));
  const angle = -90 + (clamped / 100) * 180;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const start = display;
    const delta = clamped - start;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 600);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(start + delta * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clamped]);

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 120" className="w-full max-w-[220px]">
        {/* Arc track */}
        <path d="M20 110 A 80 80 0 0 1 180 110" fill="none" stroke="hsl(var(--border))" strokeWidth="14" strokeLinecap="round" />
        {/* Active arc */}
        <path
          d="M20 110 A 80 80 0 0 1 180 110"
          fill="none"
          stroke="url(#gauge-grad)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="251.2"
          strokeDashoffset={251.2 - (clamped / 100) * 251.2}
          style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.16,1,0.3,1)" }}
        />
        <defs>
          <linearGradient id="gauge-grad" x1="0" x2="1">
            <stop offset="0%" stopColor="hsl(140 70% 50%)" />
            <stop offset="60%" stopColor="hsl(var(--orange))" />
            <stop offset="100%" stopColor="hsl(0 80% 55%)" />
          </linearGradient>
        </defs>
        {/* Tick marks */}
        {[0, 25, 50, 75, 100].map((t) => {
          const a = ((-90 + (t / 100) * 180) * Math.PI) / 180;
          const x1 = 100 + Math.cos(a) * 65;
          const y1 = 110 + Math.sin(a) * 65;
          const x2 = 100 + Math.cos(a) * 55;
          const y2 = 110 + Math.sin(a) * 55;
          return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke="hsl(var(--muted-foreground))" strokeWidth="2" />;
        })}
        {/* Needle */}
        <motion.line
          x1="100" y1="110" x2="100" y2="40"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ transformOrigin: "100px 110px" }}
          animate={{ rotate: angle }}
          transition={{ type: "spring", stiffness: 80, damping: 12 }}
        />
        <circle cx="100" cy="110" r="8" fill="hsl(var(--primary))" />
        <circle cx="100" cy="110" r="3" fill="hsl(var(--orange))" />
      </svg>
      <div className="text-center -mt-2">
        <div className="text-3xl font-extrabold tabular-nums">{display}<span className="text-sm text-muted-foreground ml-1">PSI</span></div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      </div>
    </div>
  );
};
