/**
 * Interactive Pipe Maze.
 * A decorative SVG of interconnected pipes used as a section backdrop. Water flows
 * along the pipes continuously and brightens on hover. Pure visual — no interaction
 * impact on layout.
 */
export const PipeMaze = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 800 300"
    preserveAspectRatio="none"
    className={`w-full h-full opacity-40 ${className}`}
    aria-hidden
  >
    <defs>
      <linearGradient id="maze-water" x1="0" x2="1">
        <stop offset="0%" stopColor="hsl(200 95% 70%)" stopOpacity="0" />
        <stop offset="50%" stopColor="hsl(200 95% 60%)" />
        <stop offset="100%" stopColor="hsl(200 95% 70%)" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* Pipe outlines */}
    {[
      "M 0 60 H 200 V 160 H 380 V 80 H 600 V 220 H 800",
      "M 0 240 H 120 V 140 H 300 V 260 H 500 V 100 H 720 V 200 H 800",
      "M 0 180 H 80 V 40 H 260 V 120 H 460 V 40 H 640 V 160 H 800",
    ].map((d, i) => (
      <g key={i}>
        <path d={d} stroke="hsl(var(--border))" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} stroke="url(#maze-water)" strokeWidth="6" fill="none" strokeDasharray="60 200" strokeLinecap="round">
          <animate attributeName="stroke-dashoffset" from="0" to="-260" dur={`${4 + i}s`} repeatCount="indefinite" />
        </path>
        {/* Joints */}
        {d.match(/[VH]\s?-?\d+/g)?.map((_, j) => (
          <circle key={j} r="6" cx="0" cy="0" fill="hsl(var(--primary))" opacity="0">
            <animate attributeName="opacity" values="0;0.6;0" dur="3s" begin={`${j * 0.4 + i}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
    ))}
  </svg>
);
