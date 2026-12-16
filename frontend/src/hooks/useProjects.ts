import { useEffect, useState } from "react";

import { fallbackProjects, withLinks } from "../data/projects";
import { getProjects } from "../lib/api";
import type { Project } from "../types";

export function useProjects(): Project[] {
  const [projects, setProjects] = useState<Project[]>(() => fallbackProjects.map(withLinks));

  useEffect(() => {
    let cancelled = false;
    getProjects()
      .then((data) => {
        if (!cancelled && data.length > 0) setProjects(data.map(withLinks));
      })
      .catch(() => undefined); // keep fallback data if the backend is asleep or offline
    return () => {
      cancelled = true;
    };
  }, []);

  return projects;
}
