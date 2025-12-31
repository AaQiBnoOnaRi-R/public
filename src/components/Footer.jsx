import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import logo from "../assets/logo.png";
import { Facebook, Twitter, Instagram, Envelope, TelephoneFill } from "react-bootstrap-icons";

const Footer = () => {
  return (
    <footer
      className="py-5"
      style={{
        fontFamily: "Nunito Sans, sans-serif",
        backgroundColor: '#4792D7',
        position: 'relative',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
        width: '100vw',
        boxSizing: 'border-box',
        overflowX: 'hidden'
      }}
    >
      <Container fluid className="px-0">
        {/* inner centered content; background is full-bleed via the footer */}
  <div style={{ backgroundColor: "#4792D7", maxWidth: 1050, margin: '0 auto', borderRadius: 12, padding: '32px 24px', boxSizing: 'border-box' }}>
          <Row className="align-items-start">
          {/* Logo and Description */}
          <Col md={6} className="mb-4 mb-md-0">
            <h2 className="fw-bold">
              <img src={logo} alt="" style={{ maxWidth: 220, width: '100%', height: 'auto', display: 'block' }} />
            </h2>
            <p className="text-white mb-5 mt-5" style={{opacity:0.95}}>
              2021 Award winning Plane Ticket
              <br />
              and Lorem ipsum dolor sit amet
            </p>
            {/* Social Icons */}
            <div className="d-flex gap-3">
              <a href="#" className="text-white text-decoration-none">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "#ffffff",
                    transition: "background 0.3s",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.background = "#f0f8ff")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.background = "#ffffff")
                  }
                >
                  <Facebook style={{ color: '#1B78CE' }} />
                </div>
              </a>
              <a href="#" className="text-white text-decoration-none">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "#ffffff",
                    transition: "background 0.3s",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.background = "#f0f8ff")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.background = "#ffffff")
                  }
                >
                  <Twitter style={{ color: '#1B78CE' }} />
                </div>
              </a>
              <a href="#" className="text-white text-decoration-none">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "#ffffff",
                    transition: "background 0.3s",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.background = "#f0f8ff")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.background = "#ffffff")
                  }
                >
                  <Instagram style={{ color: '#1B78CE' }} />
                </div>
              </a>
            </div>
          </Col>

          {/* (columns: Logo 6 / Links 2 / Contact 2) */}

          {/* Links */}
          <Col md={2} className="mb-4 mb-md-0">
            <h6 className="fw-bold text-white mb-3">Links</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="d-block text-decoration-none text-white">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="d-block text-decoration-none text-white mt-4"
                >
                  Our Partners
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="d-block text-decoration-none text-white mt-4"
                >
                  All Packages
                </a>
              </li>
            </ul>
          </Col>

          {/* Contact */}
          <Col md={2}>
            <h6 className="fw-bold text-white mb-3">Contact</h6>
            <ul className="list-unstyled">
              <li className="d-flex align-items-center mb-2">
                <TelephoneFill className="me-2 text-white" />
                <a href="tel:+1234567890" className="text-decoration-none text-white">
                  +1 (234) 567-890
                </a>
              </li>

              <li className="d-flex align-items-center">
                <Envelope className="me-2 text-white" />
                <a href="mailto:info@saer.com" className="text-decoration-none text-white">
                  info@saer.com
                </a>
              </li>
            </ul>
          </Col>
        </Row>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
