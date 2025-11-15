import React, { useState } from "react";
import "./Category.css";

const initialCategories = [
  { name: "MAN", active: true },
  { name: "WOMAN", active: false },
  { name: "KIDS", active: false },
  { name: "WOMAN", active: false },
  { name: "KIDS", active: false },
  { name: "ALL", active: false, isCircle: true },
];

const Category = () => {
  const [categories, setCategories] = useState(initialCategories);

  const handleActive = (index) => {
    const updated = categories.map((cat, i) => ({
      ...cat,
      active: i === index, 
    }));
    setCategories(updated);
  };

  return (
    <section className="category-section">
      <h2 className="category-title">
        KENG QAMROVLI MAHSULOTLAR ISTALGAN TURDA
      </h2>

      <div className="category-grid">
        {categories.map((cat, index) => (
          <div
            key={index}
            className={`category-card ${cat.isCircle ? "circle-card" : ""}`}
            onClick={() => handleActive(index)}
          >
            {!cat.isCircle && (
              <div className={`card-footer ${cat.active ? "active" : ""}`}>
                <span>{cat.name}</span>
                <span className="arrow">↗️</span>
              </div>
            )}
            {cat.isCircle && (
              <div className="circle-content">
                <div className="circle-button">↗️</div>
                <span className="circle-label">ALL</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
