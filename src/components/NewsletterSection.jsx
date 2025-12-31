import React from "react";
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import { Envelope } from "react-bootstrap-icons";

const NewsletterSection = () => {
  return (
    <div
      className="py-5"
      style={{
        fontFamily: "Nunito Sans, sans-serif",
        backgroundColor: "#E8F7FF", // light blue to match footer
        borderRadius: "25px",
        margin: "40px 20px",
      }}
    >
  <Container fluid className="px-0 text-center text-dark position-relative">
        {/* decorative airplane icons behind the heading (large screens only) */}
        <style>{`
          .newsletter-plane{position:absolute;opacity:0.14;transform-origin:center;}
          .newsletter-plane.plane-1{left:8%;top:18%;width:86px;transform:rotate(-12deg);animation:planeFloat 8s ease-in-out infinite}
          .newsletter-plane.plane-2{right:6%;top:6%;width:60px;transform:rotate(8deg);animation:planeFloat 10s ease-in-out infinite}
          .newsletter-plane.plane-3{left:30%;bottom:6%;width:48px;transform:rotate(-6deg);animation:planeFloat 9s ease-in-out infinite}
          @keyframes planeFloat{0%{transform:translateY(0) rotate(var(--r,0deg))}50%{transform:translateY(-8px) rotate(var(--r,0deg))}100%{transform:translateY(0) rotate(var(--r,0deg))}}
          @media (max-width: 991px){ .newsletter-plane{display:none} }
        `}</style>

        <svg className="newsletter-plane plane-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M2 12l20-8-8 20-2-8-10-4z" fill="#1976D2" />
        </svg>
        <svg className="newsletter-plane plane-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M2 12l20-8-8 20-2-8-10-4z" fill="#1976D2" />
        </svg>
        <svg className="newsletter-plane plane-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M2 12l20-8-8 20-2-8-10-4z" fill="#1976D2" />
        </svg>

        <h1 className="mb-5" style={{ fontWeight: "900", position: 'relative', zIndex: 2 }}>
          Subscribe to Our Newsletter <br /> For Weekly Article Update.
        </h1>
        <p className="mb-5 px-md-5 text-muted">
          We have a plane-related blog so we can share our thoughts and routine in
          our
          <br />
          blog that is updated weekly. We will not spam you, we promise.
        </p>
        <div className="d-flex justify-content-center gap-2">
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "50px",
              overflow: "hidden",
              maxWidth: "500px",
            }}
            className="w-100 d-flex"
          >
            <InputGroup className="flex-nowrap w-100">
              <InputGroup.Text
                style={{
                  backgroundColor: "transparent",
                  border: "none",
                  color: "#1976D2",
                }}
              >
                <Envelope />
              </InputGroup.Text>
              <Form.Control
                type="email"
                placeholder="Enter your e-mail address"
                style={{
                  backgroundColor: "transparent",
                  border: "none",
                  color: "#023047",
                }}
              />
              
            </InputGroup>
          </div>
          <Button
                style={{
                  backgroundColor: "#1976D2",
                  border: "none",
                  padding: "0 30px",
                  borderRadius: 0, // prevent extra round corners here
                }}
                className="fw-semibold shadow-sm rounded-pill text-white"
              >
                Subscribe
              </Button>
        </div>
      </Container>
    </div>
  );
};

export default NewsletterSection;
