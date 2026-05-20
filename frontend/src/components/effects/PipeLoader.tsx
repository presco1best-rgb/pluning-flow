/**
 * Pipe Connection Loader.
 * Animated SVG of two pipe segments connecting and water filling through.
 * Use as a loading placeholder for async UI (e.g. submitting forms).
 */
export const PipeLoader = ({ label = "Connecting…", size = 96 }: { label?: string; size?: number }) => (
  <div className="flex flex-col items-center gap-3">
    <svg width={size} height={size / 2} viewBox="0 0 200 100" className="overflow-visible">
      <defs>
        <linearGradient id="pipe-water" x1="0" x2="1">
          <stop offset="0%" stopColor="hsl(200 95% 70%)" />
          <stop offset="100%" stopColor="hsl(210 95% 55%)" />
        </linearGradient>
        <clipPath id="pipe-clip">
          <rect x="10" y="38" width="180" height="24" rx="12" />
        </clipPath>
      </defs>
      {/* Pipe shells */}
      <rect x="10" y="34" width="80" height="32" rx="14" fill="hsl(var(--secondary))" stroke="hsl(var(--border))" />
      <rect x="110" y="34" width="80" height="32" rx="14" fill="hsl(var(--secondary))" stroke="hsl(var(--border))" />
      {/* Joining flange */}
      <rect x="86" y="28" width="28" height="44" rx="6" fill="hsl(var(--primary))">
        <animate attributeName="x" values="86;88;86" dur="1.4s" repeatCount="indefinite" />
      </rect>
      {/* Water flow */}
      <g clipPath="url(#pipe-clip)">
        <rect x="-200" y="38" width="400" height="24" fill="url(#pipe-water)" opacity="0.85">
          <animate attributeName="x" from="-200" to="200" dur="1.4s" repeatCount="indefinite" />
        </rect>
      </g>
      {/* Bubbles */}
      {[0, 0.4, 0.8].map((d, i) => (
        <circle key={i} cx="20" cy="50" r="2.5" fill="white" opacity="0.9">
          <animate attributeName="cx" from="20" to="180" dur="1.4s" begin={`${d}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;0" dur="1.4s" begin={`${d}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
    {label && <p className="text-xs text-muted-foreground font-medium">{label}</p>}
  </div>
);
