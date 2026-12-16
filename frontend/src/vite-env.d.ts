
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_SITE_URL: string;
  readonly VITE_CONTACT_EMAIL: string;
  readonly VITE_PHONE: string;
  readonly VITE_GITHUB_URL: string;
  readonly VITE_LINKEDIN_URL: string;
  readonly VITE_RESUME_PATH: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// first change 

// /// <reference types="vite/client" />

// interface ImportMetaEnv {
//   readonly VITE_API_URL: string;
//   readonly VITE_SITE_URL: string;
//   readonly VITE_CONTACT_EMAIL: string;
//   readonly VITE_GITHUB_URL: string;
//   readonly VITE_LINKEDIN_URL: string;
//   readonly VITE_RESUME_PATH: string;
// }

// interface ImportMeta {
//   readonly env: ImportMetaEnv;
// }
