import React, { useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const PublicPayment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { bookingData, packageData, totalAmount } = location.state || {};

    const [isConfirming, setIsConfirming] = useState(false);

    if (!bookingData || !packageData) {
        return (
            <Container className="py-5">
                <h3>No booking data found</h3>
                <Button onClick={() => navigate('/packages')}>Back to Packages</Button>
            </Container>
        );
    }

    const handleConfirmBooking = async () => {
        setIsConfirming(true);
        try {
            // Update booking status to Confirmed using the confirm endpoint
            const response = await axios.post(
                `http://127.0.0.1:8000/api/public/booking-details/${bookingData.id}/confirm/`
            );

            console.log('Booking confirmed:', response.data);

            // Navigate to confirmation page
            navigate('/booking-confirmation', {
                state: {
                    bookingData: response.data,
                    packageData: packageData
                }
            });
        } catch (error) {
            console.error('Error confirming booking:', error);
            alert('Failed to confirm booking. Please try again.');
        } finally {
            setIsConfirming(false);
        }
    };

    return (
        <div className="min-vh-100" style={{ fontFamily: "Poppins, sans-serif", backgroundColor: "#f8f9fa" }}>
            <Container>
                <div className="px-3 mt-3 px-lg-4">
                    {/* Step Progress */}
                    <div className="row mb-4">
                        <div className="col-12">
                            <div className="d-flex align-items-center flex-wrap">
                                {/* Step 1 */}
                                <div className="d-flex align-items-center me-4">
                                    <div
                                        className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: "30px",
                                            height: "30px",
                                            fontSize: "14px",
                                        }}
                                    >
                                        1
                                    </div>
                                    <span className="ms-2 text-primary fw-bold">
                                        Booking Detail
                                    </span>
                                </div>

                                {/* Line 1 (active) */}
                                <div
                                    className="flex-grow-1"
                                    style={{ height: "2px", backgroundColor: "#0d6efd" }}
                                ></div>

                                {/* Step 2 (now marked complete) */}
                                <div className="d-flex align-items-center mx-4">
                                    <div
                                        className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: "30px",
                                            height: "30px",
                                            fontSize: "14px",
                                        }}
                                    >
                                        2
                                    </div>
                                    <span className="ms-2 text-primary fw-bold">
                                        Booking Review
                                    </span>
                                </div>

                                {/* Line 2 (active) */}
                                <div
                                    className="flex-grow-1"
                                    style={{ height: "2px", backgroundColor: "#0d6efd" }}
                                ></div>

                                {/* Step 3 (still upcoming) */}
                                <div className="d-flex align-items-center">
                                    <div
                                        className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: "30px",
                                            height: "30px",
                                            fontSize: "14px",
                                        }}
                                    >
                                        3
                                    </div>
                                    <span className="ms-2 text-primary fw-bold">Payment</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Package Details */}
                    <h5 className="mb-3 fw-bold">Package Details</h5>
                    <Card className="mb-4">
                        <Card.Body>
                            <Row>
                                <Col md={8}>
                                    <h4 className="mb-3 fw-bold">{packageData.title || "Umrah Package"}</h4>

                                    <div className="mb-2">
                                        <strong>Hotels:</strong>
                                        <div className="small text-muted">
                                            {packageData.hotels?.map((hotel, idx) => (
                                                `${hotel.number_of_nights} Nights at ${hotel.hotel_info?.star_rating || 5}★ (${hotel.hotel_name})`
                                            )).join(" / ") || "N/A"}
                                        </div>
                                    </div>

                                    <div className="mb-2">
                                        <strong>Transport:</strong>
                                        <div className="small text-muted">
                                            {(() => {
                                                const transport = packageData.transport?.[0];
                                                const reference = transport?.transport_sector_info?.reference;
                                                if (reference) {
                                                    const referenceMap = {
                                                        'full_package': 'R/T - Jed(A)-Mak(H)-Med(H)-Mak(H)-Jed(A)',
                                                        'jeddah_makkah': 'Jed(A)-Mak(H)',
                                                        'makkah_madinah': 'Mak(H)-Med(H)',
                                                        'madinah_makkah': 'Med(H)-Mak(H)',
                                                        'makkah_jeddah': 'Mak(H)-Jed(A)',
                                                        'jeddah_madinah': 'Jed(A)-Med(H)',
                                                        'madinah_jeddah': 'Med(H)-Jed(A)',
                                                    };
                                                    return referenceMap[reference] || reference.replace(/_/g, '-').toUpperCase();
                                                }
                                                return transport?.transport_sector_info?.name || "N/A";
                                            })()}
                                        </div>
                                    </div>

                                    <div className="mb-2">
                                        <strong>Food:</strong>
                                        <div className="small text-muted">
                                            {(packageData.food_selling_price || 0) > 0 ? "INCLUDED" : "N/A"}
                                        </div>
                                    </div>

                                    <div className="mb-2">
                                        <strong>Ziyarat:</strong>
                                        <div className="small text-muted">
                                            {((packageData.makkah_ziyarat_selling_price || 0) > 0 || (packageData.madinah_ziyarat_selling_price || 0) > 0) ? "YES" : "N/A"}
                                        </div>
                                    </div>
                                </Col>

                                <Col md={4} className="text-end">
                                    <h5 className="fw-bold mb-0">Rs. {(totalAmount || 0).toLocaleString()}</h5>
                                    <small className="text-muted">Total Amount</small>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>

                    {/* Booking Information */}
                    <h5 className="mb-3 fw-bold">Booking Information</h5>
                    <Card className="mb-4">
                        <Card.Body>
                            <Row>
                                <Col md={6}>
                                    <div className="mb-2">
                                        <strong>Booking Number:</strong>
                                        <div className="text-muted">{bookingData.booking_number || 'N/A'}</div>
                                    </div>
                                    <div className="mb-2">
                                        <strong>Status:</strong>
                                        <div className="text-muted">
                                            <span className="badge bg-warning">{bookingData.status || 'Under-process'}</span>
                                        </div>
                                    </div>
                                </Col>
                                <Col md={6}>
                                    <div className="mb-2">
                                        <strong>Total Passengers:</strong>
                                        <div className="text-muted">{bookingData.total_pax || 0}</div>
                                    </div>
                                    <div className="mb-2">
                                        <strong>Booking Date:</strong>
                                        <div className="text-muted">
                                            {bookingData.date ? new Date(bookingData.date).toLocaleDateString() : 'N/A'}
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>

                    {/* Payment Instructions */}
                    <h5 className="mb-3 fw-bold">Payment Instructions</h5>
                    <Card className="mb-4">
                        <Card.Body>
                            <div className="alert alert-info">
                                <h6 className="fw-bold">How to Complete Payment:</h6>
                                <ol className="mb-0">
                                    <li>Transfer the total amount to our company bank account</li>
                                    <li>Keep the payment receipt/slip for your records</li>
                                    <li>Click "Confirm Booking" below to finalize your booking</li>
                                    <li>Our team will contact you shortly to verify payment</li>
                                </ol>
                            </div>

                            <div className="mt-3">
                                <h6 className="fw-bold">Bank Account Details:</h6>
                                <div className="p-3 bg-light rounded">
                                    <div className="mb-2">
                                        <strong>Bank Name:</strong> [Your Bank Name]
                                    </div>
                                    <div className="mb-2">
                                        <strong>Account Title:</strong> [Your Company Name]
                                    </div>
                                    <div className="mb-2">
                                        <strong>Account Number:</strong> [Account Number]
                                    </div>
                                    <div className="mb-2">
                                        <strong>IBAN:</strong> [IBAN Number]
                                    </div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>

                    {/* Total Payment Section */}
                    <Card className="mb-4 p-3">
                        <h5 className="mb-0 fw-bold">Total Payment</h5>
                        <Card.Body>
                            <Row>
                                <Col md={6}>
                                    <div className="fw-bold">Package Total</div>
                                    <div>{bookingData.total_pax || 0} Passengers</div>
                                </Col>
                                <Col md={6}>
                                    <div className="fw-bold">Total Amount</div>
                                    <div className="text-primary fs-4">Rs. {(totalAmount || 0).toLocaleString()}/-</div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>

                    {/* Action Buttons */}
                    <div className="mt-2 d-flex justify-content-start gap-2 mb-5">
                        <Button
                            variant="outline-secondary"
                            onClick={() => navigate(-1)}
                            disabled={isConfirming}
                        >
                            Go Back
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleConfirmBooking}
                            disabled={isConfirming}
                            style={{ backgroundColor: '#09559B', borderColor: '#09559B' }}
                        >
                            {isConfirming ? 'Processing...' : 'Confirm Booking'}
                        </Button>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default PublicPayment;
