
import { useParams, Link } from "react-router-dom";
import employees from "../data/employees";
import "./Pages.css";

function EmployeeDetails() {

  const { id } = useParams();

  const employee = employees.find(
    (item) => item.id === id
  );

  if (!employee) {
    return (
      <section className="page-wrapper">
        <h1 className="page-title">
          Employee Not Found
        </h1>

        <Link to="/employees" className="page-button">
          Back to Employees
        </Link>
      </section>
    );
  }

  return (
    <section className="page-wrapper">

      <p className="page-tag">EMPLOYEE PROFILE</p>

      <h1 className="page-title">
        Employee <span>Details</span>
      </h1>

      <div className="employee-profile-card">

        <div className="employee-avatar profile-avatar">
          {employee.name.charAt(0)}
        </div>

        <h2>{employee.name}</h2>

        <p className="profile-id">{employee.id}</p>

        <div className="profile-info">

          <div className="profile-item">
            <span>Department</span>
            <strong>{employee.department}</strong>
          </div>

          <div className="profile-item">
            <span>Designation</span>
            <strong>{employee.designation}</strong>
          </div>

          <div className="profile-item">
            <span>Email</span>
            <strong>{employee.email}</strong>
          </div>

          <div className="profile-item">
            <span>Phone</span>
            <strong>{employee.phone}</strong>
          </div>

          <div className="profile-item">
            <span>Experience</span>
            <strong>{employee.experience}</strong>
          </div>

          <div className="profile-item">
            <span>Skills</span>
            <strong>{employee.skills}</strong>
          </div>

          <div className="profile-item">
            <span>Location</span>
            <strong>{employee.location}</strong>
          </div>

        </div>

        <Link to="/employees" className="page-button back-button">
          ← Back to Employees
        </Link>

      </div>
    </section>
  );
}

export default EmployeeDetails;
