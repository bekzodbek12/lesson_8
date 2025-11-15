import React from 'react';
import './FirstSection.css';
import Shoes from '../assets/krasofka.svg';

function FirstSection() {
  return (
    <>
      <section>
        <div className="box">
          <h1>Zamonaviy kiyimlar trendy bilan</h1>
          <div className="img">
            <button>Bog’lanish</button>
            <img src={Shoes} alt="Krasofka image" />
          </div>
        </div>
        <div className="team">
          <div className="image"></div>
          <div className="desc">
            <h3>o’z ishining ustasi bo’lgan jamoamiz</h3>
            <i className="fa-solid fa-arrow-right"></i>
          </div>
        </div>
      </section>
    </>
  );
}

export default FirstSection;
