export default function ProjectCard({ project, onDelete }) {
  return (
    <article className="card">
      <img src={project.image} alt={project.title} />
      <div className="card-body">
        <span className="badge">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <button className="btn-delete" onClick={() => onDelete(project.id)}>Delete</button>
      </div>
    </article>
  );
}