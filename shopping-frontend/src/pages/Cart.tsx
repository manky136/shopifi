import React from 'react';
import { useCart } from '../hooks/useCart';
import { formatCurrency } from '../utils/formatCurrency';

export default function Cart() {
  const { items, totalPrice, removeFromCart, clearCart, updateQuantity } = useCart();

  return (
    <section>
      <div className="section-header">
        <h2>🛒 Your Cart</h2>
        <p>{items.length === 0 ? 'Your cart is empty' : `${items.length} item${items.length > 1 ? 's' : ''} in your cart`}</p>
      </div>
      {items.length === 0 ? (
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Start adding some amazing products to your cart!</p>
          <a href="?">🛍️ Go Shopping</a>
        </div>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((it) => (
              <li key={it.id} className="cart-item">
                <img src={it.image ?? 'https://via.placeholder.com/80'} alt={it.title} />
                <div>
                  <strong>{it.title}</strong>
                  <div className="cart-controls">
                    <button onClick={() => updateQuantity(it.id, Math.max(1, it.quantity - 1))}>-</button>
                    <span>{it.quantity}</span>
                    <button onClick={() => updateQuantity(it.id, it.quantity + 1)}>+</button>
                    <button onClick={() => removeFromCart(it.id)} className="danger">Remove</button>
                  </div>
                </div>
                <div className="cart-price">{formatCurrency(it.price * it.quantity)}</div>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <strong>Total: {formatCurrency(totalPrice)}</strong>
            <div>
              <button onClick={() => alert('Checkout demo')}>Checkout</button>
              <button onClick={clearCart} className="muted">Clear</button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}