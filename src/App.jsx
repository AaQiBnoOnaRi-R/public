import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import { Container } from "react-bootstrap";

import Login from "./pages/user/Login";
import Signup from "./pages/user/Signup";
import Home from "./pages/user/Home";
import AllPackages from "./pages/user/AllPackages";
import PackageDetail from "./pages/user/PackageDetail";
import PackageBooking from "./pages/user/PackageBooking";
import BookingOverview from "./pages/user/BookingOverview";
import Contact from "./pages/user/Contact";
import Partners from "./pages/user/Partners";
import OrdersStatus from "./pages/user/OrdersStatus";
import BlogList from "./pages/blog/BlogList";
// explicit .jsx extension can help Vite/HMR pick up newly created files reliably
import BlogDetail from "./pages/blog/BlogDetail.jsx";
import PublicPayment from "./pages/user/PublicPayment";

function App() {
  return (
    <div className="d-flex">
      <Container fluid className="px-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/packages" element={<AllPackages />} />
          <Route path="/packages/:id" element={<PackageDetail />} />
          <Route path="/booking/:packageId" element={<PackageBooking />} />
          <Route path="/booking-overview" element={<BookingOverview />} />
          <Route path="/booking-payment" element={<PublicPayment />} />
          <Route path="/booking-confirmation" element={<OrdersStatus />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/blogs" element={<BlogList />} />
          <Route path="/blogs/:slug" element={<BlogDetail />} />
          <Route path="/orders" element={<OrdersStatus />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </Container>
    </div>
  );
}

export default App;
