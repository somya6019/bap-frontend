import { Link, useNavigate } from "react-router-dom";
import React from "react";
import "./OnboardingOfficerDashboard.css";
import { useState } from "react";
import ApplicantsPopup from "../../components/Pages/Application/ApplicantsPopup";

const OnboardingOfficerDashboard = () => {
  const navigate = useNavigate();
  const handleStartRegistration = () => {
    navigate("/dashboard/application");
  };
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="dashboard-container">
      
      {/* Header Section */}
      <div className="dashboard-header">
        <h1>Welcome to ONBOARDING OFFICER Portal</h1>
        <p>Start your onboarding process easily and track your progress.</p>
        {/* <button className="primary-btn" onClick={handleStartRegistration}>
           Review Applicants
        </button> */}
        <button
        onClick={() => setShowPopup(true)}
        className="primary-btn"
      >
        Review Applicants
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
      {/* <div className="dashboard-info">
        <h2>Onboarding Process</h2>
        <ul>
          <li>✔ Submit Application</li>
          <li>✔ Upload Required Documents</li>
          <li>✔ Review & Verification</li>
          <li>✔ Approval & Confirmation</li>
        </ul>
      </div> */}

      {/* Action Buttons */}

      <div className="dashboard-info">
        <h2>UIDAI Onboarding Officer Functions</h2>
        {/* <button
        className="primary-btn"
        onClick={() => navigate("/applicantsList")}
        >
        Review Applications
        </button> */}
       <button
        onClick={() => setShowPopup(true)}
        className="primary-btn"
      >
        Review Applications
      </button>


      <ApplicantsPopup
        show={showPopup}
        onClose={() => setShowPopup(false)}
      />
        <button
          className="primary-btn"
          onClick={() => navigate("/dashboard/approval-letter")}
        >
          Issue Approval Letter
        </button>

        <button
          className="primary-btn"
          onClick={() => navigate("/dashboard/invoice-upload")}
        >
          Upload Invoice
        </button>

        <button
          className="primary-btn"
          onClick={() => navigate("/dashboard/comments")}
        >
          Send Comments
        </button>
             <button
          className="primary-btn"
          onClick={() => navigate("/dashboard/comments")}
        >
          Workflow Movement
        </button>
             <button
          className="primary-btn"
          onClick={() => navigate("/dashboard/comments")}
        >
          Take Next Steps
        </button>
 
      </div>


      {/* Applications Review Table */}

      <div className="dashboard-info">

        <h2>Applications Pending Review</h2>

        <table className="officer-table">

          <thead>
            <tr>
              <th>Application ID</th>
              <th>Applicant Name</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>APP001</td>
              <td>ABC Company</td>
              <td>Pending</td>
              <td>

                <button
                  className="primary-btn"
                  onClick={() =>
                    navigate("/dashboard/application-details/1")
                  }
                >
                  Review
                </button>

              </td>
            </tr>


            <tr>
              <td>APP002</td>
              <td>XYZ Pvt Ltd</td>
              <td>Under Review</td>
              <td>

                <button
                  className="primary-btn"
                  onClick={() =>
                    navigate("/dashboard/application-details/2")
                  }
                >
                  Review
                </button>

              </td>
            </tr>


          </tbody>

        </table>

      </div>


    </div>
  );
};

export default OnboardingOfficerDashboard;
