import { Navigate } from "react-router-dom";

export const ProtectRoute = ({ children, allowedRoles }) => {
  const loginDetails = sessionStorage.getItem("login");
  if (!loginDetails) return <Navigate to="/" replace />;

  try {
    const parsed = JSON.parse(loginDetails);

    if (!parsed.IsAuth) return <Navigate to="/" replace />;

    if (allowedRoles) {
      const userRoles = parsed.user?.roles || [];
      const isAllowed = userRoles.some((role) => allowedRoles.includes(role));

      // if (!isAllowed) return <Navigate to="/unauthorized" replace />;
    }

    return children;
  } catch {
    sessionStorage.removeItem("login");
    return <Navigate to="/" replace />;
  }
};
