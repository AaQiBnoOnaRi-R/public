import React, { useState } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { EnvelopeFill, TelephoneFill, GeoAltFill, ClockFill } from "react-bootstrap-icons";
import img2 from "../../assets/image.jpg";
import useScrollReveal from "../../hooks/useScrollReveal";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  // Scroll reveal ref
  const contactSectionRef = useScrollReveal();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message sent successfully!");
  };

  return (
    <div className="page-wrapper">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section with Background Image */}
      <div
        className="hero-animate"
        style={{
          position: "relative",
          paddingTop: "120px",
          paddingBottom: "60px",
          backgroundImage: `url(${img2})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(135deg, rgba(27, 120, 206, 0.9) 0%, rgba(11, 93, 166, 0.9) 100%)",
            zIndex: 1,
          }}
        ></div>
        <Container className="px-3 px-md-4" style={{ position: "relative", zIndex: 2 }}>
          <Row className="text-center text-white">
            <Col>
              <h1 className="fw-bold mb-3 hero-title" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                Get In Touch
              </h1>
              <p className="lead mb-0 hero-subtitle" style={{ fontSize: "clamp(1rem, 2.5vw, 1.2rem)" }}>
                We're here to help with your Umrah journey
              </p>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Contact Section */}
      <Container ref={contactSectionRef} className="my-4 my-md-5 py-3 py-md-5 px-3 px-md-4 scroll-reveal">
        <Row className="g-4 g-md-5">
          {/* Contact Info */}
          <Col lg={4} md={12} className="mb-4 mb-lg-0">
            <h3 className="fw-bold mb-3 mb-md-4" style={{ fontSize: "clamp(1.3rem, 3vw, 1.75rem)" }}>
              Contact Information
            </h3>
            <p className="text-muted mb-3 mb-md-4" style={{ fontSize: "clamp(0.9rem, 2vw, 1rem)" }}>
              Feel free to reach out to us through any of the following channels
            </p>

            <div className="mb-4">
              <div
                className="d-flex align-items-start p-3 rounded"
                style={{ backgroundColor: "#f8f9fa" }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: "50px",
                    height: "50px",
                    backgroundColor: "#1B78CE",
                    color: "white",
                  }}
                >
                  <TelephoneFill size={20} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Phone</h6>
                  <p className="mb-0 text-muted">+92 300 1234567</p>
                  <p className="mb-0 text-muted">+92 300 7654321</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div
                className="d-flex align-items-start p-3 rounded"
                style={{ backgroundColor: "#f8f9fa" }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: "50px",
                    height: "50px",
                    backgroundColor: "#1B78CE",
                    color: "white",
                  }}
                >
                  <EnvelopeFill size={20} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Email</h6>
                  <p className="mb-0 text-muted">info@saer.pk</p>
                  <p className="mb-0 text-muted">support@saer.pk</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div
                className="d-flex align-items-start p-3 rounded"
                style={{ backgroundColor: "#f8f9fa" }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: "50px",
                    height: "50px",
                    backgroundColor: "#1B78CE",
                    color: "white",
                  }}
                >
                  <GeoAltFill size={20} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Office Address</h6>
                  <p className="mb-0 text-muted">
                    123 Main Street, Karachi
                    <br />
                    Sindh, Pakistan
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div
                className="d-flex align-items-start p-3 rounded"
                style={{ backgroundColor: "#f8f9fa" }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: "50px",
                    height: "50px",
                    backgroundColor: "#1B78CE",
                    color: "white",
                  }}
                >
                  <ClockFill size={20} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Business Hours</h6>
                  <p className="mb-0 text-muted">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="mb-0 text-muted">Sat: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </Col>

          {/* Contact Form */}
          <Col lg={8} md={12}>
            <div
              className="p-3 p-md-5 rounded shadow-sm"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e9ecef" }}
            >
              <h3 className="fw-bold mb-3 mb-md-4" style={{ fontSize: "clamp(1.3rem, 3vw, 1.75rem)" }}>
                Send Us a Message
              </h3>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="fw-semibold">Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                        size="lg"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="fw-semibold">Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                        size="lg"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="fw-semibold">Phone Number</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+92 300 1234567"
                        required
                        size="lg"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="fw-semibold">Subject</Form.Label>
                      <Form.Control
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="How can we help?"
                        required
                        size="lg"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={6}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    required
                  />
                </Form.Group>

                <button
                  type="submit"
                  className="glow-btn w-100 py-3 fw-bold"
                  style={{ fontSize: "1.1rem" }}
                >
                  Send Message
                </button>
              </Form>
            </div>
          </Col>
        </Row>

        {/* Map Section */}
        <Row className="mt-5">
          <Col>
            <div
              className="rounded overflow-hidden shadow-sm"
              style={{ height: "400px", backgroundColor: "#f8f9fa" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.446789!2d67.0099!3d24.8607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDUxJzM4LjUiTiA2N8KwMDAnMzUuNiJF!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Office Location"
              ></iframe>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Contact;
