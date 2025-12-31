import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import Navbar from "../../components/Navbar";
import UmrahPackageCard from "../../components/UmrahPackageCard";
import UmrahPackageCard1 from "../../components/UmrahPackageCard1";
import img1 from "../../assets/image2.jpg";
import img2 from "../../assets/image.jpg";
import img3 from "../../assets/image3.jpg";
import Package from "../../components/package";
import WhyChooseUs from "../../components/WhyChooseUs";
import ClientReviews from "../../components/ClientReviewsClean";
import ContactSection from "../../components/ContactSection";
import NewsletterSection from "../../components/NewsletterSection";
import Footer from "../../components/Footer";

const Home = () => {
  const images = [img1, img2, img3];
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [sliding, setSliding] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    // Single interval that advances slides. Use functional updates to avoid
    // recreating the interval on every slide change (prevents drift).
    const interval = setInterval(() => {
      setCurrent((c) => {
        const next = (c + 1) % images.length;
        setPrev(c); // mark current as prev so it can fade out
        setSliding(true);
        // clear any existing timeout and schedule clearing prev after fade/slide duration
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
          setPrev(null);
          setSliding(false);
        }, 900);
        return next;
      });
    }, 4000);

    return () => {
      clearInterval(interval);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [images.length]);

  return (
    <div>
      <div className="hero-section">
        {/* Background layers: previous (fades out) and current */}
        {prev !== null && (
          <div
            className={`hero-bg-layer prev ${sliding ? 'exiting' : ''}`}
            style={{ backgroundImage: `url(${images[prev]})` }}
          />
        )}
        <div
          className={`hero-bg-layer current ${sliding ? 'entering' : ''}`}
          style={{ backgroundImage: `url(${images[current]})` }}
        />

        {/* Overlay placed above background layers but below content so content/pane images are not dimmed */}
        <div className="hero-overlay" />

        <Container>
          <Navbar />
          <Row className="mt-5 py-4 align-items-center">
            <Col md={5} style={{ fontFamily: "Nunito Sans, sans-serif" }}>
              <h1 className="hero-heading mt-5">
                Solution for The <br /> Hajj & Umrah
              </h1>

              <p className="hero-subtext mt-4">
                Are you looking for amazing plane tickets and worry-free travel
                arrangements? We provide trusted Umrah packages with flexible
                dates, comfortable hotels, and complete transport.
              </p>

              <div className="mt-4">
                <Button className="glow-btn rounded-pill hero-cta">
                  Contact Us
                </Button>
              </div>
            </Col>

            <Col md={7} className="d-flex justify-content-end mt-4 mt-md-0">
              <div style={{ maxWidth: 720, width: "100%" }}>
                <div className="pane-slider" style={{ borderRadius: 18, overflow: 'hidden' }}>
                  {/* prev image slides left when exiting */}
                  {prev !== null && (
                    <img
                      src={images[prev]}
                      alt="prev"
                      className={`pane-img pane-prev ${sliding ? 'exiting' : ''}`}
                    />
                  )}

                  {/* current image slides in from right */}
                  <img
                    src={images[current]}
                    alt="current"
                    className={`pane-img pane-current ${sliding ? 'entering' : ''}`}
                  />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <Container fluid className="px-5">
        {/* Package */}
        <Row>
          <Col>
            <Package />
          </Col>
        </Row>

        {/* Choose us */}
        <WhyChooseUs />
        {/* Reviews */}
        <ClientReviews />
        {/* contact */}
        <ContactSection />
        {/* new */}
        <NewsletterSection />
      </Container>

      {/* footer (rendered outside the padded container so it spans full width) */}
      <Footer />
    </div>
  );
};

export default Home;
