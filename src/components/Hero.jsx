import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section">
      <h2 className="hero-title">BIZ BOZORNING KATTA QISMINI EGALLADIK</h2>

      <div className="card-container">
        <div className="hero-card"></div>
        <div className="hero-card big-card">
          <div className="card-footer">
            <span>Providing intermediary services<br />and talented freelancers</span>
            <span className="arrow">↗️</span>
          </div>
        </div>
        <div className="hero-card"></div>
        <div className="hero-card"></div>
      </div>
    </section>
  );
};

export default Hero;