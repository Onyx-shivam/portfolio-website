import { ExternalLink } from "lucide-react";
import { useState } from "react";
import type { MouseEvent } from "react";

import type { Project } from "../../types";
import { Chip } from "../ui/Chip";
import { GithubIcon } from "./BrandIcons";
import { ProjectCover } from "./ProjectCover";

const linkClass =
  "inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm transition-colors";

export function ProjectCard({ project }: { project: Project }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  // A real screenshot saved at public/projects/<slug>.png replaces the illustrated cover automatically.
  const imageSrc = project.image_url ?? `/projects/${project.slug}.png`;

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <article
      onMouseMove={onMove}
      className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(260px circle at var(--mx) var(--my), rgb(59 130 246 / 0.16), transparent 70%)" }}
      />

      <div className="relative aspect-video overflow-hidden bg-ink-700">
        <ProjectCover slug={project.slug} />
        <img
          src={imageSrc}
          alt={imageLoaded ? `Screenshot of ${project.title}` : ""}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(false)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
        />
      </div>

      <div className="relative flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-mist">{project.description}</p>

        {project.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.github_url ? (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} border-azure text-white hover:bg-azure/15`}
            >
              <GithubIcon className="size-4" /> GitHub
            </a>
          ) : (
            <span
              className={`${linkClass} cursor-not-allowed border-line text-mist/70`}
              title="Repository link will be added soon"
            >
              <GithubIcon className="size-4" /> GitHub link soon
            </span>
          )}
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} border-violet text-white hover:bg-violet/15`}
            >
              <ExternalLink className="size-4" aria-hidden="true" /> Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}



//  First change 



// import { BarChart3, ExternalLink } from "lucide-react";
// import { useState } from "react";
// import type { MouseEvent } from "react";

// import type { Project } from "../../types";
// import { Chip } from "../ui/Chip";
// import { GithubIcon } from "./BrandIcons";

// const linkClass =
//   "inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm transition-colors";

// export function ProjectCard({ project }: { project: Project }) {
//   const [imageFailed, setImageFailed] = useState(false);
//   const imageSrc = project.image_url ?? `/projects/${project.slug}.png`;

//   const onMove = (e: MouseEvent<HTMLElement>) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
//     e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
//   };

//   return (
//     <article
//       onMouseMove={onMove}
//       className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl"
//     >
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
//         style={{ background: "radial-gradient(260px circle at var(--mx) var(--my), rgb(59 130 246 / 0.16), transparent 70%)" }}
//       />

//       <div className="grid aspect-video place-items-center bg-ink-700">
//         {imageFailed ? (
//           <BarChart3 className="size-10 text-line" aria-hidden="true" />
//         ) : (
//           <img
//             src={imageSrc}
//             alt={`Screenshot of ${project.title}`}
//             loading="lazy"
//             onError={() => setImageFailed(true)}
//             className="size-full object-cover"
//           />
//         )}
//       </div>

//       <div className="relative flex flex-1 flex-col p-5">
//         <h3 className="text-lg font-semibold text-white">{project.title}</h3>
//         <p className="mt-2 text-sm leading-relaxed text-mist">{project.description}</p>

//         {project.tags.length > 0 && (
//           <ul className="mt-4 flex flex-wrap gap-2">
//             {project.tags.map((t) => (
//               <Chip key={t}>{t}</Chip>
//             ))}
//           </ul>
//         )}

//         <div className="mt-auto flex flex-wrap gap-2 pt-5">
//           {project.github_url ? (
//             <a
//               href={project.github_url}
//               target="_blank"
//               rel="noopener noreferrer"
//               className={`${linkClass} border-azure text-white hover:bg-azure/15`}
//             >
//               <GithubIcon className="size-4" /> GitHub
//             </a>
//           ) : (
//             <span
//               className={`${linkClass} cursor-not-allowed border-line text-mist/70`}
//               title="Repository link will be added soon"
//             >
//               <GithubIcon className="size-4" /> GitHub link soon
//             </span>
//           )}
//           {project.demo_url && (
//             <a
//               href={project.demo_url}
//               target="_blank"
//               rel="noopener noreferrer"
//               className={`${linkClass} border-violet text-white hover:bg-violet/15`}
//             >
//               <ExternalLink className="size-4" aria-hidden="true" /> Live demo
//             </a>
//           )}
//         </div>
//       </div>
//     </article>
//   );
// }
