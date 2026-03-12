import { Link, useNavigate } from "react-router-dom";
import React from "react";
// import "./TechCentre.css";
import "./TechCentreDashboard.css";

const TechCentreDashboard = () => {
  const navigate = useNavigate();
  const handleStartRegistration = () => {
    navigate("/dashboard/application");
  };

  return (
    <div className="dashboard-container">
      {/* Header Section */}
      <div className="dashboard-header">
        <h1>Welcome to Tech Centre Portal</h1>
        <p>Start your onboarding process easily and track your progress.</p>
        <button className="primary-btn" onClick={handleStartRegistration}>
          Start Registration
        </button>
      </div>

      {/* Stats Cards */}
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Applications</h3>
          <p className="card-value">12</p>
        </div>

        <div className="dashboard-card">
          <h3>Pending</h3>
          <p className="card-value">5</p>
        </div>

        <div className="dashboard-card">
          <h3>Approved</h3>
          <p className="card-value">6</p>
        </div>

        <div className="dashboard-card">
          <h3>Rejected</h3>
          <p className="card-value">1</p>
        </div>
      </div>

      {/* Information Section */}
      <div className="dashboard-info">
        <h2>Onboarding Process</h2>
        <ul>
          <li>✔ Submit Application</li>
          <li>✔ Upload Required Documents</li>
          <li>✔ Review & Verification</li>
          <li>✔ Approval & Confirmation</li>
        </ul>
      </div>
    </div>
  );
};

export default TechCentreDashboard;
