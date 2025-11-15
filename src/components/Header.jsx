import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">TRENDY</div>
        <nav className="nav-menu">
          <a href="#">About us</a>
          <a href="#">Kategoriyalar</a>
          <a href="#">Mahsulotlar</a>
          <a href="#">Contact us</a>
        </nav>
      </div>

      <div className="header-right">
        <div className="language-switch">
          <span>Uz</span>
          <span> | </span>
          <span>Ru</span>
          <span> | </span>
          <span>En</span>
        </div>
        <button className="contact-button">Bog'lanish</button>
      </div>
    </header>
  );
};

export default Header;