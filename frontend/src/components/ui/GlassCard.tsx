import type { ReactNode } from "react";

import { cn } from "../../lib/cn";

export function GlassCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("glass rounded-2xl p-6 transition-colors hover:border-azure/40", className)}>
      {children}
    </div>
  );
}
