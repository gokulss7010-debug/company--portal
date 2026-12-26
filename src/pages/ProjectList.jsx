
function ProjectList() {
  const projects = [
    {
      id: 1,
      name: "Website Redesign",
      description: "Creating a modern and responsive company website.",
      team: "5 Members",
      progress: "85%",
      status: "In Progress"
    },
    {
      id: 2,
      name: "Employee Management",
      description: "Developing an employee management dashboard.",
      team: "4 Members",
      progress: "65%",
      status: "In Progress"
    },
    {
      id: 3,
      name: "Mobile Application",
      description: "Building a user-friendly mobile application.",
      team: "6 Members",
      progress: "100%",
      status: "Completed"
    },
    {
      id: 4,
      name: "E-Commerce Platform",
      description: "Developing an online shopping platform.",
      team: "3 Members",
      progress: "40%",
      status: "In Progress"
    }
  ];

  return (
    <div>
      <h1>Our Projects</h1>
      <p>Track and manage all company projects.</p>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <h2>{project.name}</h2>

            <p>{project.description}</p>

            <p>👥 {project.team}</p>

            <h3>Progress: {project.progress}</h3>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: project.progress }}
              ></div>
            </div>

            <span className={
              project.status === "Completed" ? "active" : "inactive"
            }>
              {project.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectList;
