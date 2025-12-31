import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './WhyChooseUs.css';
import Area from '../assets/area.jpg';
import Loptop from '../assets/loptop.jpg';
import { ShieldCheck, HouseFill, PeopleFill, Globe2, Clock, Award, LightningCharge } from 'react-bootstrap-icons';

const features = [
  {
    id: 1,
    icon: <ShieldCheck size={28} />, 
    title: 'Trusted & Secure',
    text: 'Verified partners and secure payment flow for peace of mind.',
  },
  {
    id: 2,
    icon: <HouseFill size={28} />,
    title: 'Hotels Near Haram',
    text: 'Carefully selected hotels with convenient walking distance.',
  },
  {
    id: 3,
    icon: <Globe2 size={28} />,
    title: 'Flexible Dates',
    text: 'Multiple departure windows and customizable group options.',
  },
  {
    id: 4,
    icon: <PeopleFill size={28} />,
    title: 'Dedicated B2B Support',
    text: '24/7 agent support and account management for partners.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-section" aria-labelledby="why-heading">
      <Container fluid className="px-0">
        <div className="why-inner mx-auto">
          <header className="text-center mb-4">
            <h2 id="why-heading" className="why-title">Why Choose Saer Karo Travels</h2>
            <p className="why-lead text-muted">
              Professional Umrah services for travel agents and pilgrims — reliable hotels, simple visa handling, and partner-first support.
            </p>
          </header>

          <Row className="g-4 mb-5 why-features">
            {features.map((f) => (
              // use 4-per-row on large screens (lg)
              <Col key={f.id} md={6} lg={3}>
                <article className="why-card p-4 h-100" aria-labelledby={`feature-${f.id}`}>
                  <div className="d-flex align-items-start gap-3">
                    <div className="why-icon">{f.icon}</div>
                    <div>
                      <h3 id={`feature-${f.id}`} className="mb-2 fw-bold">{f.title}</h3>
                      <p className="mb-0 text-muted small">{f.text}</p>
                    </div>
                  </div>
                </article>
              </Col>
            ))}
          </Row>

          {/* Partner-focused operations - redesigned as feature cards + stats */}
          <Row className="align-items-center why-split partner-section">
            <Col lg={6} className="mb-4 mb-lg-0">
              <h3 className="mb-3 fw-bold partner-title">Partner-focused operations</h3>
              <p className="text-muted mb-4 partner-lead">
                Built for travel partners: scalable inventory, tailored pricing, and dedicated operations so you can sell with confidence.
              </p>

              <div className="partner-cards d-flex flex-column flex-sm-row gap-3">
                <div className="partner-card p-3 d-flex align-items-start gap-3">
                  <div className="pc-icon bg-soft">
                    <LightningCharge size={22} />
                  </div>
                  <div>
                    <div className="fw-bold">Fast Turnarounds</div>
                    <div className="text-muted small">Rapid confirmations and streamlined operations.</div>
                  </div>
                </div>

                <div className="partner-card p-3 d-flex align-items-start gap-3">
                  <div className="pc-icon bg-soft">
                    <Clock size={22} />
                  </div>
                  <div>
                    <div className="fw-bold">24/7 Support</div>
                    <div className="text-muted small">Agent desk available around the clock for urgent needs.</div>
                  </div>
                </div>

                <div className="partner-card p-3 d-flex align-items-start gap-3">
                  <div className="pc-icon bg-soft">
                    <Award size={22} />
                  </div>
                  <div>
                    <div className="fw-bold">Proven Reliability</div>
                    <div className="text-muted small">High fulfillment rates and verified suppliers.</div>
                  </div>
                </div>
              </div>

              <div className="d-flex gap-3 align-items-center mt-4">
                <div className="partner-stats d-flex align-items-center gap-4">
                  <div>
                    <div className="stat-number">98%</div>
                    <div className="text-muted small">On-time fulfillment</div>
                  </div>
                  <div>
                    <div className="stat-number">24/7</div>
                    <div className="text-muted small">Support</div>
                  </div>
                  <div>
                    <div className="stat-number">120+</div>
                    <div className="text-muted small">Partner hotels</div>
                  </div>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <div className="why-image shadow-lg partner-image">
                <img src={Area} alt="Pilgrims at Masjid al-Nabawi"/>
              </div>
            </Col>
          </Row>

          {/* Trusted partners block - logos grid + callout */}
          <Row className="mt-5 why-partners align-items-center partners-block">
            <Col lg={6} className="mb-4 mb-lg-0">
              <div className="why-image shadow-lg partners-visual">
                <img src={Loptop} alt="Professional workspace with laptop"/>
                <div className="partners-badge">
                  <div className="badge-trust">Trusted Supplier</div>
                  <div className="badge-note text-muted">Preferred rates for partners</div>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <h3 className="mb-3 fw-bold partner-title">Trusted by agents across the region</h3>
              <p className="text-muted mb-4 partner-lead">
                Agencies rely on our verified supply chain and transparent pricing. Join the network or request a tailored partnership plan.
              </p>

              <div className="partners-grid d-flex flex-wrap gap-3">
                {[Loptop, Area, Loptop, Area, Loptop, Area].map((img, idx) => (
                  <div key={idx} className="brand-logo shadow-sm">
                    <img src={img} alt={`partner-${idx}`} />
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <Button className="glow-btn why-cta" size="lg">Join Our Network</Button>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;