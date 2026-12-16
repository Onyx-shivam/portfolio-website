import type { ReactNode } from "react";

export function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-line bg-ink-900/70 px-3 py-1 text-sm text-fog">{children}</li>
  );
}
