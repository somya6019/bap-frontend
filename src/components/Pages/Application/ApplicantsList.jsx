import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import {
  getAllApplicants,
  getApplicantsbyid,
} from "../../../apis/applicationForm/applicationAPIs";
import "./ApplicantsList.css";
import { useNavigate } from "react-router-dom";

const ApplicantsList = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  // Navigate for both View and Edit with fetched data
  const handleApplicantAction = (row, mode) => {
    navigate("/applicant/application", {
      state: {
        application_id: row.application_id,
        viewMode: mode === "view",
      },
    });
    // try {
    // // API se data fetch karo
    // const res = await getApplicantsbyid(row.application_id);
    // console.log("Full Response:", res);

    // // API response se data extract karo
    // let apiData = res?.data || res;
    // let applicantData = apiData?.application || apiData;

    // Full data ke saath navigate karo
    //   navigate("/applicant/application", {
    //     state: {
    //       application_id: row.application_id,
    //       // applicantData: applicantData,
    //       // apiData: apiData,
    //       viewMode: mode === "view",
    //     },
    //   });
    // } catch (error) {
    //   console.error("Error fetching applicant:", error);
    // }
  };
  // const handleApplicantAction = async (row, mode) => {
  //   try {
  //     const res = await getApplicantsbyid(row.application_id);
  //     console.log("Full Response:", res);
  //     let applicantData =
  //       Array.isArray(res) ? res[0] :
  //         res?.data ? res.data :
  //           res;
  //     navigate("/applicant/application", {
  //       state: {
  //         applicantData: applicantData,
  //         viewMode: mode === "view"  // true for view, false for edit
  //       }
  //     });
  //   } catch (error) {
  //     console.error("Error fetching applicant:", error);
  //   }
  // };

  // const handleEdit = (row) => {
  //   console.log("Edit clicked:", row);
  //   setSelectedApplicant(row);
  //   setShowModal(true);
  // };
  // const handleEdit = (row) => {
  //   setSelectedApplicant(row);
  //   console.log("Edit clicked:", row);
  //   setViewMode(false);  // Editable mode
  //   setShowModal(true);
  // };
  // const handleEdit = async (row) => {
  //     console.log("Row Data:", row);
  //   console.log("qId:", row.qId);
  //   // const data = await getApplicantsbyid(row.qId);
  //   const data = await getApplicantsbyid(row.applicationId);
  //   setSelectedApplicant(data);
  //   setViewMode(false);
  //   setShowModal(true);
  // };

  const navigate = useNavigate();

  const handleViewClick = (row) => {
    navigate("/applicant-view/application", {
      state: {
        applicantData: row,
        viewMode: true,
      },
    });
  };

  const handleEditClick = (row) => {
    navigate("/applicant-edit/application", {
      state: {
        applicantData: row,
        viewMode: false,
      },
    });
  };
  const handleEdit = async (row) => {
    const res = await getApplicantsbyid(row.application_id);
    console.log("Full Response:", res);
    //Mainak
    // Extract application data from API response
    let apiData = res?.data || res;
    let applicantData = apiData?.application || apiData;
    //Mainak

    // if (Array.isArray(res)) {
    //   applicantData = res[0];
    // } else if (res.data) {
    //   applicantData = res.data;
    // } else {
    //   applicantData = res;
    // }

    setSelectedApplicant(applicantData);
    setViewMode(false);
    setShowModal(true);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedApplicant((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = () => {
    console.log("Updated Data:", selectedApplicant);
    setShowModal(false);
  };

  useEffect(() => {
    loadApplicants();
  }, []);

  const loadApplicants = async () => {
    try {
      setLoading(true);
      const res = await getAllApplicants();
      console.log("API Response:", res);
      setData(res?.data || []);
    } catch (error) {
      console.error("Error loading applicants:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  // const handleDelete = (id) => {
  //   if (window.confirm("Are you sure you want to delete?")) {
  //     console.log("Delete ID:", id);
  //   }
  // };
  const [viewMode, setViewMode] = useState(false);

  //   const handleView = (row) => {
  //   setSelectedApplicant(row);
  //   setViewMode(true);   // Read only mode
  //   setShowModal(true);
  // };
  // const handleView = (row) => {
  //   navigate("/application-form", {
  //     state: {
  //       applicantData: row,
  //       viewMode: true
  //     }
  //   });
  // };
  const columns = [
    {
      name: "Application No",
      selector: (row) => row.application_no || "-",
      sortable: true,
    },
    {
      name: "Applicant Name",
      selector: (row) => row.applicant_name || "-",
      sortable: true,
    },
    {
      name: "License No",
      selector: (row) => row.license_no || "-",
    },
    {
      name: "TAN",
      selector: (row) => row.tan_account_number || "-",
    },
    {
      name: "State",
      selector: (row) => row.state_name || "-",
    },
    {
      name: "Actions",
      style: {
        minWidth: "200px",
        maxWidth: "220px",
      },
      cell: (row) => (
        <div className="action-buttons">
          {/* <button className="action-btn btn-view" onClick={() => handleViewClick(row)}>
            View
          </button>
          <button className="action-btn btn-edit" onClick={() => handleEditClick(row)}>
            Edit
          </button> */}

          <button onClick={() => handleApplicantAction(row, "view")}>
            View
          </button>

          <button onClick={() => handleApplicantAction(row, "edit")}>
            Edit
          </button>
          {/* <button
            className="action-btn btn-edit"
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(row);
            }}
            type="button"
          >
            Edit
          </button> */}
          <button
            className="action-btn btn-view"
            onClick={() => handleViewClick(row)}
          >
            Take
          </button>
          <div></div>
        </div>
      ),
    },
  ];

  const ExpandedComponent = ({ data }) => (
    <div className="expanded-container">
      <h5 className="expanded-title">Contact Details</h5>

      {Array.isArray(data.contacts) && data.contacts.length > 0 ? (
        <table className="contact-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Designation</th>
              <th>Email</th>
              <th>Mobile</th>
            </tr>
          </thead>
          <tbody>
            {data.contacts.map((contact, index) => (
              <tr key={index}>
                <td>{contact.contact_name || "-"}</td>
                <td>{contact.designation || "-"}</td>
                <td>{contact.email_id || "-"}</td>
                <td>{contact.mobile_no || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="no-contacts">No Contacts Available</p>
      )}
    </div>
  );

  return (
    <div className="applicants-container">
      <h2 className="applicants-title">Applicants Details</h2>

      <div className="data-table-wrapper">
        <DataTable
          columns={columns}
          data={Array.isArray(data) ? data : []}
          keyField="application_id"
          progressPending={loading}
          pagination
          highlightOnHover
          striped
          responsive
          expandableRows
          expandableRowsComponent={ExpandedComponent}
          noDataComponent="No Applicants Found"
          customStyles={customTableStyles}
        />
      </div>

      {showModal && selectedApplicant && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 className="modal-title">Update Application</h3>

            <div className="form-grid">
              <div>
                <label>Application No</label>
                <input
                  type="text"
                  name="application_no"
                  value={selectedApplicant.application_no || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>Applicant Name</label>
                <input
                  type="text"
                  name="applicant_name"
                  value={selectedApplicant.applicant_name || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>License No</label>
                <input
                  type="text"
                  name="license_no"
                  value={selectedApplicant.license_no || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>TAN</label>
                <input
                  type="text"
                  name="tan_account_number"
                  value={selectedApplicant.tan_account_number || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>State</label>
                <input
                  type="text"
                  name="state_name"
                  value={selectedApplicant.state_name || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>
            </div>
            <div className="form-grid">
              <div>
                <label>Registered Office Address</label>
                <input
                  type="text"
                  name="registered_office_address"
                  value={selectedApplicant.registered_office_address || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>State ID</label>
                <input
                  type="text"
                  name="state_id"
                  value={selectedApplicant.state_id || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>District ID</label>
                <input
                  type="text"
                  name="dist_id"
                  value={selectedApplicant.dist_id || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  value={selectedApplicant.pincode || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>GST Number</label>
                <input
                  type="text"
                  name="gst_registration_no"
                  value={selectedApplicant.gst_registration_no || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>
            </div>
            <div className="form-grid">
              <div>
                <label>Correspondence Address</label>
                <input
                  type="text"
                  name="correspondence_address"
                  value={selectedApplicant.correspondence_address || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>Correspondence State</label>
                <input
                  type="text"
                  name="correspondence_state_id"
                  value={selectedApplicant.correspondence_state_id || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>Correspondence District</label>
                <input
                  type="text"
                  name="correspondence_dist_id"
                  value={selectedApplicant.correspondence_dist_id || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>Correspondence Pincode</label>
                <input
                  type="text"
                  name="correspondence_pincode"
                  value={selectedApplicant.correspondence_pincode || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>Category ID</label>
                <input
                  type="text"
                  name="category_id"
                  value={selectedApplicant.category_id || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>
            </div>
            <div className="form-grid">
              <div>
                <label>Site Address</label>
                <input
                  type="text"
                  name="site_address"
                  value={selectedApplicant.site_address || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>Data Center POC</label>
                <input
                  type="text"
                  name="dc_poc_name"
                  value={selectedApplicant.dc_poc_name || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>DC Email</label>
                <input
                  type="text"
                  name="dc_email_id"
                  value={selectedApplicant.dc_email_id || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>DC Mobile</label>
                <input
                  type="text"
                  name="dc_mobile_no"
                  value={selectedApplicant.dc_mobile_no || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>Router Model</label>
                <input
                  type="text"
                  name="name_of_router_make_and_model_to_be_deployed"
                  value={
                    selectedApplicant.name_of_router_make_and_model_to_be_deployed ||
                    ""
                  }
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>
            </div>
            <div className="form-grid">
              <div>
                <label>DC DR Certification</label>
                <input
                  type="text"
                  name="dc_dr_certification_details"
                  value={selectedApplicant.dc_dr_certification_details || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>Audit Certificate</label>
                <input
                  type="text"
                  name="audit_certificate_details"
                  value={selectedApplicant.audit_certificate_details || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>Data Privacy Policy</label>
                <input
                  type="text"
                  name="data_privacy_policy"
                  value={selectedApplicant.data_privacy_policy || ""}
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>

              <div>
                <label>Fraud Monitoring</label>
                <input
                  type="text"
                  name="fraud_monitoring_capabilities_details"
                  value={
                    selectedApplicant.fraud_monitoring_capabilities_details ||
                    ""
                  }
                  onChange={handleChange}
                  readOnly={viewMode}
                  className={viewMode ? "readonly-input" : ""}
                />
              </div>
            </div>
            <h4>Contacts</h4>

            {selectedApplicant.contacts?.map((c, i) => (
              <div className="form-grid" key={i}>
                <div>
                  <label>Name</label>
                  <input
                    type="text"
                    value={c.contact_name || ""}
                    readOnly={viewMode}
                    className={viewMode ? "readonly-input" : ""}
                  />
                </div>

                <div>
                  <label>Designation</label>
                  <input
                    type="text"
                    value={c.designation || ""}
                    readOnly={viewMode}
                    className={viewMode ? "readonly-input" : ""}
                  />
                </div>

                <div>
                  <label>Email</label>
                  <input
                    type="text"
                    value={c.email_id || ""}
                    readOnly={viewMode}
                    className={viewMode ? "readonly-input" : ""}
                  />
                </div>

                <div>
                  <label>Mobile</label>
                  <input
                    type="text"
                    value={c.mobile_no || ""}
                    readOnly={viewMode}
                    className={viewMode ? "readonly-input" : ""}
                  />
                </div>
              </div>
            ))}
            <div className="modal-buttons">
              <button className="save-btn" onClick={handleUpdate}>
                Update
              </button>
              <button
                className="cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const customTableStyles = {
  headCells: {
    style: {
      backgroundColor: "#1c222e",
      color: "#ffffff",
      fontWeight: "600",
      fontSize: "14px",
    },
  },
  rows: {
    style: {
      fontSize: "14px",
      minHeight: "56px",
    },
  },
};

export default ApplicantsList;
