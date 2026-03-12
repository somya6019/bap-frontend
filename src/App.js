import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { Login } from "./components/Pages/Auth/Login";
import { Register } from "./components/Pages/Auth/Register";
import { ProtectRoute } from "./components/routes/ProtectedRoute";
import { MainLayout } from "./components/Layout/MainLayout";
import { ApplicationFrom } from "./components/Pages/Application/Application";
import ApplicantsList from "./components/Pages/Application/ApplicantsList";
import ApplicantDashboard from "./components/Applicant/ApplicantDashboard";
import AdminDashboard from "./components/Admin/AdminDashboard";
import AuditorDashboard from "./components/Auditor/AuditorDashboard";

import DivisionDashboard from "./components/UIDAIISDivision/DivisionDashboard";
import TechCentreDashboard from "./components/UIDAITechCentre/TechCentreDashboard";
import FinanceDashboard from "./components/UIDAIFinanceTeam/FinanceDashboard";
import UIDAIOnboardingOfficer from "./components/UIDAIOnboardingOfficer/OnboardingOfficerDashboard";
import ApplicationConfirmation from "./components/Applicant/ApplicationConfirmation";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* <Route
           path="/applicant-view"
          element={
            <ProtectRoute allowedRoles={["Applicant"]}>
              <MainLayout />
            </ProtectRoute>
          }
        >
          <Route index element={<ApplicantDashboard />} />
          <Route path="application" element={<ApplicationFrom />} />
          <Route path="applicantsList" element={<ApplicantsList />} />
        </Route>
       
       <Route
           path="/applicant-edit"
          element={
            <ProtectRoute allowedRoles={["Applicant"]}>
              <MainLayout />
            </ProtectRoute>
          }
        >
          <Route index element={<ApplicantDashboard />} />
          <Route path="application" element={<ApplicationFrom />} />
          <Route path="applicantsList" element={<ApplicantsList />} />
        </Route> */}

        {/* applicant view and edit part is merged into one route with state to determine view or edit mode. This is to avoid duplication of routes and components. */}
        <Route
          path="/applicant"
          element={
            <ProtectRoute allowedRoles={["Applicant"]}>
              <MainLayout />
            </ProtectRoute>
          }
        >
          <Route index element={<ApplicantDashboard />} />
          <Route path="application" element={<ApplicationFrom />} />
          <Route path="applicantsList" element={<ApplicantsList />} />
        </Route>

        <Route
          path="/admin-dashboard"
          element={
            <ProtectRoute allowedRoles={["Admin"]}>
              <MainLayout />
            </ProtectRoute>
          }
        >
          {/* Default admin dashboard page */}
          <Route index element={<AdminDashboard />} />
        </Route>

        <Route
          path="/auditor-dashboard"
          element={
            <ProtectRoute allowedRoles={["Auditor"]}>
              <MainLayout />
            </ProtectRoute>
          }
        >
          {/* Default admin dashboard page */}
          <Route index element={<AuditorDashboard />} />
        </Route>

        <Route
          path="/applicant-dashboard"
          element={
            <ProtectRoute allowedRoles={["Applicant"]}>
              <MainLayout />
            </ProtectRoute>
          }
        >
          {/* Default dashboard page */}
          <Route index element={<ApplicantDashboard />} />

          {/* /applicant-dashboard/application */}
          <Route path="application" element={<ApplicationFrom />} />
          <Route
            path="application-confirmation"
            element={<ApplicationConfirmation />}
          />
          {/* /applicant-dashboard/applicants */}
          <Route path="applicantsList" element={<ApplicantsList />} />
        </Route>
        <Route path="applicantsList" element={<ApplicantsList />} />

        <Route
          path="/division-dashboard"
          element={
            <ProtectRoute allowedRoles={["UIDAI IS Division"]}>
              <MainLayout />
            </ProtectRoute>
          }
        >
          <Route index element={<DivisionDashboard />} />
        </Route>
        <Route
          path="/tech-centre-dashboard"
          element={
            <ProtectRoute allowedRoles={["UIDAI Tech Centre"]}>
              <MainLayout />
            </ProtectRoute>
          }
        >
          <Route index element={<TechCentreDashboard />} />
        </Route>
        <Route
          path="/onboarding-officer-dashboard"
          element={
            <ProtectRoute allowedRoles={["UIDAI Onboarding Officer"]}>
              <MainLayout />
            </ProtectRoute>
          }
        >
          <Route index element={<UIDAIOnboardingOfficer />} />
          <Route path="applicantsList" element={<ApplicantsList />} />
          <Route path="application" element={<ApplicationFrom />} />
        </Route>
        <Route
          path="/finance-dashboard"
          element={
            <ProtectRoute allowedRoles={["UIDAI Finance Team"]}>
              <MainLayout />
            </ProtectRoute>
          }
        >
          <Route index element={<FinanceDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
