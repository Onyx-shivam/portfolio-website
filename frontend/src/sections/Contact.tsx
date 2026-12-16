import { Mail, Phone } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "../components/common/BrandIcons";
import { ContactForm } from "../components/common/ContactForm";
import { Section } from "../components/layout/Section";
import { GlassCard } from "../components/ui/GlassCard";
import { env } from "../lib/env";

const rows = [
  { label: "Email", value: env.email, href: env.email ? `mailto:${env.email}` : "", Icon: Mail, hint: "VITE_CONTACT_EMAIL", external: false },
  { label: "Phone", value: env.phone, href: env.phone ? `tel:${env.phone.replace(/\s+/g, "")}` : "", Icon: Phone, hint: "VITE_PHONE", external: false },
  { label: "LinkedIn", value: env.linkedin, href: env.linkedin, Icon: LinkedinIcon, hint: "VITE_LINKEDIN_URL", external: true },
  { label: "GitHub", value: env.github, href: env.github, Icon: GithubIcon, hint: "VITE_GITHUB_URL", external: true },
];

export function Contact() {
  return (
    <Section id="contact" title="Contact" subtitle="Open to entry-level data and IT roles. Send me a message.">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <GlassCard className="relative">
          <ContactForm />
        </GlassCard>

        <GlassCard className="h-fit">
          <h3 className="mb-4 font-semibold text-white">Find me online</h3>
          <ul className="space-y-4">
            {rows.map(({ label, value, href, Icon, hint, external }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-azure/15 text-azure">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-mist">{label}</p>
                  {value ? (
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="block truncate text-sm text-fog hover:text-white"
                    >
                      {value.replace(/^https?:\/\//, "")}
                    </a>
                  ) : import.meta.env.DEV ? (
                    <p className="text-sm text-mist/70">Set {hint} in .env</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </Section>
  );
}

// First change 

// import { Mail } from "lucide-react";

// import { GithubIcon, LinkedinIcon } from "../components/common/BrandIcons";
// import { ContactForm } from "../components/common/ContactForm";
// import { Section } from "../components/layout/Section";
// import { GlassCard } from "../components/ui/GlassCard";
// import { env } from "../lib/env";

// const rows = [
//   { label: "Email", value: env.email, href: env.email ? `mailto:${env.email}` : "", Icon: Mail, hint: "VITE_CONTACT_EMAIL" },
//   { label: "LinkedIn", value: env.linkedin, href: env.linkedin, Icon: LinkedinIcon, hint: "VITE_LINKEDIN_URL" },
//   { label: "GitHub", value: env.github, href: env.github, Icon: GithubIcon, hint: "VITE_GITHUB_URL" },
// ];

// export function Contact() {
//   return (
//     <Section id="contact" title="Contact" subtitle="Open to entry-level data and IT roles. Send me a message.">
//       <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
//         <GlassCard className="relative">
//           <ContactForm />
//         </GlassCard>

//         <GlassCard className="h-fit">
//           <h3 className="mb-4 font-semibold text-white">Find me online</h3>
//           <ul className="space-y-4">
//             {rows.map(({ label, value, href, Icon, hint }) => (
//               <li key={label} className="flex items-center gap-3">
//                 <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-azure/15 text-azure">
//                   <Icon className="size-5" />
//                 </span>
//                 <div className="min-w-0">
//                   <p className="text-xs text-mist">{label}</p>
//                   {value ? (
//                     <a
//                       href={href}
//                       target={label === "Email" ? undefined : "_blank"}
//                       rel="noopener noreferrer"
//                       className="block truncate text-sm text-fog hover:text-white"
//                     >
//                       {value.replace(/^https?:\/\//, "")}
//                     </a>
//                   ) : import.meta.env.DEV ? (
//                     <p className="text-sm text-mist/70">Set {hint} in .env</p>
//                   ) : null}
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </GlassCard>
//       </div>
//     </Section>
//   );
// }
