
import "./ProjectCard.css";

function ProjectCard({ id, name, category, status, description }) {
  return (
    <div className="project-card">
      <div className="project-icon">🚀</div>

      <h2>{name}</h2>

      <p className="project-id">{id}</p>

      <p><strong>Category:</strong> {category}</p>

      <p><strong>Status:</strong> {status}</p>

      <p className="project-description">{description}</p>
    </div>
  );
}

export default ProjectCard;
