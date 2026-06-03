import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const Menu: React.FC = () => {
  const { itemCount } = useCart();

  return (
    <div className="menu-overlay" onClick={() => document.body.classList.remove('menu-open')}>
      <div className="menu" onClick={(e) => e.stopPropagation()}>
        <div className="menu__header">
          <button
            className="menu__close"
            onClick={() => document.body.classList.remove('menu-open')}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <svg
              width="24"
              height="24"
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
          <Link to="/" className="menu__logo">
            <span className="menu__logo-text">LUMINA</span>
          </Link>
        </div>
        <nav className="menu__nav">
          <Link to="/" className="menu__link">
            Inicio
          </Link>
          <Link to="/products" className="menu__link">
            Productos
          </Link>
          <Link to="/about" className="menu__link">
            Nosotros
          </Link>
        </nav>
        <div className="menu__actions">
          <button
            className="menu__cart"
            onClick={() => document.body.classList.remove('menu-open')}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {itemCount > 0 && (
              <span className="menu__cart-badge">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
