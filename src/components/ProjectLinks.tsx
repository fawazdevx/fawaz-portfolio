import { ArrowUpRight } from "lucide-react";
import { GithubIcon as Github } from "./BrandIcons";
import type { Project } from "@/data/portfolio";

export default function ProjectLinks({ project, compact }: { project: Project; compact?: boolean }) {
  const size = compact ? "!px-4 !py-2 text-sm" : "";
  return (
    <div className="flex flex-wrap gap-2">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className={`btn btn-primary ${size}`}>
          Open project <ArrowUpRight size={15} />
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className={`btn btn-ghost ${size}`}>
          <Github size={15} /> Source
        </a>
      )}
    </div>
  );
}
