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

          {/* <div className="d-flex justify-content-center align-items-center mb-4">
            <button
              type="submit"
              style={{ background: "#0869FB" }}
              className="btn rounded py-2 px-5 text-white"
            >
              Sign-In as Admin
            </button>
          </div> */}

          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <fieldset
                className="border p-2 rounded mb-3"
                style={{ paddingTop: "0.5rem", paddingBottom: "0.5rem" }}
              >
                <legend
                  className="float-none w-auto px-1 fs-6"
                  style={{
                    marginBottom: "0.25rem",
                    fontSize: "0.9rem",
                    lineHeight: "-1",
                  }}
                >
                  Email address
                </legend>
                <input
                  type="email"
                  className="form-control rounded shadow-none border-0 px-1 py-2"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="bhullar@gmail.com"
                />
              </fieldset>
            </div>

            <div className="mb-3 position-relative">
              <fieldset
                className="border p-2 rounded mb-3 position-relative"
                style={{ paddingTop: "0.3rem", paddingBottom: "0.3rem" }}
              >
                <legend
                  className="float-none w-auto px-1 fs-6"
                  style={{
                    marginBottom: "0.1rem",
                    fontSize: "0.9rem",
                    lineHeight: "1",
                  }}
                >
                  Password
                </legend>
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control rounded shadow-none border-0 px-2 py-2"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="********"
                />
                <span
                  className="position-absolute top-50 end-0 translate-middle-y pe-3"
                  style={{ cursor: "pointer" }}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </span>
              </fieldset>
            </div>

            {/* ✅ Remember Me & Forgot Password */}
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
              className="btn w-100 rounded py-2 mt-2"
              style={{ background: "#1B78CE", color: "white" }}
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
