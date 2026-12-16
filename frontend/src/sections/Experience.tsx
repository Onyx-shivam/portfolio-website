import { Briefcase } from "lucide-react";

import { Timeline } from "../components/common/Timeline";
import { Section } from "../components/layout/Section";
import { experience } from "../data/experience";

export function Experience() {
  return (
    <Section id="experience" title="Experience and leadership">
      <div className="max-w-2xl">
        <Timeline items={experience} icon={Briefcase} />
      </div>
    </Section>
  );
}
