import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { navItems, site } from "../../data/site";
import { useActiveSection } from "../../hooks/useActiveSection";
import { env } from "../../lib/env";
import { cn } from "../../lib/cn";
import { Button } from "../ui/Button";

const ids = navItems.map((item) => item.id);
const resumeFileName = "Shivam_Chavhan_Resume.pdf";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  return (
    <header className="glass sticky top-0 z-50 border-x-0 border-t-0">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="font-display text-lg font-semibold text-white">
          {site.initials}
          <span className="text-azure">.</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm transition-colors",
                  active === item.id ? "text-white" : "text-mist hover:text-white",
                )}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-md bg-azure/15"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Button href={env.resumePath} download={resumeFileName}>
              <Download className="size-4" aria-hidden="true" />
              Download resume
            </Button>
          </div>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg border border-line text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-md px-3 py-2.5 text-sm",
                      active === item.id ? "bg-azure/15 text-white" : "text-mist",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 sm:hidden">
                <Button href={env.resumePath} download={resumeFileName} className="w-full">
                  <Download className="size-4" aria-hidden="true" />
                  Download resume
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}



// first change



// import { Download, Menu, X } from "lucide-react";
// import { AnimatePresence, motion } from "motion/react";
// import { useState } from "react";

// import { navItems, site } from "../../data/site";
// import { useActiveSection } from "../../hooks/useActiveSection";
// import { env } from "../../lib/env";
// import { cn } from "../../lib/cn";
// import { Button } from "../ui/Button";

// const ids = navItems.map((item) => item.id);

// export function Navbar() {
//   const [open, setOpen] = useState(false);
//   const active = useActiveSection(ids);

//   return (
//     <header className="glass sticky top-0 z-50 border-x-0 border-t-0">
//       <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
//         <a href="#home" className="font-display text-lg font-semibold text-white">
//           {site.initials}
//           <span className="text-azure">.</span>
//         </a>

//         <ul className="hidden items-center gap-1 lg:flex">
//           {navItems.map((item) => (
//             <li key={item.id}>
//               <a
//                 href={`#${item.id}`}
//                 aria-current={active === item.id ? "page" : undefined}
//                 className={cn(
//                   "relative rounded-md px-3 py-2 text-sm transition-colors",
//                   active === item.id ? "text-white" : "text-mist hover:text-white",
//                 )}
//               >
//                 {active === item.id && (
//                   <motion.span
//                     layoutId="nav-active"
//                     className="absolute inset-0 -z-10 rounded-md bg-azure/15"
//                     transition={{ type: "spring", stiffness: 400, damping: 32 }}
//                   />
//                 )}
//                 {item.label}
//               </a>
//             </li>
//           ))}
//         </ul>

//         <div className="flex items-center gap-2">
//           <div className="hidden sm:block">
//             <Button href={env.resumePath} download>
//               <Download className="size-4" aria-hidden="true" />
//               Download resume
//             </Button>
//           </div>
//           <button
//             type="button"
//             className="grid size-10 place-items-center rounded-lg border border-line text-white lg:hidden"
//             aria-label={open ? "Close menu" : "Open menu"}
//             aria-expanded={open}
//             aria-controls="mobile-menu"
//             onClick={() => setOpen((v) => !v)}
//           >
//             {open ? <X className="size-5" /> : <Menu className="size-5" />}
//           </button>
//         </div>
//       </nav>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             id="mobile-menu"
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             className="overflow-hidden border-t border-line lg:hidden"
//           >
//             <ul className="flex flex-col gap-1 px-5 py-4">
//               {navItems.map((item) => (
//                 <li key={item.id}>
//                   <a
//                     href={`#${item.id}`}
//                     onClick={() => setOpen(false)}
//                     className={cn(
//                       "block rounded-md px-3 py-2.5 text-sm",
//                       active === item.id ? "bg-azure/15 text-white" : "text-mist",
//                     )}
//                   >
//                     {item.label}
//                   </a>
//                 </li>
//               ))}
//               <li className="pt-2 sm:hidden">
//                 <Button href={env.resumePath} download className="w-full">
//                   <Download className="size-4" aria-hidden="true" />
//                   Download resume
//                 </Button>
//               </li>
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }
