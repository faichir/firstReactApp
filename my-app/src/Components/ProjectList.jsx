import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects, onDelete }) {
  if (projects.length === 0) {
    return <p className="empty">No projects found. Try a different search.</p>;
  }
  return (
    <section className="grid" id="projects">
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} onDelete={onDelete} />
      ))}
    </section>
  );
}