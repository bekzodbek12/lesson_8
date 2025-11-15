import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="contact-section">
        <div className="contact-form">
          <h3>MALUMOTINGIZNI QOLDIRING <br /> ALOQAGA CHIQAMIZ</h3>
          <div>
          <input type="text" placeholder="Ism" />
          <input type="tel" placeholder="Telefon" />
          <button>Yuborish</button>
          </div>
        </div>

        <div className="map-container">
          <iframe
            title="Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.3173263855193!2d69.2882530758609!3d41.31115147130319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b8d6820e1b1%3A0x9e41d1643a2b19c4!2sAmity%20University%20Tashkent!5e0!3m2!1sen!2s!4v1668975378352!5m2!1sen!2s"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-top-links">
          <div className="footer-logo">TRENDY</div>
          <nav className="footer-nav">
            <a href="#">About us</a>
            <a href="#">Care</a>
            <a href="#">Cons Service</a>
            <a href="#">Contact us</a>
          </nav>
        </div>

        <div className="social-links">
          <a href="#">Telegram</a>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
        </div>

        <div className="footer-info">
          <div>

          <span>Design by: Oybek Yusuf</span>
          <span>2025 yil, Trendy.uz</span>
          </div>
          <span>Code by: Azamjon Abdullayev</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;