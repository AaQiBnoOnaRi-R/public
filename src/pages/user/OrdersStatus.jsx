import React, { useState } from "react";
import { Container, Row, Col, Card, Form, InputGroup } from "react-bootstrap";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import {
  Search,
  CheckCircleFill,
  ClockFill,
  XCircleFill,
  BoxSeam,
  Calendar,
  GeoAlt,
} from "react-bootstrap-icons";
import img1 from "../../assets/image2.jpg";
import useScrollReveal from "../../hooks/useScrollReveal";

const OrdersStatus = () => {
  const [orderId, setOrderId] = useState("");
  const [showResults, setShowResults] = useState(false);

  // Scroll reveal refs
  const searchSectionRef = useScrollReveal();
  const ordersRef = useScrollReveal();

  const handleSearch = (e) => {
    e.preventDefault();
    setShowResults(true);
  };

  const recentOrders = [
    {
      id: "ORD-2024-001",
      package: "15 Days Deluxe Umrah Package",
      status: "confirmed",
      date: "2024-12-15",
      hotel: "Hilton Makkah",
      travelers: 2,
      amount: "$4,500",
    },
    {
      id: "ORD-2024-002",
      package: "10 Days Economy Package",
      status: "pending",
      date: "2024-12-20",
      hotel: "Al Safwa Hotel",
      travelers: 4,
      amount: "$6,800",
    },
    {
      id: "ORD-2024-003",
      package: "20 Days Premium Package",
      status: "confirmed",
      date: "2025-01-10",
      hotel: "Swissotel Makkah",
      travelers: 2,
      amount: "$8,200",
    },
  ];

  const getStatusBadge = (status) => {
    const styles = {
      confirmed: { bg: "#d4edda", color: "#155724", icon: <CheckCircleFill /> },
      pending: { bg: "#fff3cd", color: "#856404", icon: <ClockFill /> },
      cancelled: { bg: "#f8d7da", color: "#721c24", icon: <XCircleFill /> },
    };
    return styles[status] || styles.pending;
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
          backgroundImage: `url(${img1})`,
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
                Track Your Order
              </h1>
              <p className="lead mb-0 hero-subtitle" style={{ fontSize: "clamp(1rem, 2.5vw, 1.2rem)" }}>
                Monitor your booking status and travel details
              </p>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Search Section */}
      <Container ref={searchSectionRef} className="my-4 my-md-5 px-3 px-md-4 scroll-reveal">
        <Row className="justify-content-center">
          <Col lg={8} md={10} xs={12}>
            <Card className="border-0 shadow-lg p-3 p-md-4">
              <Card.Body>
                <h4 className="fw-bold mb-3 mb-md-4 text-center" style={{ fontSize: "clamp(1.2rem, 3vw, 1.5rem)" }}>
                  Enter Order ID
                </h4>
                <Form onSubmit={handleSearch}>
                  <InputGroup size="lg" className="mb-3">
                    <InputGroup.Text style={{ backgroundColor: "#f8f9fa" }}>
                      <Search />
                    </InputGroup.Text>
                    <Form.Control
                      type="text"
                      placeholder="e.g., ORD-2024-001"
                      value={orderId}
                      onChange={(e) => setOrderId(e.target.value)}
                      required
                    />
                    <button className="glow-btn px-4" type="submit">
                      Track Order
                    </button>
                  </InputGroup>
                </Form>
                <p className="text-muted text-center mb-0" style={{ fontSize: "0.9rem" }}>
                  You can find your order ID in the confirmation email
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Recent Orders Section */}
      <Container ref={ordersRef} className="my-4 my-md-5 px-3 px-md-4 scroll-reveal">
        <Row className="mb-3 mb-md-4">
          <Col>
            <h3 className="fw-bold" style={{ fontSize: "clamp(1.3rem, 3vw, 1.75rem)" }}>
              Recent Orders
            </h3>
            <p className="text-muted" style={{ fontSize: "clamp(0.9rem, 2vw, 1rem)" }}>
              View your latest bookings and their status
            </p>
          </Col>
        </Row>

        <Row className="g-4">
          {recentOrders.map((order, index) => {
            const statusStyle = getStatusBadge(order.status);
            return (
              <Col key={index} lg={4} md={6} sm={12}>
                <Card className="h-100 border-0 shadow-sm">
                  <Card.Body className="p-4">
                    {/* Order Header */}
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h6 className="text-muted mb-1" style={{ fontSize: "0.85rem" }}>
                          Order ID
                        </h6>
                        <h5 className="fw-bold mb-0">{order.id}</h5>
                      </div>
                      <div
                        className="px-3 py-1 rounded-pill d-flex align-items-center gap-2"
                        style={{
                          backgroundColor: statusStyle.bg,
                          color: statusStyle.color,
                          fontSize: "0.85rem",
                          fontWeight: "600",
                        }}
                      >
                        {statusStyle.icon}
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </div>
                    </div>

                    {/* Package Name */}
                    <div className="mb-3">
                      <div className="d-flex align-items-start gap-2">
                        <BoxSeam className="text-primary mt-1" size={18} />
                        <div>
                          <h6 className="fw-bold mb-1">{order.package}</h6>
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="mb-2">
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <Calendar className="text-muted" size={16} />
                        <span className="text-muted" style={{ fontSize: "0.9rem" }}>
                          Departure: {order.date}
                        </span>
                      </div>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <GeoAlt className="text-muted" size={16} />
                        <span className="text-muted" style={{ fontSize: "0.9rem" }}>
                          {order.hotel}
                        </span>
                      </div>
                    </div>

                    <hr />

                    {/* Footer */}
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <small className="text-muted">
                          {order.travelers} Traveler{order.travelers > 1 ? "s" : ""}
                        </small>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-0 text-primary">{order.amount}</h5>
                      </div>
                    </div>

                    <button className="btn btn-outline-primary w-100 mt-3 py-2">
                      View Details
                    </button>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>

      {/* Help Section */}
      <div
        className="py-5 my-5"
        style={{
          background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
        }}
      >
        <Container>
          <Row className="text-center">
            <Col lg={8} className="mx-auto">
              <h2 className="fw-bold mb-3">Need Help with Your Booking?</h2>
              <p className="text-muted mb-4" style={{ fontSize: "1.1rem" }}>
                Our customer support team is available 24/7 to assist you
              </p>
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                <button className="glow-btn px-5 py-3">Contact Support</button>
                <button className="btn btn-outline-primary px-5 py-3">
                  FAQs
                </button>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default OrdersStatus;
