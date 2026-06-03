import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === Number(id));
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <section className="product-detail">
        <div className="product-detail__container">
          <Link to="/products" className="product-detail__back">
            ← Volver a Productos
          </Link>
          <div className="product-detail__error">
            Producto no encontrado
          </div>
        </div>
      </section>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <section className="product-detail">
      <div className="product-detail__container">
        <Link to="/products" className="product-detail__back">
          ← Volver a Productos
        </Link>
        <div className="product-detail__content">
          <div className="product-detail__image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-detail__info">
            <span className="product-detail__category">{product.category}</span>
            <h1 className="product-detail__title">{product.name}</h1>
            <p className="product-detail__price">${product.price.toFixed(2)}</p>
            <p className="product-detail__description">
              {product.description}
            </p>
            <div className="product-detail__actions">
              <div className="product-detail__quantity">
                <button
                  className="product-detail__qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '1.5rem'
                  }}
                >
                  -
                </button>
                <span className="product-detail__qty">{quantity}</span>
                <button
                  className="product-detail__qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '1.5rem'
                  }}
                >
                  +
                </button>
              </div>
              <button
                className="product-detail__add-btn"
                onClick={handleAddToCart}
                style={{
                  background: 'var(--color-primary)',
                  color: 'var(--color-white)',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1rem 2rem',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: '600'
                }}
              >
                Agregar al Carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
