import { env } from "../lib/env";
import type { NavItem, SocialLink } from "../types";

export const site = {
  name: "Shivam Chavhan",
  initials: "SC",
  tagline: "Data Science | Data Analytics | Machine Learning | Python Development",
  roles: ["Data Scientist", "Data Analyst", "Python Developer", "Machine Learning Engineer"],
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: env.github, icon: "github" },
  { label: "LinkedIn", href: env.linkedin, icon: "linkedin" },
  { label: "Email", href: env.email ? `mailto:${env.email}` : "", icon: "mail" },
];
