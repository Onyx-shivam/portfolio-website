import type { ReactNode } from "react";

const W = 640;
const H = 360;

function arc(cx: number, cy: number, r: number, start: number, end: number): string {
  const rad = (d: number) => (d * Math.PI) / 180;
  const x0 = cx + r * Math.cos(rad(start));
  const y0 = cy - r * Math.sin(rad(start));
  const x1 = cx + r * Math.cos(rad(end));
  const y1 = cy - r * Math.sin(rad(end));
  const large = Math.abs(end - start) > 180 ? 1 : 0;
  const sweep = end < start ? 1 : 0;
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
}

function Backdrop({ id, tint }: { id: string; tint: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-glow`} cx="70%" cy="30%" r="75%">
          <stop offset="0%" stopColor={tint} stopOpacity="0.38" />
          <stop offset="100%" stopColor={tint} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-dots`} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#1e2a55" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="#0a1030" />
      <rect width={W} height={H} fill={`url(#${id}-dots)`} />
      <rect width={W} height={H} fill={`url(#${id}-glow)`} />
    </>
  );
}

function RiskGauge({ id }: { id: string }) {
  const cx = 320;
  const cy = 235;
  return (
    <>
      <Backdrop id={id} tint="#8b5cf6" />
      <g fill="none" strokeWidth="24" strokeLinecap="round">
        <path d={arc(cx, cy, 125, 176, 124)} stroke="#22d3ee" />
        <path d={arc(cx, cy, 125, 116, 64)} stroke="#f59e0b" />
        <path d={arc(cx, cy, 125, 56, 4)} stroke="#f43f5e" opacity="0.55" />
      </g>
      <line x1={cx} y1={cy} x2={cx + 12} y2={cy - 98} stroke="#e5e7eb" strokeWidth="5" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="12" fill="#e5e7eb" />
      <g>
        <rect x="200" y="272" width="240" height="8" rx="4" fill="#1e2a55" />
        <rect x="200" y="272" width="170" height="8" rx="4" fill="#f59e0b" />
        <rect x="200" y="292" width="240" height="8" rx="4" fill="#1e2a55" />
        <rect x="200" y="292" width="64" height="8" rx="4" fill="#22d3ee" />
        <rect x="200" y="312" width="240" height="8" rx="4" fill="#1e2a55" />
        <rect x="200" y="312" width="38" height="8" rx="4" fill="#f43f5e" />
      </g>
    </>
  );
}

function HeartMonitor({ id }: { id: string }) {
  const r = 78;
  const circ = 2 * Math.PI * r;
  return (
    <>
      <Backdrop id={id} tint="#f43f5e" />
      <circle cx="170" cy="180" r={r} fill="none" stroke="#1e2a55" strokeWidth="16" />
      <circle
        cx="170"
        cy="180"
        r={r}
        fill="none"
        stroke="#22d3ee"
        strokeWidth="16"
        strokeLinecap="round"
        strokeDasharray={`${circ * 0.68} ${circ}`}
        transform="rotate(-90 170 180)"
      />
      <path
        d="M170 218 C132 190 132 154 158 154 C166 154 170 160 170 164 C170 160 174 154 182 154 C208 154 208 190 170 218 Z"
        fill="#f43f5e"
      />
      <path
        d="M290 190 H340 L354 150 L370 232 L388 120 L406 250 L422 190 H470 L482 168 L494 204 L506 190 H600"
        fill="none"
        stroke="#22d3ee"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M290 270 H600" stroke="#1e2a55" strokeWidth="2" strokeDasharray="6 8" />
      <path d="M290 110 H600" stroke="#1e2a55" strokeWidth="2" strokeDasharray="6 8" />
    </>
  );
}

const points: Array<[number, number]> = [
  [150, 270], [178, 248], [206, 262], [234, 214], [262, 228], [290, 188], [318, 202],
  [346, 160], [374, 176], [402, 138], [430, 152], [458, 112], [486, 128], [514, 92],
];

function CostTrend({ id }: { id: string }) {
  return (
    <>
      <Backdrop id={id} tint="#3b82f6" />
      <path d="M110 70 V300 H560" fill="none" stroke="#1e2a55" strokeWidth="3" strokeLinecap="round" />
      <line x1="130" y1="282" x2="540" y2="100" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
      {points.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="#22d3ee" opacity="0.9" />
      ))}
      <rect x="440" y="226" width="110" height="54" rx="12" fill="#0e1430" stroke="#1e2a55" />
      <rect x="454" y="242" width="60" height="7" rx="3.5" fill="#8b5cf6" />
      <rect x="454" y="258" width="82" height="7" rx="3.5" fill="#1e2a55" />
    </>
  );
}

function MoodFaces({ id }: { id: string }) {
  return (
    <>
      <Backdrop id={id} tint="#22d3ee" />
      <g fill="none" strokeLinecap="round" strokeWidth="6">
        <circle cx="225" cy="165" r="82" fill="#0e1430" stroke="#22d3ee" />
        <path d="M190 190 Q225 226 260 190" stroke="#22d3ee" />
        <circle cx="425" cy="195" r="58" fill="#0e1430" stroke="#8b5cf6" strokeWidth="5" />
        <path d="M398 218 Q425 194 452 218" stroke="#8b5cf6" strokeWidth="5" />
      </g>
      <circle cx="198" cy="142" r="8" fill="#22d3ee" />
      <circle cx="252" cy="142" r="8" fill="#22d3ee" />
      <circle cx="406" cy="178" r="6" fill="#8b5cf6" />
      <circle cx="444" cy="178" r="6" fill="#8b5cf6" />
      <rect x="150" y="288" width="340" height="9" rx="4.5" fill="#1e2a55" />
      <rect x="150" y="288" width="262" height="9" rx="4.5" fill="#22d3ee" />
      <rect x="150" y="310" width="340" height="9" rx="4.5" fill="#1e2a55" />
      <rect x="150" y="310" width="78" height="9" rx="4.5" fill="#8b5cf6" />
    </>
  );
}

function GenericScene({ id }: { id: string }) {
  const bars = [90, 150, 120, 200, 170, 240];
  return (
    <>
      <Backdrop id={id} tint="#3b82f6" />
      {bars.map((h, i) => (
        <rect key={i} x={170 + i * 54} y={300 - h} width="32" height={h} rx="8" fill={i % 2 ? "#8b5cf6" : "#3b82f6"} opacity="0.85" />
      ))}
    </>
  );
}

const scenes: Record<string, (props: { id: string }) => ReactNode> = {
  "metabolic-profile-classifier": RiskGauge,
  "cardiocheck-heart-failure-predictor": HeartMonitor,
  "medicost-medical-charges-estimator": CostTrend,
  "mood-reader-sentiment-analysis": MoodFaces,
};

export function ProjectCover({ slug }: { slug: string }) {
  const Scene = scenes[slug] ?? GenericScene;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 size-full"
    >
      <Scene id={`cover-${slug}`} />
    </svg>
  );
}