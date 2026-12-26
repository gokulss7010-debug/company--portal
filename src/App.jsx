
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import EmployeeCard from "./components/EmployeeCard";
import ProjectCard from "./components/ProjectCard";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import EmployeeDetails from "./pages/EmployeeDetails";
import Projects from "./pages/Projects";

import employees from "./data/employees";
import projects from "./data/projects";

import "./App.css";

function Employees() {
  return (
    <section className="employees-section">
      <h1>Our Team Members</h1>
      <p>Meet the talented people behind our success.</p>

      <div className="employee-container">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            {...employee}
          />
        ))}
      </div>
    </section>
  );
}

function Dashboard() {
  return (
    <section className="page-wrapper">
      <p className="page-tag">NEXORA DASHBOARD</p>

      <h1 className="page-title">
        Company <span>Dashboard</span>
      </h1>

      <p className="page-description">
        Manage employees and explore company projects.
      </p>

      <h2 className="dashboard-heading">Our Employees</h2>

      <div className="employee-container">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            {...employee}
          />
        ))}
      </div>

      <h2 className="dashboard-heading">Our Projects</h2>

      <div className="project-container">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            {...project}
          />
        ))}
      </div>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/employees" element={<Employees />} />
            <Route path="/employees/:id" element={<EmployeeDetails />} />

            <Route path="/projects" element={<Projects />} />

            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 NEXORA. All Rights Reserved.</p>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;
