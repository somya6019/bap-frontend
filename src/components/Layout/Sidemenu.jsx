import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

export const SideMenu = ({ sidebarOpen, setSidebarOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const userDtls = sessionStorage.getItem("login");
  let userRoles = [];

  try {
    const parsedUser = JSON.parse(userDtls);
    userRoles = parsedUser?.user?.roles || [];
  } catch (e) {
    console.log("Error parsing user details:", e);
  }

  const isApplicant = userRoles.includes("Applicant");
  const isOnboardingOfficer = userRoles.includes("UIDAI Onboarding Officer");
  const isAdmin = userRoles.includes("Admin");

  const handleLogout = () => {
    sessionStorage.removeItem("userSession");
    sessionStorage.removeItem("login");
    navigate("/", { replace: true });
  };

  return (
    <>
      {/* Overlay (Mobile only) */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${!sidebarOpen ? "collapsed" : ""}`}>
        <ul className="sidebar-menu">

          {(isApplicant) && (
            <>
              <li className="sidebar-item">
                <Link to="/applicant-dashboard" className="sidebar-link">
                  <span className="sidebar-text">Dashboard</span>
                </Link>
              </li>
              <li className="sidebar-item">
                <Link
                  to="/applicant-dashboard/application"
                  className="sidebar-link"
                >
                  <span className="sidebar-text">Application</span>
                </Link>
              </li>
            </>
          )}
          {isOnboardingOfficer && (
            <>
              <li className="sidebar-item">
                <Link to="/onboarding-officer-dashboard" className="sidebar-link">
                  <span className="sidebar-text">Dashboard</span>
                </Link>
              </li>
              <li className="sidebar-item">
                <Link
                  to="/applicant-dashboard/applicantsList"
                  className="sidebar-link"
                >
                  <span className="sidebar-text">Applicant List</span>
                </Link>
              </li>
            </>
          )}
          {/* {isApplicant && (
            <>
              <li className="sidebar-item">
                <Link to="/applicant-dashboard/approved" className="sidebar-link">
                  <span className="sidebar-text">Approved</span>
                </Link>
              </li>

              <li className="sidebar-item">
                <Link to="/applicant-dashboard/rejected" className="sidebar-link">
                  <span className="sidebar-text">Rejected</span>
                </Link>
              </li>

              <li className="sidebar-item">
                <Link to="/applicant-dashboard/notices" className="sidebar-link">
                  <span className="sidebar-text">Notices</span>
                </Link>
              </li>

              <li className="sidebar-item">
                <Link
                  to="/applicant-dashboard/declaration"
                  className="sidebar-link"
                >
                  <span className="sidebar-text">Declaration</span>
                </Link>
              </li>
            </>
          )} */}
        </ul>
      </aside>
    </>
  );
};
