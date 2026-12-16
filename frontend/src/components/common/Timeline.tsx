import type { LucideIcon } from "lucide-react";

import type { TimelineEntry } from "../../data/experience";
import { Reveal } from "../ui/Reveal";

export function Timeline({ items, icon: Icon }: { items: TimelineEntry[]; icon: LucideIcon }) {
  return (
    <ol className="relative space-y-6 border-l border-line pl-8">
      {items.map((item, i) => (
        <li key={item.title} className="relative">
          <span className="absolute -left-[2.9rem] grid size-9 place-items-center rounded-full border border-line bg-ink-800 text-cyan">
            <Icon className="size-4" aria-hidden="true" />
          </span>
          <Reveal delay={i * 0.08}>
            <div className="glass rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-violet/15 px-2.5 py-0.5 text-xs text-violet">{item.tag}</span>
                {item.period && <span className="text-xs text-mist">{item.period}</span>}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-mist">{item.organisation}</p>
              {item.points.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-fog/90">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}



 // first change 

// import type { LucideIcon } from "lucide-react";

// import type { TimelineEntry } from "../../data/experience";
// import { Reveal } from "../ui/Reveal";

// export function Timeline({ items, icon: Icon }: { items: TimelineEntry[]; icon: LucideIcon }) {
//   return (
//     <ol className="relative space-y-6 border-l border-line pl-8">
//       {items.map((item, i) => (
//         <li key={item.title} className="relative">
//           <span className="absolute -left-[2.9rem] grid size-9 place-items-center rounded-full border border-line bg-ink-800 text-cyan">
//             <Icon className="size-4" aria-hidden="true" />
//           </span>
//           <Reveal delay={i * 0.08}>
//             <div className="glass rounded-2xl p-5">
//               <span className="rounded-full bg-violet/15 px-2.5 py-0.5 text-xs text-violet">{item.tag}</span>
//               <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
//               <p className="text-sm text-mist">{item.organisation}</p>
//               {item.points.length > 0 && (
//                 <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-fog/90">
//                   {item.points.map((p) => (
//                     <li key={p}>{p}</li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </Reveal>
//         </li>
//       ))}
//     </ol>
//   );
// }
