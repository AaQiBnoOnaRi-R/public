import React from "react";
import { Navbar, Nav, Container, Offcanvas } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar1 = () => {
  return (
    <>
      <style>{`
        /* White hamburger icon */
        .navbar-transparent .navbar-toggler {
          border-color: rgba(255, 255, 255, 0.5);
        }
        
        .navbar-transparent .navbar-toggler-icon {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(255, 255, 255, 1)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
        }
        
        .navbar-transparent .navbar-toggler:focus {
          box-shadow: 0 0 0 0.15rem rgba(255, 255, 255, 0.25);
        }
        
        /* Desktop navbar links - WHITE */
        @media (min-width: 992px) {
          .navbar-transparent .nav-link {
            color: #ffffff !important;
          }
          
          .navbar-transparent .nav-link:hover {
            color: #e6f2ff !important;
          }
          
          /* Override inline styles on desktop */
          .navbar-transparent .navbar-nav .nav-link {
            color: #ffffff !important;
          }
        }
        
        /* Smooth offcanvas sidebar animation */
        .offcanvas {
          background-color: #ffffff;
          transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }
        
        .offcanvas.offcanvas-end {
          transform: translateX(100%);
        }
        
        .offcanvas.offcanvas-end.show {
          transform: translateX(0);
        }
        
        .offcanvas-backdrop {
          transition: opacity 0.4s ease !important;
        }
        
        .offcanvas-backdrop.show {
          opacity: 0.5;
        }
        
        /* Mobile sidebar links - BLACK */
        .offcanvas-body .nav-link {
          color: #1a1a1a !important;
          font-size: 1.1rem;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          transition: all 0.3s ease;
          margin-bottom: 0.5rem;
        }
        
        .offcanvas-body .nav-link:hover {
          background-color: #f0f8ff;
          color: #1b78ce !important;
          transform: translateX(5px);
        }
      `}</style>
      <Navbar expand="lg" className="navbar-transparent fixed-top">
        <Container fluid className="px-4">
          {/* Logo */}
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
            <img src={logo} alt="Logo" style={{ height: "40px" }} />
          </Navbar.Brand>

          {/* Toggle Button */}
          <Navbar.Toggle aria-controls="offcanvasNavbar" />

          {/* Offcanvas Navbar (right side) */}
          <Navbar.Offcanvas
            id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel"
            placement="end"
          >
            <Offcanvas.Header closeButton>
              <Offcanvas.Title id="offcanvasNavbarLabel">
                <img src={logo} alt="Logo" style={{ height: "35px" }} />
              </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="flex-column flex-lg-row justify-content-end flex-grow-1 pe-3 fw-medium">
                <Nav.Link as={Link} to="/" className="mx-lg-2" style={{ color: '#1a1a1a' }}>Home</Nav.Link>
                <Nav.Link as={Link} to="/partners" className="mx-lg-2" style={{ color: '#1a1a1a' }}>Our Partner</Nav.Link>
                <Nav.Link as={Link} to="/packages" className="mx-lg-2" style={{ color: '#1a1a1a' }}>All Packages</Nav.Link>
                <Nav.Link as={Link} to="/blogs" className="mx-lg-2" style={{ color: '#1a1a1a' }}>Blogs</Nav.Link>
                <Nav.Link as={Link} to="/orders" className="mx-lg-2" style={{ color: '#1a1a1a' }}>Orders Status</Nav.Link>
                <Nav.Link as={Link} to="/contact" className="mx-lg-2" style={{ color: '#1a1a1a' }}>Contact</Nav.Link>
              </Nav>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>
    </>
  );
};

export default Navbar1;
