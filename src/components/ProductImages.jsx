import React from 'react';
import './ProductImages.css';

const cards = new Array(9).fill({
  title: 'Providing intermediary services',
  indicators: [true, true, true],
});

const ProductImages = () => {
  return (
    <section className="product-gallery">
      <h2 className="gallery-title">O‘ZGACHA KO‘RINISH VA SIFAT UYG‘UNLIGI</h2>

      <div className="gallery-grid">
        {cards.map((card, index) => (
          <div key={index} className="gallery-card">
            <div className="card-image"></div>
            <div className="card-footer">
              <p>{card.title}</p>
              <div className="indicators">
                <span className="dot green"></span>
                <span className="dot purple"></span>
                <span className="dot blue"></span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="gallery-button-wrapper">
        <button className="gallery-button">Batafsil</button>
      </div>
    </section>
  );
};

export default ProductImages;
