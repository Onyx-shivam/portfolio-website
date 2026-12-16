import { Mail } from "lucide-react";

import type { SocialLink } from "../../types";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const icons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
} as const;

export function SocialIcon({ link }: { link: SocialLink }) {
  const Icon = icons[link.icon];
  const missing = !link.href;
  return (
    <a
      href={missing ? undefined : link.href}
      target={link.icon === "mail" || missing ? undefined : "_blank"}
      rel="noopener noreferrer"
      aria-label={missing ? `${link.label} (link not added yet)` : link.label}
      aria-disabled={missing}
      title={missing ? `${link.label}: add your link in .env` : link.label}
      className={`grid size-10 place-items-center rounded-full border border-line text-mist transition-colors hover:border-azure hover:text-white ${missing ? "cursor-not-allowed opacity-40 hover:border-line hover:text-mist" : ""}`}
    >
      <Icon className="size-5" />
    </a>
  );
}
