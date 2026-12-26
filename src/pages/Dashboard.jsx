
function Dashboard() {
  return (
    <div>
      <h1>Employee Dashboard</h1>
      <p>Welcome to your Employee Management System!</p>

      <div className="dashboard-cards">
        <div className="stat-card">
          <h2>120</h2>
          <p>Total Employees</p>
        </div>

        <div className="stat-card">
          <h2>15</h2>
          <p>Total Projects</p>
        </div>

        <div className="stat-card">
          <h2>95</h2>
          <p>Active Employees</p>
        </div>

        <div className="stat-card">
          <h2>8</h2>
          <p>Completed Projects</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
