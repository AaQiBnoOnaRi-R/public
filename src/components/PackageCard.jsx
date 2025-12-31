import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Plane, Star, Hotel as HotelIcon, MapPin, PhoneCall, Bus, UtensilsCrossed } from 'lucide-react';
import img1 from '../assets/image2.jpg';

const PackageCard = ({ pkg, onBookNow }) => {
    const navigate = useNavigate();

    return (
        <Col xs={12} className="mb-4">
            <div
                className="card border-0"
                style={{
                    borderRadius: "16px",
                    overflow: "hidden",
                    transition: "all 0.3s ease",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(27, 120, 206, 0.15)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.08)";
                }}
            >
                <Row className="g-0">
                    {/* Left Side - Image */}
                    <Col md={4} lg={3}>
                        <div
                            style={{
                                height: "100%",
                                minHeight: "300px",
                                backgroundImage: `url(${img1})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                position: "relative",
                            }}
                        >
                            {/* Category Badge */}
                            <div
                                className="position-absolute top-0 start-0 m-3 px-3 py-1 rounded-pill"
                                style={{
                                    background: "linear-gradient(135deg, #1B78CE 0%, #0B5DA6 100%)",
                                    color: "white",
                                    fontSize: "0.75rem",
                                    fontWeight: "700",
                                }}
                            >
                                <i className="bi bi-star-fill me-1" style={{ fontSize: "0.7rem" }}></i>
                                {pkg.category}
                            </div>
                        </div>
                    </Col>

                    {/* Right Side - Content */}
                    <Col md={8} lg={9}>
                        <div className="card-body p-3 p-md-4">
                            <Row>
                                {/* Main Content - Left */}
                                <Col lg={8}>
                                    {/* Package Title */}
                                    <h4 className="fw-bold mb-2" style={{ color: "#1B78CE", fontSize: "1.5rem" }}>
                                        {pkg.name}
                                    </h4>

                                    {/* Location & Duration */}
                                    <div className="d-flex align-items-center gap-3 mb-3 flex-wrap">
                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-geo-alt-fill text-danger me-1"></i>
                                            <small className="text-muted">{pkg.location}</small>
                                        </div>
                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-calendar3 text-primary me-1"></i>
                                            <small className="text-muted">{pkg.duration}</small>
                                        </div>
                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-people-fill text-warning me-1"></i>
                                            <small className="text-muted">{pkg.persons}</small>
                                        </div>
                                    </div>

                                    {/* Flight Details */}
                                    {pkg.flightDetails && (
                                        <div className="mb-3 p-3 rounded" style={{ backgroundColor: "#f0f7ff", border: "1px solid #e0efff" }}>
                                            <div className="d-flex flex-column gap-3">
                                                {pkg.flightDetails.departure && (
                                                    <div>
                                                        <div className="d-flex align-items-start gap-2">
                                                            <Plane size={18} style={{ color: "#1B78CE", marginTop: "2px" }} />
                                                            <div className="flex-grow-1">
                                                                <div className="fw-semibold mb-1" style={{ color: "#1B78CE", fontSize: "0.9rem" }}>
                                                                    {pkg.flightDetails.departure.flightNumber || 'Flight'}
                                                                </div>
                                                                <div className="fw-semibold mb-1" style={{ color: "#333", fontSize: "0.85rem" }}>
                                                                    {pkg.flightDetails.departure.from} → {pkg.flightDetails.departure.to}
                                                                </div>
                                                                {pkg.flightDetails.departure.departureDateTime && (
                                                                    <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                                                                        {new Date(pkg.flightDetails.departure.departureDateTime).toLocaleDateString('en-US', {
                                                                            weekday: 'short',
                                                                            month: 'short',
                                                                            day: 'numeric',
                                                                            year: 'numeric'
                                                                        })} • {new Date(pkg.flightDetails.departure.departureDateTime).toLocaleTimeString('en-US', {
                                                                            hour: '2-digit',
                                                                            minute: '2-digit'
                                                                        })}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                                {pkg.flightDetails.return && (
                                                    <div>
                                                        <div className="d-flex align-items-start gap-2">
                                                            <Plane size={18} style={{ color: "#1B78CE", transform: "scaleX(-1)", marginTop: "2px" }} />
                                                            <div className="flex-grow-1">
                                                                <div className="fw-semibold mb-1" style={{ color: "#1B78CE", fontSize: "0.9rem" }}>
                                                                    {pkg.flightDetails.return.flightNumber || 'Flight'}
                                                                </div>
                                                                <div className="fw-semibold mb-1" style={{ color: "#333", fontSize: "0.85rem" }}>
                                                                    {pkg.flightDetails.return.from} → {pkg.flightDetails.return.to}
                                                                </div>
                                                                {pkg.flightDetails.return.departureDateTime && (
                                                                    <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                                                                        {new Date(pkg.flightDetails.return.departureDateTime).toLocaleDateString('en-US', {
                                                                            weekday: 'short',
                                                                            month: 'short',
                                                                            day: 'numeric',
                                                                            year: 'numeric'
                                                                        })} • {new Date(pkg.flightDetails.return.departureDateTime).toLocaleTimeString('en-US', {
                                                                            hour: '2-digit',
                                                                            minute: '2-digit'
                                                                        })}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Hotel Info with Star Rating */}
                                    <div className="mb-3 p-2 rounded" style={{ backgroundColor: "#f0f7ff", border: "1px solid #e0efff" }}>
                                        <div className="d-flex align-items-center gap-2">
                                            <HotelIcon size={16} style={{ color: "#1B78CE" }} />
                                            <small className="fw-semibold" style={{ color: "#333" }}>
                                                {pkg.hotel}
                                            </small>
                                            {/* Star Rating - 5 stars */}
                                            <div className="d-flex align-items-center gap-0">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={14} fill="#fbbf24" stroke="#fbbf24" />
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Transport Info */}
                                    {pkg.transport && (
                                        <div className="mb-3 p-2 rounded" style={{ backgroundColor: "#f0f7ff", border: "1px solid #e0efff" }}>
                                            <div className="d-flex align-items-center gap-2">
                                                <Bus size={16} style={{ color: "#1B78CE" }} />
                                                <small className="fw-semibold" style={{ color: "#333" }}>
                                                    Transport: {pkg.transport}
                                                </small>
                                            </div>
                                        </div>
                                    )}

                                    {/* Food Info */}
                                    {pkg.food && (
                                        <div className="mb-3 p-2 rounded" style={{ backgroundColor: "#f0f7ff", border: "1px solid #e0efff" }}>
                                            <div className="d-flex align-items-center gap-2">
                                                <UtensilsCrossed size={16} style={{ color: "#1B78CE" }} />
                                                <small className="fw-semibold" style={{ color: "#333" }}>
                                                    Food: {pkg.food}
                                                </small>
                                            </div>
                                        </div>
                                    )}

                                    {/* Ziyarat Info */}
                                    {pkg.ziyarat && (
                                        <div className="mb-3 p-2 rounded" style={{ backgroundColor: "#f0f7ff", border: "1px solid #e0efff" }}>
                                            <div className="d-flex align-items-center gap-2">
                                                <MapPin size={16} style={{ color: "#1B78CE" }} />
                                                <small className="fw-semibold" style={{ color: "#333" }}>
                                                    Ziyarat: {pkg.ziyarat}
                                                </small>
                                            </div>
                                        </div>
                                    )}

                                    {/* Package Features */}
                                    <div className="mb-3">
                                        <div className="d-flex flex-wrap gap-2">
                                            <div className="d-flex align-items-center gap-1 px-2 py-1 rounded" style={{ backgroundColor: "#fef3c7", fontSize: "0.75rem" }}>
                                                <HotelIcon size={12} style={{ color: "#f59e0b" }} />
                                                <span style={{ color: "#92400e" }}>5-Star Hotel</span>
                                            </div>
                                            <div className="d-flex align-items-center gap-1 px-2 py-1 rounded" style={{ backgroundColor: "#dbeafe", fontSize: "0.75rem" }}>
                                                <Plane size={12} style={{ color: "#2563eb" }} />
                                                <span style={{ color: "#1e3a8a" }}>Direct Flights</span>
                                            </div>
                                            <div className="d-flex align-items-center gap-1 px-2 py-1 rounded" style={{ backgroundColor: "#dcfce7", fontSize: "0.75rem" }}>
                                                <MapPin size={12} style={{ color: "#16a34a" }} />
                                                <span style={{ color: "#14532d" }}>Ziyarat Tours</span>
                                            </div>
                                            <div className="d-flex align-items-center gap-1 px-2 py-1 rounded" style={{ backgroundColor: "#f3e8ff", fontSize: "0.75rem" }}>
                                                <PhoneCall size={12} style={{ color: "#9333ea" }} />
                                                <span style={{ color: "#581c87" }}>24/7 Support</span>
                                            </div>
                                        </div>
                                    </div>
                                </Col>

                                {/* Pricing Section - Right */}
                                <Col lg={4}>
                                    <div className="h-100 d-flex flex-column">
                                        {/* Room Pricing */}
                                        {pkg.roomPricing && (
                                            <div className="mb-3">
                                                <h6 className="fw-bold mb-2" style={{ color: "#1B78CE", fontSize: "0.9rem" }}>
                                                    <i className="bi bi-tag-fill me-1"></i>
                                                    Room Pricing
                                                </h6>
                                                <div className="d-flex flex-column gap-1">
                                                    {pkg.roomPricing.sharing > 0 && (
                                                        <div className="d-flex justify-content-between align-items-center p-2 rounded" style={{
                                                            backgroundColor: "#f5f5f5"
                                                        }}>
                                                            <small className="d-flex align-items-center gap-1" style={{ fontSize: "0.75rem", color: "#666" }}>
                                                                <i className="bi bi-door-open" style={{ color: "#667eea" }}></i>
                                                                Sharing
                                                            </small>
                                                            <small className="fw-bold" style={{ fontSize: "0.8rem", color: "#333" }}>
                                                                Rs. {pkg.roomPricing.sharing.toLocaleString()}
                                                            </small>
                                                        </div>
                                                    )}
                                                    {pkg.roomPricing.quint > 0 && (
                                                        <div className="d-flex justify-content-between align-items-center p-2 rounded" style={{
                                                            backgroundColor: "#f5f5f5"
                                                        }}>
                                                            <small className="d-flex align-items-center gap-1" style={{ fontSize: "0.75rem", color: "#666" }}>
                                                                <i className="bi bi-door-open" style={{ color: "#f093fb" }}></i>
                                                                Quint
                                                            </small>
                                                            <small className="fw-bold" style={{ fontSize: "0.8rem", color: "#333" }}>
                                                                Rs. {pkg.roomPricing.quint.toLocaleString()}
                                                            </small>
                                                        </div>
                                                    )}
                                                    {pkg.roomPricing.quad > 0 && (
                                                        <div className="d-flex justify-content-between align-items-center p-2 rounded" style={{
                                                            backgroundColor: "#f5f5f5"
                                                        }}>
                                                            <small className="d-flex align-items-center gap-1" style={{ fontSize: "0.75rem", color: "#666" }}>
                                                                <i className="bi bi-door-open" style={{ color: "#4facfe" }}></i>
                                                                Quad
                                                            </small>
                                                            <small className="fw-bold" style={{ fontSize: "0.8rem", color: "#333" }}>
                                                                Rs. {pkg.roomPricing.quad.toLocaleString()}
                                                            </small>
                                                        </div>
                                                    )}
                                                    {pkg.roomPricing.triple > 0 && (
                                                        <div className="d-flex justify-content-between align-items-center p-2 rounded" style={{
                                                            backgroundColor: "#f5f5f5"
                                                        }}>
                                                            <small className="d-flex align-items-center gap-1" style={{ fontSize: "0.75rem", color: "#666" }}>
                                                                <i className="bi bi-door-open" style={{ color: "#fa709a" }}></i>
                                                                Triple
                                                            </small>
                                                            <small className="fw-bold" style={{ fontSize: "0.8rem", color: "#333" }}>
                                                                Rs. {pkg.roomPricing.triple.toLocaleString()}
                                                            </small>
                                                        </div>
                                                    )}
                                                    {pkg.roomPricing.double > 0 && (
                                                        <div className="d-flex justify-content-between align-items-center p-2 rounded" style={{
                                                            backgroundColor: "#f5f5f5"
                                                        }}>
                                                            <small className="d-flex align-items-center gap-1" style={{ fontSize: "0.75rem", color: "#666" }}>
                                                                <i className="bi bi-door-open" style={{ color: "#30cfd0" }}></i>
                                                                Double
                                                            </small>
                                                            <small className="fw-bold" style={{ fontSize: "0.8rem", color: "#333" }}>
                                                                Rs. {pkg.roomPricing.double.toLocaleString()}
                                                            </small>
                                                        </div>
                                                    )}
                                                    {pkg.childDiscount > 0 && (
                                                        <div className="d-flex justify-content-between align-items-center p-2 rounded" style={{
                                                            backgroundColor: "#dcfce7"
                                                        }}>
                                                            <small className="d-flex align-items-center gap-1" style={{ fontSize: "0.75rem", color: "#166534" }}>
                                                                <i className="bi bi-tag-fill" style={{ color: "#16a34a" }}></i>
                                                                Child Discount
                                                            </small>
                                                            <small className="fw-bold" style={{ fontSize: "0.8rem", color: "#166534" }}>
                                                                Per Child Rs {pkg.childDiscount.toLocaleString()}/. discount.
                                                            </small>
                                                        </div>
                                                    )}
                                                    {pkg.infantPrice > 0 && (
                                                        <div className="d-flex justify-content-between align-items-center p-2 rounded" style={{
                                                            backgroundColor: "#f5f5f5"
                                                        }}>
                                                            <small className="d-flex align-items-center gap-1" style={{ fontSize: "0.75rem", color: "#666" }}>
                                                                <i className="bi bi-person-hearts" style={{ color: "#ff69b4" }}></i>
                                                                Infant
                                                            </small>
                                                            <small className="fw-bold" style={{ fontSize: "0.8rem", color: "#333" }}>
                                                                Rs. {pkg.infantPrice.toLocaleString()}
                                                            </small>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {/* Action Buttons */}
                                        <div className="mt-auto d-flex flex-column gap-2">
                                            <button
                                                className="glow-btn w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                                                onClick={() => onBookNow ? onBookNow(pkg) : navigate(`/booking/${pkg.id}`)}
                                                style={{
                                                    fontSize: "0.95rem",
                                                    fontWeight: "700",
                                                    borderRadius: "10px",
                                                }}
                                            >
                                                <i className="bi bi-cart-check-fill"></i>
                                                Book Now
                                            </button>
                                            <button
                                                className="btn btn-outline-primary w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                                                onClick={() => navigate(`/packages/${pkg.id}`)}
                                                style={{
                                                    fontSize: "0.9rem",
                                                    fontWeight: "600",
                                                    borderRadius: "10px",
                                                }}
                                            >
                                                <i className="bi bi-eye-fill"></i>
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    </Col>
                </Row>
            </div>
        </Col>
    );
};

export default PackageCard;
