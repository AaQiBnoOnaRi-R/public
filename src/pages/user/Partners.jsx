import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Award, Star, CheckCircleFill } from "react-bootstrap-icons";
import img3 from "../../assets/image3.jpg";
import useScrollReveal from "../../hooks/useScrollReveal";

const Partners = () => {
  // Scroll reveal refs
  const statsRef = useScrollReveal();
  const partnersRef = useScrollReveal();

  // Counter animation states
  const [counters, setCounters] = useState({
    partners: 0,
    packages: 0,
    pilgrims: 0,
    rating: 0,
  });
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsContainerRef = useRef(null);

  // Counter animation effect
  useEffect(() => {
    const animateCounters = () => {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;

      const targets = {
        partners: 50,
        packages: 500,
        pilgrims: 15000,
        rating: 4.8,
      };

      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setCounters({
          partners: Math.floor(targets.partners * progress),
          packages: Math.floor(targets.packages * progress),
          pilgrims: Math.floor(targets.pilgrims * progress),
          rating: parseFloat((targets.rating * progress).toFixed(1)),
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setCounters({
            partners: targets.partners,
            packages: targets.packages,
            pilgrims: targets.pilgrims,
            rating: targets.rating,
          });
        }
      }, stepDuration);

      return timer;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCounters();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsContainerRef.current) {
      observer.observe(statsContainerRef.current);
    }

    return () => {
      if (statsContainerRef.current) {
        observer.unobserve(statsContainerRef.current);
      }
    };
  }, [hasAnimated]);

  const partners = [
    {
      name: "Al-Haramain Tours",
      type: "Premium Partner",
      rating: 4.8,
      packages: 45,
      experience: "15+ years",
      description: "Leading Umrah service provider with excellent customer satisfaction",
    },
    {
      name: "Makkah Express",
      type: "Gold Partner",
      rating: 4.7,
      packages: 38,
      experience: "12+ years",
      description: "Trusted name in Hajj and Umrah travel services",
    },
    {
      name: "Safar Tours",
      type: "Premium Partner",
      rating: 4.9,
      packages: 52,
      experience: "18+ years",
      description: "Quality services with personalized attention to every pilgrim",
    },
    {
      name: "Rihla Travel",
      type: "Silver Partner",
      rating: 4.6,
      packages: 30,
      experience: "10+ years",
      description: "Affordable packages without compromising on quality",
    },
    {
      name: "Ziyarat Services",
      type: "Gold Partner",
      rating: 4.8,
      packages: 42,
      experience: "14+ years",
      description: "Specialized in group tours and family packages",
    },
    {
      name: "Ihram Travels",
      type: "Premium Partner",
      rating: 4.9,
      packages: 48,
      experience: "16+ years",
      description: "Premium services with 5-star hotel accommodations",
    },
  ];

  const getBadgeColor = (type) => {
    switch (type) {
      case "Premium Partner":
        return "#FFD700";
      case "Gold Partner":
        return "#FFA500";
      case "Silver Partner":
        return "#C0C0C0";
      default:
        return "#1B78CE";
    }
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
          backgroundImage: `url(${img3})`,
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
                Our Trusted Partners
              </h1>
              <p className="lead mb-0 hero-subtitle" style={{ fontSize: "clamp(1rem, 2.5vw, 1.2rem)" }}>
                Working with the best travel agencies in Pakistan
              </p>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Stats Section */}
      <Container ref={statsContainerRef} className="my-4 my-md-5 py-3 py-md-4 px-3 px-md-4">
        <Row className="text-center g-3 g-md-4">
          <Col md={3} sm={6} xs={6}>
            <div className="p-3 p-md-4">
              <h2 className="fw-bold text-primary mb-2" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                {counters.partners}+
              </h2>
              <p className="text-muted mb-0" style={{ fontSize: "clamp(0.85rem, 2vw, 1rem)" }}>
                Trusted Partners
              </p>
            </div>
          </Col>
          <Col md={3} sm={6} xs={6}>
            <div className="p-3 p-md-4">
              <h2 className="fw-bold text-primary mb-2" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                {counters.packages}+
              </h2>
              <p className="text-muted mb-0" style={{ fontSize: "clamp(0.85rem, 2vw, 1rem)" }}>
                Total Packages
              </p>
            </div>
          </Col>
          <Col md={3} sm={6} xs={6}>
            <div className="p-3 p-md-4">
              <h2 className="fw-bold text-primary mb-2" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                {counters.pilgrims >= 1000 ? `${(counters.pilgrims / 1000).toFixed(0)}K` : counters.pilgrims}+
              </h2>
              <p className="text-muted mb-0" style={{ fontSize: "clamp(0.85rem, 2vw, 1rem)" }}>
                Happy Pilgrims
              </p>
            </div>
          </Col>
          <Col md={3} sm={6} xs={6}>
            <div className="p-3 p-md-4">
              <h2 className="fw-bold text-primary mb-2" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                {counters.rating}
              </h2>
              <p className="text-muted mb-0" style={{ fontSize: "clamp(0.85rem, 2vw, 1rem)" }}>
                Average Rating
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Partners Grid */}
      <Container ref={partnersRef} className="my-4 my-md-5 px-3 px-md-4 scroll-reveal">
        <Row className="mb-4 mb-md-5">
          <Col>
            <h2 className="fw-bold text-center mb-3" style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)" }}>
              Featured Partners
            </h2>
            <p className="text-center text-muted mb-4 mb-md-5" style={{ fontSize: "clamp(0.9rem, 2vw, 1rem)" }}>
              Our carefully selected partners ensure quality service for your journey
            </p>
          </Col>
        </Row>

        <Row className="g-4">
          {partners.map((partner, index) => (
            <Col key={index} lg={4} md={6} sm={12}>
              <Card
                className="h-100 border-0 shadow-sm"
                style={{ transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
                }}
              >
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: "60px",
                        height: "60px",
                        backgroundColor: "#f8f9fa",
                        color: "#1B78CE",
                      }}
                    >
                      <Award size={30} />
                    </div>
                    <div
                      className="px-3 py-1 rounded-pill"
                      style={{
                        backgroundColor: getBadgeColor(partner.type) + "20",
                        color: getBadgeColor(partner.type),
                        fontSize: "0.85rem",
                        fontWeight: "600",
                      }}
                    >
                      {partner.type}
                    </div>
                  </div>

                  <h4 className="fw-bold mb-2">{partner.name}</h4>
                  <p className="text-muted mb-3" style={{ fontSize: "0.95rem" }}>
                    {partner.description}
                  </p>

                  <div className="d-flex align-items-center mb-3">
                    <Star fill="#FFC107" color="#FFC107" size={18} className="me-1" />
                    <span className="fw-bold me-2">{partner.rating}</span>
                    <span className="text-muted">({partner.packages} packages)</span>
                  </div>

                  <div className="d-flex align-items-center mb-3">
                    <CheckCircleFill className="text-success me-2" size={18} />
                    <span className="text-muted">{partner.experience} experience</span>
                  </div>

                  <button className="glow-btn w-100 py-2 mt-2">
                    View Packages
                  </button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* CTA Section */}
      <div
        className="py-5 my-5"
        style={{
          background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
        }}
      >
        <Container>
          <Row className="text-center">
            <Col>
              <h2 className="fw-bold mb-3">Want to Become a Partner?</h2>
              <p className="text-muted mb-4" style={{ fontSize: "1.1rem" }}>
                Join our network of trusted travel agencies and grow your business
              </p>
              <button className="glow-btn px-5 py-3" style={{ fontSize: "1.1rem" }}>
                Apply for Partnership
              </button>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Partners;
