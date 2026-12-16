import { ArrowDown, Brain, Code, Database, FileText, Table } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

import { HeroBackdrop } from "../components/common/HeroBackdrop";
import { SocialIcon } from "../components/common/SocialIcon";
import { Button } from "../components/ui/Button";
import { site, socialLinks } from "../data/site";
import { useTypewriter } from "../hooks/useTypewriter";
import { env } from "../lib/env";

const floating = [
  { label: "Python", Icon: Code, pos: "left-0 top-6", dur: 5 },
  { label: "SQL", Icon: Database, pos: "right-0 top-16", dur: 6 },
  { label: "Pandas", Icon: Table, pos: "bottom-12 right-2", dur: 5.5 },
  { label: "Scikit-learn", Icon: Brain, pos: "bottom-4 left-2", dur: 6.5 },
];

function ProfileImage() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative size-56 sm:size-64">
      <div className="absolute -inset-3 rounded-full border border-dashed border-azure/50" aria-hidden="true" />
      <div className="absolute inset-0 grid place-items-center overflow-hidden rounded-full border-2 border-violet/70 bg-ink-800">
        {failed ? (
          <span className="font-display text-5xl font-semibold text-mist" aria-label="Profile photo placeholder">
            {site.initials}
          </span>
        ) : (
          <img
            src="/profile.jpg"
            alt={`Portrait of ${site.name}`}
            onError={() => setFailed(true)}
            className="absolute inset-0 size-full object-cover object-[50%_18%]"
          />
        )}
      </div>
    </div>
  );
}

