export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  github_url: string | null;
  demo_url: string | null;
  image_url: string | null;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}
