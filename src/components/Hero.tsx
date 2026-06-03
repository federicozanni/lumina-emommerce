import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

export const Hero: React.FC = () => {
  const featuredProduct = products[0];

  return (
    <section className="hero" style={{
      backgroundImage: `url(${featuredProduct.image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div className="hero__overlay"></div>
      <div className="hero__container">
        <div className="hero__content">
          <span className="hero__badge">Nueva Colección 2024</span>
          <h1 className="hero__title">
            Descubre la <span className="hero__highlight">Elegancia</span>
            <br />
            Minimalista
          </h1>
          <p className="hero__description">
            Curated products for the modern lifestyle. Quality meets design in every piece.
          </p>
          <div className="hero__actions">
            <Link to="/products" className="hero__btn primary">
              Ver Colección
            </Link>
            <Link to="/about" className="hero__btn secondary">
              Conocer Más
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
