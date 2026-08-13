import { projects } from "@/data/projects";
import ProjectSection from "./ProjectSection";

export default function Projects() {
  return (
    <div id="projects">
      {projects.map((project) => (
        <ProjectSection key={project.slug} project={project} />
      ))}
    </div>
  );
}
