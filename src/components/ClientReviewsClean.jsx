import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import client from "../assets/client.jpg";
import "./ClientReviews.css";

const ClientReviewsClean = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const reviews = [
    {
      id: 1,
      name: "Steven Gill",
      position: "Head of Sales",
      image: client,
      review:
        "Simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      position: "Travel Agent",
      image: client,
      review:
        "Exceptional service and support from Saer Karo Travels. Their team handled all our Umrah bookings with utmost professionalism.",
    },
    {
      id: 3,
      name: "Ahmed Khan",
      position: "Business Owner",
      image: client,
      review:
        "Outstanding experience with Saer Karo Travels. Their competitive pricing and excellent customer service made our partnership very successful.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % reviews.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [reviews.length]);

  const prevIndex = (idx) => (idx - 1 + reviews.length) % reviews.length;
  const nextIndex = (idx) => (idx + 1) % reviews.length;

  return (
    <section className="client-reviews-section" aria-labelledby="our-stories">
      <Container>
        <Row className="text-center mb-4">
          <Col>
            <h2 id="our-stories" className="section-title">Our Stories</h2>
            <p className="section-sub">Here are the reviews from our partner</p>
          </Col>
        </Row>

        <Row className="align-items-center gy-4">
          <Col>
            <div className="carousel-3d">
              <div className="carousel-stage">
                {reviews.map((r, i) => {
                  const pos =
                    i === activeSlide
                      ? "card-center"
                      : i === prevIndex(activeSlide)
                      ? "card-left"
                      : i === nextIndex(activeSlide)
                      ? "card-right"
                      : "card-hidden";

                  return (
                    <article key={r.id} className={`card-3d ${pos}`} aria-hidden={i !== activeSlide}>
                      <div className="card-inner">
                        <div className="card-content">
                          <p className="review-text">{r.review}</p>
                        </div>

                        <div className="card-meta d-flex align-items-center">
                          <img src={r.image} alt={r.name} className="review-avatar" />
                          <div className="ms-3">
                            <div className="review-name">{r.name}</div>
                            <div className="review-position">{r.position}</div>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="carousel-controls">
                <button
                  className="ctrl prev"
                  aria-label="Previous review"
                  onClick={() => setActiveSlide((s) => (s - 1 + reviews.length) % reviews.length)}
                >
                  ‹
                </button>
                <button
                  className="ctrl next"
                  aria-label="Next review"
                  onClick={() => setActiveSlide((s) => (s + 1) % reviews.length)}
                >
                  ›
                </button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ClientReviewsClean;
