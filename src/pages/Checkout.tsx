import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const Checkout: React.FC = () => {
  const { items, total, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    card: '',
    expiry: '',
    cvv: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('¡Gracias por tu compra!');
    clearCart();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="checkout">
      <div className="checkout__container">
        <Link to="/cart" className="checkout__back">
          ← Volver al Carrito
        </Link>
        <div className="checkout__content">
          <div className="checkout__summary">
            <h3 className="checkout__summary-title">Resumen de Compra</h3>
            <div className="checkout__summary-items">
              {items.map(item => (
                <div key={item.id} className="checkout__summary-item">
                  <img src={item.image} alt={item.name} />
                  <div className="checkout__summary-details">
                    <p>{item.name}</p>
                    <p>${item.price.toFixed(2)} x {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="checkout__summary-total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <form className="checkout__form" onSubmit={handleSubmit}>
            <div className="checkout__form-group">
              <label htmlFor="name">Nombre Completo</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div className="checkout__form-group">
              <label htmlFor="email">Correo Electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div className="checkout__form-group">
              <label htmlFor="address">Dirección</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div className="checkout__form-group">
              <label htmlFor="city">Ciudad</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div className="checkout__form-group">
              <label htmlFor="zip">Código Postal</label>
              <input
                type="text"
                id="zip"
                name="zip"
                value={formData.zip}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div className="checkout__form-group">
              <label htmlFor="card">Número de Tarjeta</label>
              <input
                type="text"
                id="card"
                name="card"
                value={formData.card}
                onChange={handleChange}
                required
                placeholder="0000 0000 0000 0000"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div className="checkout__form-group">
              <label htmlFor="expiry">Fecha de Expiración</label>
              <input
                type="text"
                id="expiry"
                name="expiry"
                value={formData.expiry}
                onChange={handleChange}
                required
                placeholder="MM/AA"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div className="checkout__form-group">
              <label htmlFor="cvv">CVV</label>
              <input
                type="text"
                id="cvv"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                required
                placeholder="123"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  fontSize: '1rem'
                }}
              />
            </div>
            <button
              type="submit"
              className="checkout__submit"
              style={{
                background: 'var(--color-primary)',
                color: 'var(--color-white)',
                border: 'none',
                borderRadius: 'var(--radius-lg)',
                padding: '1rem 2rem',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '600',
                width: '100%'
              }}
            >
              Completar Compra
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
