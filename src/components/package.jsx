import React from "react";
import UmrahPackageCard from "./UmrahPackageCard";
import UmrahPackageCard1 from "./UmrahPackageCard1";
import { Container, Row, Col, Card, Button } from "react-bootstrap";


const Package = () => {
  return (
  <div id="all-packages" className="my-5 py-5">
      <div className="mb-5">
        <h1
          style={{ fontFamily: "Nunito Sans, sans-serif", fontWeight: "900" }}
          className=" text-center"
        >
          All Packages
        </h1>
      </div>
      <Row className="g-4">
        <Col lg={3} md={6} sm={12}>
          <UmrahPackageCard />
        </Col>
        <Col lg={3} md={6} sm={12}>
          <UmrahPackageCard1 />
        </Col>
        <Col lg={3} md={6} sm={12}>
          <UmrahPackageCard1 />
        </Col>
        <Col lg={3} md={6} sm={12}>
          <UmrahPackageCard />
        </Col>
      </Row>

      <div className="d-flex align-items-center justify-content-center">
        <Button
          className="glow-btn rounded-pill px-5 py-3 mt-5"
        >
          View All
        </Button>
      </div>
    </div>
  );
};

export default Package;
