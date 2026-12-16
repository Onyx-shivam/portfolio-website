import { ExternalLink } from "lucide-react";

import { GithubIcon } from "../components/common/BrandIcons";
import { ProjectCard } from "../components/common/ProjectCard";
import { Section } from "../components/layout/Section";
import { Reveal } from "../components/ui/Reveal";
import { useProjects } from "../hooks/useProjects";
import { env } from "../lib/env";

export function Projects() {
  const projects = useProjects();

  return (
    <Section id="projects" title="Featured projects" subtitle="Machine learning apps I've built and deployed.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 0.07}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <a
          href={env.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-violet px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet/15"
        >
          <GithubIcon className="size-4" />
          View all projects on GitHub
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </Reveal>
    </Section>
  );
}

// first change 

// import { ProjectCard } from "../components/common/ProjectCard";
// import { Section } from "../components/layout/Section";
// import { Reveal } from "../components/ui/Reveal";
// import { useProjects } from "../hooks/useProjects";

// export function Projects() {
//   const projects = useProjects();

//   return (
//     <Section id="projects" title="Featured projects" subtitle="Data analysis and machine learning work I've built.">
//       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {projects.map((project, i) => (
//           <Reveal key={project.slug} delay={(i % 3) * 0.07}>
//             <ProjectCard project={project} />
//           </Reveal>
//         ))}
//       </div>
//     </Section>
//   );
// }
