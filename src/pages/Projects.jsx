
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";
import "./Pages.css";

function Projects() {
  return (
    <section className="page-wrapper">
      <p className="page-tag">OUR WORK</p>

      <h1 className="page-title">
        Our <span>Projects</span>
      </h1>

      <p className="page-description">
        Explore the projects developed by our talented team.
      </p>

      <div className="project-container">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            name={project.name}
            category={project.category}
            status={project.status}
            description={project.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
