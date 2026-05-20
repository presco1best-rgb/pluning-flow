import { useEffect, useState } from "react";

/**
 * Leaky Pipe Fix Animation.
 * Renders a small inline SVG pipe with a drip — once you pass `fixed=true`, a wrench
 * swings in, the drip stops, and a green check confirms the fix. Used in the booking
 * confirmation flow.
 */
export const LeakyPipeFix = ({ fixed }: { fixed: boolean }) => {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    if (!fixed) return;
    const t1 = setTimeout(() => setStage(1), 200);
    const t2 = setTimeout(() => setStage(2), 900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [fixed]);

  return (
    <svg viewBox="0 0 200 120" className="w-40 h-24">
      {/* Pipe */}
      <rect x="10" y="40" width="180" height="28" rx="14" fill="hsl(var(--secondary))" stroke="hsl(var(--border))" />
      <rect x="92" y="36" width="16" height="36" rx="3" fill="hsl(var(--primary))" />
      {/* Drips */}
      {!fixed && [0, 0.3, 0.6].map((d, i) => (
        <circle key={i} cx="100" cy="74" r="3" fill="hsl(200 95% 60%)">
          <animate attributeName="cy" from="74" to="110" dur="1s" begin={`${d}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;1;0" dur="1s" begin={`${d}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* Wrench swooping in */}
      <g
        style={{
          transform: stage >= 1 ? "translate(0,0) rotate(0deg)" : "translate(60px,-40px) rotate(-45deg)",
          transformOrigin: "100px 30px",
          transition: "transform 0.6s cubic-bezier(0.34,1.56,0.64,1)",
          opacity: stage >= 1 ? 1 : 0,
        }}
      >
        <rect x="96" y="6" width="8" height="30" rx="2" fill="hsl(var(--orange))" />
        <circle cx="100" cy="6" r="7" fill="hsl(var(--orange))" />
        <circle cx="100" cy="6" r="3" fill="hsl(var(--background))" />
      </g>
      {/* Check */}
      {stage >= 2 && (
        <g style={{ animation: "fade-in 0.4s ease-out both" }}>
          <circle cx="160" cy="20" r="14" fill="hsl(140 70% 45%)" />
          <path d="M153 20 l5 5 l10 -10" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
};
