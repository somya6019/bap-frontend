import { Lock, User, LogIn } from "lucide-react";
import { useEffect, useState } from "react";
import "../Auth/Login.css";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../../apis/authAPI";
import { refreshToken } from "../../../apis/authAPI";

export const Login = () => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.clear();
  }, []);

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "email":
        if (!value.trim()) {
          error = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(value)) {
          error = "Enter a valid email address";
        }
        break;

      case "password":
        if (!value) {
          error = "Password is required";
        }
        break;

      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));

    return error === "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    validateField(name, value);
  };

  const validateForm = () => {
    let isValid = true;

    Object.keys(form).forEach((field) => {
      const valid = validateField(field, form[field]);
      if (!valid) isValid = false;
    });

    return isValid;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      setMsg("");

      const data = await loginUser(form.email, form.password);

      console.log("LOGIN RESPONSE:", data);
      console.log("USER ROLES:", data?.user?.roles);

      const userDetails = {
        IsAuth: true,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        user: data.user,
      };

      sessionStorage.setItem("login", JSON.stringify(userDetails));

      const roles = data.user?.roles || [];
      if (roles.includes("Admin")) {
        navigate("/admin-dashboard");
      } else if (roles.includes("Applicant")) {
        navigate("/applicant-dashboard");
      } else if (roles.includes("Auditor")) {
        navigate("/auditor-dashboard");
      } else if (roles.includes("UIDAI Finance Team")) {
        navigate("/finance-dashboard");
      } else if (roles.includes("UIDAI IS Division")) {
        navigate("/division-dashboard");
      } else if (roles.includes("UIDAI Tech Centre")) {
        navigate("/tech-centre-dashboard");
      } else if (roles.includes("UIDAI Onboarding Officer")) {
        navigate("/onboarding-officer-dashboard");
      }
      else {
        navigate("/");
      }
    } catch (error) {
      setMsg(
        error?.response?.data?.message ||
        error?.message ||
        "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  // const redirectBasedOnRole = (roles) => {
  //   if (roles.includes("Admin")) {
  //     navigate("/admin-dashboard");
  //   } else if (roles.includes("Auditor")) {
  //     navigate("/auditor-dashboard");
  //   } else if (roles.includes("Applicant")) {
  //     navigate("/applicant-dashboard");
  //   } else {
  //     navigate("/");
  //   }
  // };
  return (
    <div className="login-container">
      <div className="login-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">
            <Lock size={40} />
          </div>
          <h1 className="login-title">BAP</h1>
          <p className="login-subtitle">Login</p>
        </div>

        {/* EMAIL */}
        <div className="form-group">
          <label className="form-label">
            Email <span className="required-star">*</span>
          </label>
          <div className="input-wrapper">
            <User className="input-icon" size={20} />
            <input
              type="text"
              name="email"
              className={`form-input ${errors.email ? "input-error" : ""}`}
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              onBlur={(e) => validateField(e.target.name, e.target.value)}
            />
          </div>
          {errors.email && (
            <span className="error-text">{errors.email}</span>
          )}
        </div>

        {/* PASSWORD */}
        <div className="form-group">
          <label className="form-label">
            Password <span className="required-star">*</span>
          </label>
          <div className="input-wrapper">
            <Lock className="input-icon" size={20} />
            <input
              type="password"
              name="password"
              className={`form-input ${errors.password ? "input-error" : ""}`}
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              onBlur={(e) => validateField(e.target.name, e.target.value)}
            />
          </div>
          {errors.password && (
            <span className="error-text">{errors.password}</span>
          )}
        </div>

        {msg && (
          <p style={{ color: "red", textAlign: "center", marginBottom: "10px" }}>
            {msg}
          </p>
        )}

        <div className="form-options">
          <label className="checkbox-label">
            <input type="checkbox" />
            <span>Remember me</span>
          </label>
          <a href="#" className="forgot-password">
            Forgot password?
          </a>
        </div>

        {/* LOGIN BUTTON */}
        <button
          type="button"
          className="login-button"
          disabled={loading}
          onClick={handleLogin}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Logging in...
            </>
          ) : (
            <>
              <LogIn size={20} />
              Log In
            </>
          )}
        </button>
        {/* REGISTER LINK */}
        <div className="register-section">
          <p className="register-text">
            New user?{" "}
            <span
              className="register-link"
              onClick={() => navigate("/register")}

            >
              Create an account
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
