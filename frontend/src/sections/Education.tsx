import { GraduationCap } from "lucide-react";

import { Timeline } from "../components/common/Timeline";
import { Section } from "../components/layout/Section";
import { Chip } from "../components/ui/Chip";
import { education, learningAreas } from "../data/education";

export function Education() {
  return (
    <Section id="education" title="Education and learning">
      <div className="grid gap-10 lg:grid-cols-2">
        <Timeline items={education} icon={GraduationCap} />
        <div>
          <h3 className="mb-4 font-semibold text-white">What I'm learning</h3>
          <ul className="flex flex-wrap gap-2">
            {learningAreas.map((a) => (
              <Chip key={a}>{a}</Chip>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
