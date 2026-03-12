import { Lock, User, Mail, Phone, UserPlus } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../Auth/Register.css";
import { registerUser } from "../../../apis/authAPI";

export const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    mobile_no: "",
    password: "",
    role_id: "",
  });

  const [errors, setErrors] = useState({
    full_name: "",
    email: "",
    mobile_no: "",
    password: "",
    role_id: "",
  });

  const [roles, setRoles] = useState([]);
  const [rolesLoading, setRolesLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        setRolesLoading(true);

        const res = await axios.get(
          "http://localhost:5000/asa/roles/get-all-roles",
        );

        setRoles(res.data?.data || []);
      } catch (error) {
        console.error("Failed to fetch roles:", error);
        setMsg("Failed to load roles");
      } finally {
        setRolesLoading(false);
      }
    };

    fetchRoles();
  }, []);

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "full_name":
        if (!value.trim()) {
          error = "Full name is required";
        } else if (value.trim().length < 2) {
          error = "Full name must be at least 2 characters";
        }
        break;

      case "email":
        if (!value.trim()) {
          error = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(value)) {
          error = "Enter a valid email address";
        }
        break;

      case "mobile_no":
        if (!value.trim()) {
          error = "Mobile number is required";
        } else if (!/^[0-9]{10}$/.test(value)) {
          error = "Mobile number must be exactly 10 digits";
        }
        break;

      case "password":
        if (!value) {
          error = "Password is required";
        } else if (value.length < 8) {
          error = "Password must be at least 8 characters";
        } else if (!/[A-Z]/.test(value)) {
          error = "Password must contain at least one uppercase letter";
        } else if (!/[a-z]/.test(value)) {
          error = "Password must contain at least one lowercase letter";
        } else if (!/[0-9]/.test(value)) {
          error = "Password must contain at least one number";
        } else if (!/[!@#$%^&*(),.?\":{}|<>]/.test(value)) {
          error = "Password must contain at least one special character";
        }
        break;

      case "role_id":
        if (!value) {
          error = "Role is required";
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

  const handleRegister = async () => {
    setMsg("");

    if (!validateForm()) return;

    try {
      setLoading(true);

      const response = await registerUser(
        form.full_name,
        form.email,
        form.mobile_no,
        form.password,
        Number(form.role_id),
      );

      setMsg("Registration successful!");

      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (error) {
      console.error("Signup error:", error);
      setMsg(
        error?.response?.data?.message ||
        "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">BAP</h1>
          <p className="login-subtitle">Create Account</p>
        </div>

        {/* FULL NAME */}
        <div className="form-group">
          <label className="form-label">
            Full Name <span className="required">*</span>
          </label>
          <div className="input-wrapper">
            <User className="input-icon" size={20} />
            <input
              type="text"
              name="full_name"
              className={`form-input ${errors.full_name ? "input-error" : ""}`}
              placeholder="Enter your full name"
              value={form.full_name}
              onChange={handleChange}
              onBlur={(e) => validateField(e.target.name, e.target.value)}
            />
          </div>
          {errors.full_name && (
            <span className="error-text">{errors.full_name}</span>
          )}
        </div>

        {/* EMAIL */}
        <div className="form-group">
          <label className="form-label">
            Email <span className="required">*</span>
          </label>
          <div className="input-wrapper">
            <Mail className="input-icon" size={20} />
            <input
              type="email"
              name="email"
              className={`form-input ${errors.email ? "input-error" : ""}`}
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              onBlur={(e) => validateField(e.target.name, e.target.value)}
            />
          </div>
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        {/* ROLE DROPDOWN */}
        <div className="form-group">
          <label className="form-label">
            Role <span className="required">*</span>
          </label>
          <div className="input-wrapper">
            <select
              name="role_id"
              className={`form-input ${errors.role_id ? "input-error" : ""}`}
              value={form.role_id}
              onChange={handleChange}
              onBlur={(e) => validateField(e.target.name, e.target.value)}
            >
              <option value="">
                {rolesLoading ? "Loading roles..." : "Select Role"}
              </option>

              {roles.map((role) => (
                <option key={role.role_id} value={role.role_id}>
                  {role.role_name}
                </option>
              ))}
            </select>
          </div>
          {errors.role_id && (
            <span className="error-text">{errors.role_id}</span>
          )}
        </div>

        {/* MOBILE */}
        <div className="form-group">
          <label className="form-label">
            Mobile Number <span className="required">*</span>
          </label>
          <div className="input-wrapper">
            <Phone className="input-icon" size={20} />
            <input
              type="text"
              name="mobile_no"
              className={`form-input ${errors.mobile_no ? "input-error" : ""}`}
              placeholder="Enter your mobile number"
              value={form.mobile_no}
              onChange={handleChange}
              onBlur={(e) => validateField(e.target.name, e.target.value)}
              maxLength={10}
            />
          </div>
          {errors.mobile_no && (
            <span className="error-text">{errors.mobile_no}</span>
          )}
        </div>

        {/* PASSWORD */}
        <div className="form-group">
          <label className="form-label">
            Password <span className="required">*</span>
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
          <p
            style={{ color: "red", textAlign: "center", marginBottom: "10px" }}
          >
            {msg}
          </p>
        )}

        <button
          type="button"
          className="login-button"
          disabled={loading || rolesLoading}
          onClick={handleRegister}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Registering...
            </>
          ) : (
            <>
              <UserPlus size={20} />
              Register
            </>
          )}
        </button>

        <div className="register-section">
          <p className="register-text">
            Already have an account?{" "}
            <span className="register-link" onClick={() => navigate("/")}>
              Login here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
