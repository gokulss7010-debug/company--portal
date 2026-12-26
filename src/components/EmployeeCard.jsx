
import { Link } from "react-router-dom";
import "./EmployeeCard.css";

function EmployeeCard({ name, id, department, designation }) {
  return (
    <div className="employee-card">
      <div className="employee-avatar">
        {name.charAt(0)}
      </div>

      <h2>{name}</h2>

      <p className="employee-id">{id}</p>

      <div className="employee-details">
        <p><strong>Department:</strong> {department}</p>
        <p><strong>Designation:</strong> {designation}</p>
      </div>

      <Link
        to={`/employees/${id}`}
        className="view-details"
      >
        View Details →
      </Link>
    </div>
  );
}

export default EmployeeCard;
