import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import AboutUs from './AboutUs.jsx';

export default function App() {
  const [page, setPage] = useState('home');
  const itemCount = useSelector(state => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));

  const navigate = destination => {
    setPage(destination);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="site">
      <nav className="navbar" aria-label="Navegación principal">
        <button className="brand" type="button" onClick={() => navigate('home')} aria-label="Paradise Nursery - Inicio">
          <span className="brand-mark">✿</span>
          <span>Paradise <strong>Nursery</strong></span>
        </button>
        <div className="nav-links">
          <button className={page === 'home' ? 'nav-active' : ''} type="button" onClick={() => navigate('home')}>Inicio</button>
          <button className={page === 'products' ? 'nav-active' : ''} type="button" onClick={() => navigate('products')}>Plantas</button>
          <button className={page === 'about' ? 'nav-active' : ''} type="button" onClick={() => navigate('about')}>Nosotros</button>
          <button className={page === 'cart' ? 'nav-active cart-link' : 'cart-link'} type="button" onClick={() => navigate('cart')} aria-label={`Carrito: ${itemCount} artículos`}>
            <span aria-hidden="true">🛒</span> Carrito <span className="cart-count">{itemCount}</span>
          </button>
        </div>
      </nav>

      {page === 'home' && (
        <main className="hero">
          <div className="hero-overlay">
            <div className="hero-content">
              <p className="hero-eyebrow">Bienvenido a Paradise Nursery</p>
              <h1>La naturaleza empieza en casa.</h1>
              <p>Plantas especiales para espacios únicos. Descubre nuestra colección y encuentra tu próxima compañera verde.</p>
              <button className="button hero-button" type="button" onClick={() => navigate('products')}>Comenzar <span aria-hidden="true">→</span></button>
            </div>
          </div>
        </main>
      )}
      {page === 'products' && <ProductList />}
      {page === 'about' && <AboutUs />}
      {page === 'cart' && <CartItem onContinueShopping={() => navigate('products')} />}
      <footer className="footer"><span>✿ Paradise Nursery</span><span>Un hogar más verde, una planta a la vez.</span></footer>
    </div>
  );
}
