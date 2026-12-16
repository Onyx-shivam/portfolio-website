import { motion } from "motion/react";

const line1 = "M0 470 L120 430 L240 450 L360 380 L480 400 L600 320 L720 340 L840 250 L960 280 L1080 190 L1200 210";
const line2 = "M0 540 L140 520 L280 535 L420 480 L560 500 L700 440 L840 455 L980 390 L1100 400 L1200 350";
const nodes: Array<[number, number]> = [[360, 380], [600, 320], [840, 250], [1080, 190]];

export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-24 top-10 size-96 rounded-full bg-azure/20 blur-3xl" />
      <div className="absolute -right-24 bottom-0 size-96 rounded-full bg-violet/20 blur-3xl" />
      <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#1e2a55" />
          </pattern>
        </defs>
        <rect width="1200" height="600" fill="url(#dots)" opacity="0.7" />
        <motion.path d={line2} fill="none" stroke="#8b5cf6" strokeWidth="2" strokeOpacity="0.35"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.6, ease: "easeInOut" }} />
        <motion.path d={line1} fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeOpacity="0.4"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, ease: "easeInOut" }} />
        {nodes.map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r="5" fill="#22d3ee"
            initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 1.2 + i * 0.3 }} />
        ))}
      </svg>
    </div>
  );
}
