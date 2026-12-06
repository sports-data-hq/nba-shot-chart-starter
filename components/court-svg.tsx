import { BASELINE_Y, HALF_Y } from "@/lib/court";
import type { Shot } from "@/lib/dunkapi";

const H = HALF_Y - BASELINE_Y; // 47 ft from baseline to half court
const sy = (y: number) => HALF_Y - y; // flip so the baseline sits at the bottom
const ARC_R = 23.75; // three-point radius in feet
const CORNER_Y = Math.sqrt(ARC_R ** 2 - 22 ** 2); // where the corner line meets the arc

const line = { fill: "none", stroke: "#7b8089", strokeWidth: 0.25 } as const;

export function CourtSvg({ shots }: { shots: Shot[] }) {
  const missed = shots.filter((s) => !s.made);
  const made = shots.filter((s) => s.made);
  return (
    <svg viewBox={`-1 -1 52 ${H + 2}`} role="img" aria-label="Half-court shot chart" className="court">
      <rect x={0} y={0} width={50} height={H} fill="#f7f5ef" {...{ stroke: "#7b8089", strokeWidth: 0.25 }} />
      {/* paint, 16 ft wide and 19 ft deep from the baseline */}
      <rect x={17} y={sy(13.75)} width={16} height={19} {...line} />
      {/* free throw circle */}
      <circle cx={25} cy={sy(13.75)} r={6} {...line} />
      {/* restricted area */}
      <path d={`M 21 ${sy(0)} A 4 4 0 0 1 29 ${sy(0)}`} {...line} />
      {/* backboard and rim */}
      <line x1={22} x2={28} y1={sy(-1.25)} y2={sy(-1.25)} stroke="#4b5059" strokeWidth={0.4} />
      <circle cx={25} cy={sy(0)} r={0.75} stroke="#d9531e" strokeWidth={0.3} fill="none" />
      {/* three-point line */}
      <path d={`M 3 ${sy(BASELINE_Y)} L 3 ${sy(CORNER_Y)} A ${ARC_R} ${ARC_R} 0 0 1 47 ${sy(CORNER_Y)} L 47 ${sy(BASELINE_Y)}`} {...line} />
      {/* half-court circle */}
      <path d={`M 19 0 A 6 6 0 0 0 31 0`} {...line} />
      {missed.map((s, i) => (
        <g key={`m${i}`}>
          <title>{`Miss, ${Math.hypot(s.x - 25, s.y).toFixed(1)} ft`}</title>
          <path
            d={`M ${s.x - 0.45} ${sy(s.y) - 0.45} l 0.9 0.9 M ${s.x + 0.45} ${sy(s.y) - 0.45} l -0.9 0.9`}
            stroke="#c2410c"
            strokeWidth={0.22}
            opacity={0.6}
          />
        </g>
      ))}
      {made.map((s, i) => (
        <circle key={`h${i}`} cx={s.x} cy={sy(s.y)} r={0.5} fill="#15803d" opacity={0.65}>
          <title>{`Made, ${Math.hypot(s.x - 25, s.y).toFixed(1)} ft`}</title>
        </circle>
      ))}
    </svg>
  );
}
