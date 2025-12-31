import React from 'react';
import kaabaImg from "../assets/image.jpg";
import "../styles/card-custom.css";

const UmrahPackageCard = () => {
  return (
    <div className="card package-card" style={{ fontFamily: "poppins, sans-serif", boxShadow: '0 10px 30px rgba(16,24,40,0.06)'}}>
      <div className="card-body">
        <h3 className="pkg-title">Economy Package</h3>
        <div className="pkg-sub">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>

        <div className="pkg-price-wrap">
          <div className="pkg-price">
            <span className="amount">$8,500</span>
            <span className="per">/ person</span>
          </div>
        </div>

        <div className="pkg-features">
          <div className="feature-item"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M9 16.2l-3.5-3.5L4 14.2 9 19.2 20 8.2 18.6 6.8z"/></svg><div>Daily meals</div></div>
          <div className="feature-item"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M9 16.2l-3.5-3.5L4 14.2 9 19.2 20 8.2 18.6 6.8z"/></svg><div>Duration: 21–25 Days</div></div>
          <div className="feature-item"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M9 16.2l-3.5-3.5L4 14.2 9 19.2 20 8.2 18.6 6.8z"/></svg><div>Round-trip airfare</div></div>
          <div className="feature-item"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M9 16.2l-3.5-3.5L4 14.2 9 19.2 20 8.2 18.6 6.8z"/></svg><div>Shared 3-star hotel (Makkah & Madinah)</div></div>
          <div className="feature-item"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M9 16.2l-3.5-3.5L4 14.2 9 19.2 20 8.2 18.6 6.8z"/></svg><div>Hajj visa processing</div></div>
          <div className="feature-item"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M9 16.2l-3.5-3.5L4 14.2 9 19.2 20 8.2 18.6 6.8z"/></svg><div>A/C bus transport during Manasik</div></div>

          <div className="book-row">
            <button className="book-pill">Book Now <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{width:20,height:20}}><path fill="currentColor" d="M12 2l8 8-8 8-1.4-1.4L16.2 11H4v-2h12.2l-5.6-5.6z"/></svg></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UmrahPackageCard;