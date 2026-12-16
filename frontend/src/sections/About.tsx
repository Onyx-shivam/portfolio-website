import { BarChart3, Brain, FlaskConical } from "lucide-react";

import { Section } from "../components/layout/Section";
import { GlassCard } from "../components/ui/GlassCard";
import { Reveal } from "../components/ui/Reveal";

const focus = [
  { title: "Data science", text: "Statistics and Python for finding answers in data.", Icon: FlaskConical },
  { title: "Data analytics", text: "EDA with Pandas, Matplotlib and Seaborn.", Icon: BarChart3 },
  { title: "AI and ML", text: "Classical models built with Scikit-learn.", Icon: Brain },
];

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="max-w-xl space-y-4 leading-relaxed text-fog/90">
          <p>
            I'm currently developing my expertise in Data Science and Data Analytics with AI. I enjoy Python
            programming and database management, and I like turning a messy dataset into something people can act on.
          </p>
          <p>
            I've worked hands-on with data analysis and machine learning projects, and I'm drawn to solving real-world
            problems through technology. I keep learning the tools and methods the industry actually uses.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {focus.map(({ title, text, Icon }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <GlassCard className="flex items-start gap-4 p-5">
                <Icon className="mt-0.5 size-6 shrink-0 text-cyan" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm text-mist">{text}</p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
