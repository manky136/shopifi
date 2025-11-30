import React from 'react';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

export default function Header() {
  const { totalItems, totalPrice } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="container header-inner">
        <h1 className="logo" onClick={() => (window.location.search = '')}>
          🛍️ ShopEasy
        </h1>
        <nav className="nav">
          <a href="?" className="nav-link">Home</a>
          <a href="?page=cart" className="nav-link cart-link">
            🛒 Cart
            {totalItems > 0 && <span className="badge">{totalItems}</span>}
          </a>
          <div className="nav-divider"></div>
          <div className="user-section">
            <span className="user-icon">👤</span>
            <span className="user-email">{user?.email}</span>
            <button onClick={logout} className="logout-btn">Logout</button>
          </div>
        </nav>
      </div>
    </header>
  );
}