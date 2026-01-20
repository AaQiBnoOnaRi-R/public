import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "../../utils/Api";
import cloud from "../../assets/cloud.png";
import cloud1 from "../../assets/cloud1.png";
import cloud2 from "../../assets/cloud2.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // parse next param from querystring
  const params = new URLSearchParams(location.search);
  const nextPath = params.get("next") || "/";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("All fields are required");
      setSuccess("");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("");

    // call token endpoint
    (async () => {
      try {
        const res = await api.post("/token/", { username: email, password });
        // expect { access, refresh }
        const data = res.data || {};
        if (data.access) {
          // persist tokens
          localStorage.setItem("accessToken", data.access);
          if (data.refresh) localStorage.setItem("refreshToken", data.refresh);
          setSuccess("Login successful — redirecting...");
          setEmail("");
          setPassword("");
          // navigate to next
          setTimeout(() => navigate(nextPath), 300);
          return;
        }
        setError("Unexpected response from auth server");
      } catch (err) {
        const msg = err?.response?.data?.detail || err?.response?.data || err.message || "Login failed";
        setError(typeof msg === 'string' ? msg : JSON.stringify(msg));
      }
    })();
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        fontFamily: "Poppins, sans-serif",
        backgroundImage: `url(${cloud}), url(${cloud1}), url(${cloud2})`,
        backgroundSize: "cover",
        backgroundPosition: "bottom",
        backgroundRepeat: "no-repeat, no-repeat, no-repeat",
      }}
    >
      <div
        className="card shadow-lg border-0"
        style={{ maxWidth: "420px", width: "100%" }}
      >
        <div className="card-body p-4">
          <h1
            className="card-title text-center mb-2"
            style={{ fontFamily: "Nunito Sans, sans-serif" }}
          >
            Welcome
          </h1>
          <h2
            className="card-title text-center mb-4"
            style={{ fontFamily: "Nunito Sans, sans-serif" }}
          >
            Login to continue
          </h2>

          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <style>{`
              .modern-input-group {
                position: relative;
                margin-bottom: 1.5rem;
              }
              
              .modern-input {
                width: 100%;
                padding: 14px 16px 14px 16px;
                font-size: 15px;
                border: 2px solid #0000009c;
                border-radius: 12px;
                outline: none;
                background: transparent !important;
                transition: all 0.3s ease;
              }
              
              .modern-input:focus {
                border-color: #1B78CE;
                background: transparent !important;
              }
              
              .modern-input::placeholder {
                color: transparent;
              }
              
              .modern-label {
                position: absolute;
                left: 16px;
                top: 15px;
                font-size: 15px;
                color: #6c757d;
                pointer-events: none;
                transition: all 0.3s ease;
                background: transparent;
                padding: 0 4px;
              }
              
              .modern-input:focus + .modern-label,
              .modern-input:not(:placeholder-shown) + .modern-label {
                top: -10px;
                left: 12px;
                font-size: 12px;
                color: #1B78CE;
                background: #F2F9FF;
                font-weight: 600;
              }
              
              .password-wrapper {
                position: relative;
              }
              
              .password-toggle {
                position: absolute;
                right: 16px;
                top: 50%;
                transform: translateY(-50%);
                cursor: pointer;
                color: #6c757d;
              }
            `}</style>

            {/* Email */}
            <div className="modern-input-group">
              <input
                type="email"
                className="modern-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="bhullar@gmail.com"
                id="email"
              />
              <label htmlFor="email" className="modern-label">
                Email address
              </label>
            </div>

            {/* Password */}
            <div className="modern-input-group">
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  className="modern-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="********"
                  id="password"
                  style={{ paddingRight: "45px" }}
                />
                <label htmlFor="password" className="modern-label">
                  Password
                </label>
                <span
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </span>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="rememberMe"
                />
                <label className="form-check-label" htmlFor="rememberMe">
                  Remember me
                </label>
              </div>
              <Link
                to="/forgot-password"
                className="text-decoration-none fw-semibold"
                style={{ color: "#1B78CE" }}
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="btn w-100 rounded-pill py-3 mt-2"
              style={{
                background: "#1B78CE",
                color: "white",
                fontWeight: "600",
                fontSize: "16px",
                border: "none",
                boxShadow: "0 4px 12px rgba(27, 120, 206, 0.3)"
              }}
            >
              Login
            </button>
            <div className="text-center mt-3">
              <span>Not a member?</span>
              <Link
                to="/signup"
                className="fw-semibold text-decoration-none ms-2"
                style={{ color: "#1B78CE" }}
              >
                Register Now
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
