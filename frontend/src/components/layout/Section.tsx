import type { ReactNode } from "react";

import { SectionHeading } from "../ui/SectionHeading";

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <SectionHeading id={`${id}-title`} title={title} subtitle={subtitle} />
      {children}
    </section>
  );
}
