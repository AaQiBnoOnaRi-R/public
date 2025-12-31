import React, { useState } from "react";
import { Link } from "react-router-dom";
import cloud from "../../assets/cloud.png";
import cloud1 from "../../assets/cloud1.png";
import cloud2 from "../../assets/cloud2.png";

const Register = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [agency, setAgency] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !phone || !agency || !address) {
      setError("All fields are required");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("Request sent successfully!");
    console.log("Register data:", { name, phone, agency, address });

    // Clear fields
    setName("");
    setPhone("");
    setAgency("");
    setAddress("");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100 bg-light"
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
            className="card-title text-center mb-4"
            style={{ fontFamily: "Nunito Sans, sans-serif" }}
          >
            Register Now
          </h1>
          <h2
            className="card-title text-center mb-4"
            style={{ fontFamily: "Nunito Sans, sans-serif" }}
          >
            Enter Required Details
          </h2>

          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Name</label>
              <input
                type="text"
                className="form-control rounded shadow-none px-3"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Mubeen Abbas"
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Phone</label>
              <input
                type="text"
                className="form-control rounded shadow-none px-3"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="+923336208297"
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Agency Name</label>
              <input
                type="text"
                className="form-control rounded shadow-none px-3"
                value={agency}
                onChange={(e) => setAgency(e.target.value)}
                required
                placeholder="Bhullar"
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Address</label>
              <textarea
                className="form-control rounded shadow-none px-3"
                rows="3"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                placeholder="Bhullar Market, Layyah"
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn w-100 rounded py-2 mt-2"
              style={{ background: "#1B78CE", color: "white" }}
            >
              Send Request
            </button>

            <div className="text-center mt-3">
              <span>Already a member?</span>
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

export default Register;
