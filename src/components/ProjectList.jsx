import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

export default function ProjectList({ projects }) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 border-t border-stone-800 pt-12 lg:scroll-mt-20"
    >
      <SectionHeading id="projects" title="Projects" />
      <div className="mt-8 divide-y divide-stone-800">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
