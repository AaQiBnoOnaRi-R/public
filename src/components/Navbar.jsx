import React, { useState } from "react";
import { Navbar, Nav, Container, Offcanvas } from "react-bootstrap";
import { Link } from "react-router-dom";
import { User } from "lucide-react";
import logo from "../assets/logo.png";
import AuthModal from "./AuthModal";
import ProfilePromptModal from "./ProfilePromptModal";
import PartnerSignupModal from "./PartnerSignupModal";

const Navbar1 = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showProfilePrompt, setShowProfilePrompt] = useState(false);
  const [showPartnerModal, setShowPartnerModal] = useState(false);

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    setShowProfilePrompt(true);
  };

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
        }
        
        /* Profile Icon Button */
        .profile-icon-btn {
          background: linear-gradient(135deg, #1B78CE 0%, #1557a0 100%);
          border: none;
          border-radius: 50%;
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(27, 120, 206, 0.3);
        }
        
        .profile-icon-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(27, 120, 206, 0.4);
        }
        
        .profile-icon-btn:active {
          transform: translateY(0);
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
              <Nav className="flex-column flex-lg-row justify-content-end align-items-lg-center flex-grow-1 pe-3 fw-medium">
                <Nav.Link as={Link} to="/" className="mx-lg-2" style={{ color: '#1a1a1a' }}>Home</Nav.Link>
                <Nav.Link as={Link} to="/partners" className="mx-lg-2" style={{ color: '#1a1a1a' }}>Our Partner</Nav.Link>
                <Nav.Link as={Link} to="/packages" className="mx-lg-2" style={{ color: '#1a1a1a' }}>All Packages</Nav.Link>
                <Nav.Link as={Link} to="/blogs" className="mx-lg-2" style={{ color: '#1a1a1a' }}>Blogs</Nav.Link>
                <Nav.Link as={Link} to="/orders" className="mx-lg-2" style={{ color: '#1a1a1a' }}>Orders Status</Nav.Link>
                <Nav.Link as={Link} to="/contact" className="mx-lg-2" style={{ color: '#1a1a1a' }}>Contact</Nav.Link>

                {/* Become a Partner Button */}
                <button
                  onClick={() => setShowPartnerModal(true)}
                  className="btn btn-outline-primary mx-lg-2 fw-semibold"
                  style={{
                    borderColor: '#1B78CE',
                    color: '#1B78CE',
                    borderRadius: '8px',
                    padding: '0.5rem 1.25rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#1B78CE';
                    e.target.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.color = '#1B78CE';
                  }}
                >
                  Become a Partner
                </button>

                {/* Profile Icon */}
                <div className="d-flex align-items-center mt-3 mt-lg-0 ms-lg-3">
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="profile-icon-btn"
                    aria-label="Sign In"
                  >
                    <User size={24} />
                  </button>
                </div>
              </Nav>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />

      {/* Profile Prompt Modal */}
      <ProfilePromptModal
        isOpen={showProfilePrompt}
        onClose={() => setShowProfilePrompt(false)}
      />

      {/* Partner Signup Modal */}
      <PartnerSignupModal
        isOpen={showPartnerModal}
        onClose={() => setShowPartnerModal(false)}
      />
    </>
  );
};

export default Navbar1;
