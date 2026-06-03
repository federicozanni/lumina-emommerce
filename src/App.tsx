import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Menu } from './components/Menu';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { About } from './pages/About';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './components/Cart';
import { Checkout } from './pages/Checkout';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app">
          <Header onMenuClick={() => document.body.classList.add('menu-open')} />
          <Menu />
          <main className="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Products />
    </>
  );
}

export default App;