export function Hero() {
  const role = useTypewriter(site.roles);

  return (
    <section id="home" aria-labelledby="home-title" className="relative isolate overflow-hidden">
      <HeroBackdrop />
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.h1
            id="home-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl"
          >
            Hi, I'm {site.name}
          </motion.h1>

          <p className="mt-5 h-8 font-display text-xl text-cyan sm:text-2xl" aria-label={site.roles.join(", ")}>
            <span aria-hidden="true">
              {role}
              <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-cyan align-middle">&nbsp;</span>
            </span>
          </p>

          <p className="mt-4 text-sm text-mist sm:text-base">{site.tagline}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-fog/90">
            I transform raw data into meaningful insights and build intelligent solutions using Python, SQL, Data
            Analytics, and Machine Learning.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects">
              Explore my projects <ArrowDown className="size-4" aria-hidden="true" />
            </Button>
            <Button href={env.resumePath} variant="outline" newTab>
              <FileText className="size-4" aria-hidden="true" />
              View resume
            </Button>
          </div>

          <div className="mt-8 flex gap-2">
            {socialLinks.map((link) => (
              <SocialIcon key={link.label} link={link} />
            ))}
          </div>
        </div>

        <div className="relative mx-auto grid h-80 w-72 place-items-center sm:h-96 sm:w-96">
          <ProfileImage />
          {floating.map(({ label, Icon, pos, dur }) => (
            <motion.div
              key={label}
              aria-hidden="true"
              className={`glass absolute flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-fog ${pos}`}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon className="size-4 text-cyan" />
              {label}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


// second change

// import { ArrowDown, Brain, Code, Database, FileText, Table } from "lucide-react";
// import { motion } from "motion/react";
// import { useState } from "react";

// import { HeroBackdrop } from "../components/common/HeroBackdrop";
// import { SocialIcon } from "../components/common/SocialIcon";
// import { Button } from "../components/ui/Button";
// import { site, socialLinks } from "../data/site";
// import { useTypewriter } from "../hooks/useTypewriter";
// import { env } from "../lib/env";

// const floating = [
//   { label: "Python", Icon: Code, pos: "left-0 top-6", dur: 5 },
//   { label: "SQL", Icon: Database, pos: "right-0 top-16", dur: 6 },
//   { label: "Pandas", Icon: Table, pos: "bottom-12 right-2", dur: 5.5 },
//   { label: "Scikit-learn", Icon: Brain, pos: "bottom-4 left-2", dur: 6.5 },
// ];

// function ProfileImage() {
//   const [failed, setFailed] = useState(false);
//   return (
//     <div className="relative grid size-56 place-items-center rounded-full border-2 border-violet/70 bg-ink-800 sm:size-64">
//       <div className="absolute -inset-3 rounded-full border border-dashed border-azure/50" aria-hidden="true" />
//       {failed ? (
//         <span className="font-display text-5xl font-semibold text-mist" aria-label="Profile photo placeholder">
//           {site.initials}
//         </span>
//       ) : (
//         <img
//           src="/profile.jpg"
//           alt={`Portrait of ${site.name}`}
//           onError={() => setFailed(true)}
//           className="size-full rounded-full object-cover"
//         />
//       )}
//     </div>
//   );
// }

// export function Hero() {
//   const role = useTypewriter(site.roles);

//   return (
//     <section id="home" aria-labelledby="home-title" className="relative isolate overflow-hidden">
//       <HeroBackdrop />
//       <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
//         <div>
//           <motion.h1
//             id="home-title"
//             initial={{ opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl"
//           >
//             Hi, I'm {site.name}
//           </motion.h1>

//           <p className="mt-5 h-8 font-display text-xl text-cyan sm:text-2xl" aria-label={site.roles.join(", ")}>
//             <span aria-hidden="true">
//               {role}
//               <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-cyan align-middle">&nbsp;</span>
//             </span>
//           </p>

//           <p className="mt-4 text-sm text-mist sm:text-base">{site.tagline}</p>
//           <p className="mt-5 max-w-xl text-base leading-relaxed text-fog/90">
//             I transform raw data into meaningful insights and build intelligent solutions using Python, SQL, Data
//             Analytics, and Machine Learning.
//           </p>

//           <div className="mt-8 flex flex-wrap gap-3">
//             <Button href="#projects">
//               Explore my projects <ArrowDown className="size-4" aria-hidden="true" />
//             </Button>
//             <Button href={env.resumePath} variant="outline" newTab>
//               <FileText className="size-4" aria-hidden="true" />
//               View resume
//             </Button>
//           </div>

//           <div className="mt-8 flex gap-2">
//             {socialLinks.map((link) => (
//               <SocialIcon key={link.label} link={link} />
//             ))}
//           </div>
//         </div>

//         <div className="relative mx-auto grid h-80 w-72 place-items-center sm:h-96 sm:w-96">
//           <ProfileImage />
//           {floating.map(({ label, Icon, pos, dur }) => (
//             <motion.div
//               key={label}
//               aria-hidden="true"
//               className={`glass absolute flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-fog ${pos}`}
//               animate={{ y: [0, -8, 0] }}
//               transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
//             >
//               <Icon className="size-4 text-cyan" />
//               {label}
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


// first change



// import { ArrowDown, Brain, Code, Database, Table } from "lucide-react";
// import { motion } from "motion/react";
// import { useState } from "react";

// import { HeroBackdrop } from "../components/common/HeroBackdrop";
// import { SocialIcon } from "../components/common/SocialIcon";
// import { Button } from "../components/ui/Button";
// import { site, socialLinks } from "../data/site";
// import { useTypewriter } from "../hooks/useTypewriter";
// import { env } from "../lib/env";

// const floating = [
//   { label: "Python", Icon: Code, pos: "left-0 top-6", dur: 5 },
//   { label: "SQL", Icon: Database, pos: "right-0 top-16", dur: 6 },
//   { label: "Pandas", Icon: Table, pos: "bottom-12 right-2", dur: 5.5 },
//   { label: "Scikit-learn", Icon: Brain, pos: "bottom-4 left-2", dur: 6.5 },
// ];

// function ProfileImage() {
//   const [failed, setFailed] = useState(false);
//   return (
//     <div className="relative grid size-56 place-items-center rounded-full border-2 border-violet/70 bg-ink-800 sm:size-64">
//       <div className="absolute -inset-3 rounded-full border border-dashed border-azure/50" aria-hidden="true" />
//       {failed ? (
//         <span className="font-display text-5xl font-semibold text-mist" aria-label="Profile photo placeholder">
//           {site.initials}
//         </span>
//       ) : (
//         <img
//           src="/profile.jpg"
//           alt={`Portrait of ${site.name}`}
//           onError={() => setFailed(true)}
//           className="size-full rounded-full object-cover"
//         />
//       )}
//     </div>
//   );
// }

// export function Hero() {
//   const role = useTypewriter(site.roles);

//   return (
//     <section id="home" aria-labelledby="home-title" className="relative isolate overflow-hidden">
//       <HeroBackdrop />
//       <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
//         <div>
//           <motion.h1
//             id="home-title"
//             initial={{ opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl"
//           >
//             Hi, I'm {site.name}
//           </motion.h1>

//           <p className="mt-5 h-8 font-display text-xl text-cyan sm:text-2xl" aria-label={site.roles.join(", ")}>
//             <span aria-hidden="true">
//               {role}
//               <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-cyan align-middle">&nbsp;</span>
//             </span>
//           </p>

//           <p className="mt-4 text-sm text-mist sm:text-base">{site.tagline}</p>
//           <p className="mt-5 max-w-xl text-base leading-relaxed text-fog/90">
//             I transform raw data into meaningful insights and build intelligent solutions using Python, SQL, Data
//             Analytics, and Machine Learning.
//           </p>

//           <div className="mt-8 flex flex-wrap gap-3">
//             <Button href="#projects">
//               Explore my projects <ArrowDown className="size-4" aria-hidden="true" />
//             </Button>
//             <Button href={env.resumePath} variant="outline" download>
//               Download resume
//             </Button>
//           </div>

//           <div className="mt-8 flex gap-2">
//             {socialLinks.map((link) => (
//               <SocialIcon key={link.label} link={link} />
//             ))}
//           </div>
//         </div>

//         <div className="relative mx-auto grid h-80 w-72 place-items-center sm:h-96 sm:w-96">
//           <ProfileImage />
//           {floating.map(({ label, Icon, pos, dur }) => (
//             <motion.div
//               key={label}
//               aria-hidden="true"
//               className={`glass absolute flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-fog ${pos}`}
//               animate={{ y: [0, -8, 0] }}
//               transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
//             >
//               <Icon className="size-4 text-cyan" />
//               {label}
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
