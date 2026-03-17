import { formatCurrency } from "../utils/currency";

export default function CartPanel({
  isOpen,
  onOpen,
  onClose,
  items,
  totalItems,
  totalAmount,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
  onCheckout,
  checkoutEnabled
}) {
  return (
    <>
      <button type="button" className="floating-cart" onClick={onOpen}>
        <span>Carrito</span>
        <strong>{totalItems}</strong>
      </button>

      <aside className={`cart-panel ${isOpen ? "is-open" : ""}`}>
        <div className="cart-header">
          <h3>Tu carrito</h3>
          <button type="button" onClick={onClose} className="plain-btn">
            Cerrar
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <p className="feedback-message">Aun no agregaste productos.</p>
          ) : (
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
                  <div>
                    <h4>{item.name}</h4>
                    <p>{formatCurrency(item.price)}</p>
                    <div className="qty-controls">
                      <button type="button" onClick={() => onDecrease(item.id)}>
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => onIncrease(item.id)}>
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => onRemove(item.id)}
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="cart-footer">
          <p>
            Total: <strong>{formatCurrency(totalAmount)}</strong>
          </p>
          <button
            type="button"
            className="checkout-btn"
            onClick={onCheckout}
            disabled={!checkoutEnabled}
          >
            Finalizar compra por WhatsApp
          </button>
          <button
            type="button"
            className="plain-btn"
            onClick={onClear}
            disabled={items.length === 0}
          >
            Vaciar carrito
          </button>
          {!checkoutEnabled ? (
            <p className="warning-text">
              Para finalizar, agrega productos y configura el numero de
              WhatsApp.
            </p>
          ) : null}
        </div>
      </aside>

      {isOpen ? <button type="button" className="overlay" onClick={onClose} /> : null}
    </>
  );
}
