import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import cloud from "../../assets/cloud.png";
import cloud1 from "../../assets/cloud1.png";
import cloud2 from "../../assets/cloud2.png";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOTP = () => {
    if (!email) {
      setError("Please enter your email first");
      setSuccess("");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      setSuccess("");
      return;
    }

    // Simulate sending OTP
    setError("");
    setSuccess("OTP sent to your email!");
    setOtpSent(true);
    console.log("Sending OTP to:", email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !email || !otp) {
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
    setSuccess("Account created successfully!");
    console.log("Signup data:", { firstName, lastName, email, otp });

    // Clear fields
    setTimeout(() => {
      setFirstName("");
      setLastName("");
      setEmail("");
      setOtp("");
      setOtpSent(false);
    }, 2000);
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
        style={{ maxWidth: "500px", width: "100%" }}
      >
        <div className="card-body p-4">
          <h1
            className="card-title text-center mb-2"
            style={{ fontFamily: "Nunito Sans, sans-serif" }}
          >
            Create Account
          </h1>
          <h2
            className="card-title text-center mb-4"
            style={{ fontFamily: "Nunito Sans, sans-serif", fontSize: "1.1rem" }}
          >
            Sign up to get started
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
                background: transparent;
                transition: all 0.3s ease;
              }
              
              .modern-input:focus {
                border-color: #1B78CE;
                background: transparent;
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
              
              .otp-row {
                display: flex;
                gap: 10px;
                align-items: stretch;
              }
              
              .otp-input-wrapper {
                flex: 1;
                position: relative;
              }
              
              .otp-btn {
                padding: 14px 24px;
                border: none;
                border-radius: 12px;
                font-weight: 600;
                font-size: 14px;
                cursor: pointer;
                white-space: nowrap;
                transition: all 0.3s ease;
              }
              
              .otp-btn:hover {
                opacity: 0.9;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
              }
              
              .otp-btn:active {
                opacity: 0.8;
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

            {/* First Name */}
            <div className="modern-input-group">
              <input
                type="text"
                className="modern-input"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                placeholder="John"
                id="firstName"
              />
              <label htmlFor="firstName" className="modern-label">
                First Name
              </label>
            </div>

            {/* Last Name */}
            <div className="modern-input-group">
              <input
                type="text"
                className="modern-input"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                placeholder="Doe"
                id="lastName"
              />
              <label htmlFor="lastName" className="modern-label">
                Last Name
              </label>
            </div>

            {/* Email */}
            <div className="modern-input-group">
              <input
                type="email"
                className="modern-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="john.doe@gmail.com"
                id="email"
              />
              <label htmlFor="email" className="modern-label">
                Email Address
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

            {/* OTP and Send Button in One Row */}
            <div className="modern-input-group">
              <div className="otp-row">
                <div className="otp-input-wrapper">
                  <input
                    type="text"
                    className="modern-input"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                    placeholder="123456"
                    maxLength="6"
                    id="otp"
                  />
                  <label htmlFor="otp" className="modern-label">
                    OTP Code
                  </label>
                </div>
                <button
                  type="button"
                  className="otp-btn"
                  onClick={handleSendOTP}
                  style={{
                    backgroundColor: otpSent ? "#28a745" : "#1B78CE",
                    color: "white",
                  }}
                >
                  {otpSent ? "Resend" : "Send OTP"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn w-100 rounded-pill py-3 mt-3"
              style={{
                background: "#1B78CE",
                color: "white",
                fontWeight: "600",
                fontSize: "16px",
                border: "none",
                boxShadow: "0 4px 12px rgba(27, 120, 206, 0.3)"
              }}
            >
              Create Account
            </button>

            <div className="text-center mt-4">
              <span style={{ color: "#6c757d" }}>Already have an account?</span>
              <Link
                to="/login"
                className="fw-semibold text-decoration-none ms-2"
                style={{ color: "#1B78CE" }}
              >
                Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
