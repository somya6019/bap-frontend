import React from "react";
import ApplicantsList from "./ApplicantsList";
import "./ApplicantsPopup.css";

const ApplicantsPopup = ({ show, onClose }) => {

  if (!show) return null;

  return (
    <div className="popup-overlay">

      <div className="popup-container">

        <div className="popup-header">
          <h3>Applicants Details</h3>

          <button
            className="close-btn"
            onClick={onClose}
          >
            X
          </button>

        </div>

        <div className="popup-body">

          <ApplicantsList />

        </div>

      </div>

    </div>
  );
};

export default ApplicantsPopup;