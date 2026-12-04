import type { PlanConfig } from "@/lib/data";

/*
  Draws a yard as a landscape architect's site plan: property line, house,
  paving, planting beds, trees and shrubs, with lettered callouts.
  With `animate`, the linework draws itself once when the page loads.
*/

const INK = "#1d3124";
const LINE = "#2f4a35";

function Tree({ x, y, r, i }: { x: number; y: number; r: number; i: number }) {
  const spokes = 10;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#a9bf9f" fillOpacity={0.28} className="plan-fill" style={{ animationDelay: `${0.9 + i * 0.12}s` }} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={LINE} strokeWidth={1.1} pathLength={1} className="plan-line" />
      <circle cx={x} cy={y} r={r * 0.62} fill="none" stroke={LINE} strokeWidth={0.6} strokeDasharray="2 3" />
      {Array.from({ length: spokes }, (_, k) => {
        const a = (k / spokes) * Math.PI * 2;
        return (
          <line
            key={k}
            x1={x + Math.cos(a) * r * 0.18}
            y1={y + Math.sin(a) * r * 0.18}
            x2={x + Math.cos(a) * r * 0.55}
            y2={y + Math.sin(a) * r * 0.55}
            stroke={LINE}
            strokeWidth={0.6}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={x} cy={y} r={2.2} fill={INK} />
    </g>
  );
}

function Shrub({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={9} fill="#8ea886" fillOpacity={0.55} stroke={LINE} strokeWidth={0.8} />
      <path d={`M${x - 4} ${y} L${x + 4} ${y} M${x} ${y - 4} L${x} ${y + 4}`} stroke={LINE} strokeWidth={0.6} />
    </g>
  );
}

export default function Plan({
  plan,
  animate = false,
  annotate = true,
  className,
  title,
}: {
  plan: PlanConfig;
  animate?: boolean;
  annotate?: boolean;
  className?: string;
  title: string;
}) {
  const [hx, hy, hw, hh] = plan.house;
  return (
    <svg
      viewBox="0 0 600 420"
      className={`${animate ? "plan-animate" : ""} ${className ?? ""}`}
      role="img"
      aria-label={title}
    >
      <defs>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="1" strokeOpacity="0.35" />
        </pattern>
        <pattern id="pavers" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#e6e3d8" />
          <path d="M22 0 L0 0 0 22" fill="none" stroke="#b9b4a3" strokeWidth="0.8" />
        </pattern>
        <pattern id="mow" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#cfdcc5" />
          <rect width="12" height="24" fill="#c3d3b8" />
        </pattern>
        <pattern id="planting" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#c4d3b9" />
          <circle cx="4" cy="4" r="2.2" fill="none" stroke="#7f9a78" strokeWidth="0.6" />
          <circle cx="12" cy="11" r="1.6" fill="#93ab8b" />
          <circle cx="11" cy="3" r="0.8" fill="#6f8a69" />
          <circle cx="3" cy="12" r="0.8" fill="#6f8a69" />
        </pattern>
        <pattern id="gravel" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#ebe7db" />
          <circle cx="2" cy="3" r="0.8" fill="#a8a291" />
          <circle cx="7" cy="7" r="0.7" fill="#a8a291" />
        </pattern>
      </defs>

      {/* ground */}
      <rect x="20" y="15" width="560" height="395" fill="#e4e8dc" className="plan-fill" style={{ animationDelay: "0.2s" }} />
      {plan.lawn && (
        <g>
          <path d={plan.lawn} fill="url(#mow)" className="plan-fill" style={{ animationDelay: "0.4s" }} />
          <path d={plan.lawn} fill="none" stroke={LINE} strokeWidth={0.7} pathLength={1} className="plan-line" />
        </g>
      )}

      {/* beds */}
      {plan.beds.map((d, i) => (
        <g key={i}>
          <path d={d} fill="url(#planting)" className="plan-fill" style={{ animationDelay: `${0.6 + i * 0.1}s` }} />
          <path d={d} fill="none" stroke={LINE} strokeWidth={0.9} pathLength={1} className="plan-line" />
        </g>
      ))}

      {/* paving */}
      {plan.patio && (
        <g>
          <rect x={plan.patio[0]} y={plan.patio[1]} width={plan.patio[2]} height={plan.patio[3]} fill="url(#pavers)" className="plan-fill" style={{ animationDelay: "0.7s" }} />
          <rect x={plan.patio[0]} y={plan.patio[1]} width={plan.patio[2]} height={plan.patio[3]} fill="none" stroke={INK} strokeWidth={1.2} pathLength={1} className="plan-line" />
        </g>
      )}
      {plan.path && (
        <g>
          <g className="plan-fill" style={{ animationDelay: "0.8s" }}>
            <path d={plan.path} fill="none" stroke="#9e9886" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
            <path d={plan.path} fill="none" stroke="#efebe0" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
            <path d={plan.path} fill="none" stroke="#d3cdbc" strokeWidth={12} strokeDasharray="11 7" strokeLinejoin="round" />
          </g>
        </g>
      )}
      {plan.pool && (
        <g>
          <rect x={plan.pool[0]} y={plan.pool[1]} width={plan.pool[2]} height={plan.pool[3]} rx="10" fill="#bcd3d1" stroke={INK} strokeWidth={1.2} />
          <rect x={plan.pool[0] + 8} y={plan.pool[1] + 8} width={plan.pool[2] - 16} height={plan.pool[3] - 16} rx="6" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={0.8} />
        </g>
      )}
      {plan.firepit && (
        <g>
          <circle cx={plan.firepit[0]} cy={plan.firepit[1]} r={plan.firepit[2] + 22} fill="url(#gravel)" stroke={LINE} strokeWidth={0.8} />
          <circle cx={plan.firepit[0]} cy={plan.firepit[1]} r={plan.firepit[2]} fill="#3a2b22" fillOpacity={0.15} stroke={INK} strokeWidth={1.2} />
          <circle cx={plan.firepit[0]} cy={plan.firepit[1]} r={plan.firepit[2] * 0.45} fill="#d4a72c" fillOpacity={0.7} />
        </g>
      )}

      {/* house */}
      <rect x={hx} y={hy} width={hw} height={hh} fill="#f4f4ef" />
      <rect x={hx} y={hy} width={hw} height={hh} fill="url(#hatch)" />
      <rect x={hx} y={hy} width={hw} height={hh} fill="none" stroke={INK} strokeWidth={2} pathLength={1} className="plan-line" />

      {/* planting */}
      {plan.shrubs.map(([x, y], i) => (
        <Shrub key={i} x={x} y={y} />
      ))}
      {plan.trees.map(([x, y, r], i) => (
        <Tree key={i} x={x} y={y} r={r} i={i} />
      ))}

      {/* property line */}
      <rect x="20" y="15" width="560" height="395" fill="none" stroke={INK} strokeWidth={1} strokeDasharray="10 4 2 4" className="plan-fill" />

      {annotate && (
        <>
          {plan.labels.map(([x, y, t]) => (
            <g key={t} className="plan-fill" style={{ animationDelay: "1.4s" }}>
              <circle cx={x} cy={y} r={11} fill={INK} />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="600" fill="#f4f4ef" fontFamily="var(--font-geist-sans), sans-serif">
                {t}
              </text>
            </g>
          ))}
          {/* north arrow & scale */}
          <g transform="translate(548 368)" className="plan-fill" style={{ animationDelay: "1.5s" }}>
            <circle r="15" fill="#f4f4ef" stroke={INK} strokeWidth={0.8} />
            <path d="M0 -11 L5 6 L0 2 L-5 6 Z" fill={INK} />
          </g>
          <g transform="translate(36 398)" className="plan-fill" style={{ animationDelay: "1.5s" }}>
            <rect width="30" height="4" fill={INK} />
            <rect x="30" width="30" height="4" fill="#f4f4ef" stroke={INK} strokeWidth={0.8} />
          </g>
        </>
      )}
    </svg>
  );
}
