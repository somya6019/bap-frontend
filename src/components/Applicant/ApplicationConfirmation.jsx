import { Link, useNavigate, useLocation } from "react-router-dom";
import React from "react";
import "../Applicant/ApplicantDashboard.css";

const ApplicationConfirmation = () => {
  const location = useLocation();
  const applicationId = location?.state?.applicationId;

  return (
    <div className="dashboard-container">
      {/* Header Section */}
      <div className="dashboard-header">
        <h1>Your application is successfully submitted!</h1>
        <h2>
          {" "}
          {applicationId ? `Your application ID is: ${applicationId}` : ""}
        </h2>
      </div>

      {/* Stats Cards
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
      </div> */}

      {/* Information Section */}
      <div className="dashboard-info">
        <h2>Onboarding Process</h2>
        <ul>
          <li style={{ color: "green", fontWeight: "bold" }}>
            ✔ Submit Application
          </li>
          <li style={{ color: "green", fontWeight: "bold" }}>
            ✔ Upload Required Documents
          </li>
          <li>✔ Review & Verification</li>
          <li>✔ Approval & Confirmation</li>
        </ul>
      </div>
    </div>
  );
};

export default ApplicationConfirmation;
