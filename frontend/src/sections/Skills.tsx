import { Section } from "../components/layout/Section";
import { Chip } from "../components/ui/Chip";
import { GlassCard } from "../components/ui/GlassCard";
import { Reveal } from "../components/ui/Reveal";
import { skillGroups } from "../data/skills";

export function Skills() {
  return (
    <Section id="skills" title="Technical skills" subtitle="Tools and methods I can explain and use in my projects.">
      <div className="gap-5 md:columns-2 lg:columns-3">
        {skillGroups.map(({ title, icon: Icon, skills }, i) => (
          <Reveal key={title} delay={(i % 3) * 0.06} className="mb-5 break-inside-avoid">
            <GlassCard>
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-azure/15 text-azure">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-semibold text-white">{title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}




// first change 


// import { Section } from "../components/layout/Section";
// import { Chip } from "../components/ui/Chip";
// import { GlassCard } from "../components/ui/GlassCard";
// import { Reveal } from "../components/ui/Reveal";
// import { skillGroups } from "../data/skills";

// export function Skills() {
//   return (
//     <Section id="skills" title="Technical skills" subtitle="Tools and methods I can explain and use in my projects.">
//       <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
//         {skillGroups.map(({ title, icon: Icon, skills }, i) => (
//           <Reveal key={title} delay={i * 0.06} className={title === "Machine learning" ? "lg:row-span-2" : ""}>
//             <GlassCard className="h-full">
//               <div className="mb-4 flex items-center gap-3">
//                 <span className="grid size-10 place-items-center rounded-lg bg-azure/15 text-azure">
//                   <Icon className="size-5" aria-hidden="true" />
//                 </span>
//                 <h3 className="font-semibold text-white">{title}</h3>
//               </div>
//               <ul className="flex flex-wrap gap-2">
//                 {skills.map((s) => (
//                   <Chip key={s}>{s}</Chip>
//                 ))}
//               </ul>
//             </GlassCard>
//           </Reveal>
//         ))}
//       </div>
//     </Section>
//   );
// }
