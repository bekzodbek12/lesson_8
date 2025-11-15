import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Category from './components/Category';
import ProductImages from './components/ProductImages';
import Footer from './components/Footer';
import FirstSection from './components/FirstSection';

function App() {
  return (
    <div className="container">
      <Header />
      <FirstSection />
      <Hero />
      <Category />
      <ProductImages />
      <Footer />
    </div>
  );
}

export default App;
