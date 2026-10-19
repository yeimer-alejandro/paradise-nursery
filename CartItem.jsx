import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice.jsx';

export default function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const money = amount => `$${amount.toFixed(2)}`;

  const decrease = item => {
    if (item.quantity <= 1) {
      dispatch(removeItem(item.id));
    } else {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }
  };

  return (
    <main className="content cart-page">
      <header className="section-heading">
        <p className="eyebrow">Tu selección</p>
        <h1>Carrito de compras</h1>
        <p>Revisa tus plantas favoritas antes de continuar.</p>
      </header>
      <div className="cart-layout">
        <section className="cart-list" aria-label="Productos del carrito">
          {items.length === 0 ? (
            <div className="empty-cart">
              <span className="empty-icon">🪴</span>
              <h2>Tu carrito está vacío</h2>
              <p>Descubre nuestras plantas y agrega tus favoritas.</p>
              <button className="button" type="button" onClick={onContinueShopping}>Explorar plantas</button>
            </div>
          ) : items.map(item => (
            <article className="cart-product" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-product-info">
                <span className="product-category">{item.category}</span>
                <h2>{item.name}</h2>
                <p>Precio unitario: {money(item.price)}</p>
                <div className="quantity-control" aria-label={`Cantidad de ${item.name}`}>
                  <button type="button" aria-label={`Disminuir ${item.name}`} onClick={() => decrease(item)}>−</button>
                  <output aria-live="polite">{item.quantity}</output>
                  <button type="button" aria-label={`Aumentar ${item.name}`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
                </div>
              </div>
              <div className="cart-product-actions">
                <strong>{money(item.price * item.quantity)}</strong>
                <button type="button" className="text-button danger" onClick={() => dispatch(removeItem(item.id))}>Eliminar</button>
              </div>
            </article>
          ))}
        </section>
        <aside className="order-summary">
          <h2>Resumen del pedido</h2>
          <div className="summary-line"><span>Artículos</span><strong>{totalQuantity}</strong></div>
          <div className="summary-line"><span>Subtotal</span><strong>{money(totalCost)}</strong></div>
          <div className="summary-total"><span>Total</span><strong>{money(totalCost)}</strong></div>
          <button type="button" className="button checkout-button" onClick={() => window.alert('Próximamente: estamos preparando el proceso de pago.')} disabled={items.length === 0}>Próximamente</button>
          <button type="button" className="text-button continue-shopping" onClick={onContinueShopping}>← Continuar comprando</button>
        </aside>
      </div>
    </main>
  );
}
