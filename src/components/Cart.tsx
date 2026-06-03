import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <section className="cart">
        <div className="cart__container">
          <div className="cart__empty">
            <svg
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <h2 className="cart__empty-title">Tu carrito está vacío</h2>
            <p className="cart__empty-description">
              Descubre nuestra colección y agrega tus productos favoritos
            </p>
            <Link to="/products" className="cart__empty-link">
              Ver Productos
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="cart">
      <div className="cart__container">
        <div className="cart__header">
          <h2 className="cart__title">Tu Carrito ({items.length})</h2>
        </div>
        <div className="cart__items">
          {items.map(item => (
            <div key={item.id} className="cart__item">
              <div className="cart__item-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="cart__item-details">
                <h3 className="cart__item-title">{item.name}</h3>
                <p className="cart__item-price">${item.price.toFixed(2)}</p>
              </div>
              <div className="cart__item-actions">
                <button
                  className="cart__item-quantity-btn"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '1.25rem'
                  }}
                >
                  -
                </button>
                <span className="cart__item-quantity">{item.quantity}</span>
                <button
                  className="cart__item-quantity-btn"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '1.25rem'
                  }}
                >
                  +
                </button>
                <button
                  className="cart__item-remove-btn"
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--color-danger)'
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="cart__footer">
          <div className="cart__total">
            <span className="cart__total-label">Total</span>
            <span className="cart__total-value">${total.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="cart__checkout-btn">
            Proceder al Checkout
          </Link>
        </div>
      </div>
    </section>
  );
};
