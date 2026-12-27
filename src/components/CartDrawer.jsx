import { money } from '../money.js';

export default function CartDrawer({ open, items, total, onClose, onChangeQuantity, onCheckout }) {
  return (
    <>
      <div className={`overlay${open ? ' show' : ''}`} onClick={onClose} />
      <aside className={`drawer${open ? ' open' : ''}`}>
        <button className="close" onClick={onClose}>×</button>
        <p className="eyebrow">ВАШ ЗАКАЗ</p>
        <h2>Корзина</h2>
        <div>
          {items.length ? (
            items.map(({ product, quantity }) => (
              <div className="cart-line" key={product.id}>
                <img src={product.img} alt={product.name} />
                <div>
                  <h4>{product.name}</h4>
                  <small>{money(product.price)}</small>
                  <div className="qty">
                    <button onClick={() => onChangeQuantity(product.id, -1)}>−</button>
                    <b>{quantity}</b>
                    <button onClick={() => onChangeQuantity(product.id, 1)}>+</button>
                  </div>
                </div>
                <span className="line-price">{money(product.price * quantity)}</span>
              </div>
            ))
          ) : (
            <p className="empty">Корзина пока пуста.</p>
          )}
        </div>
        <div className="total-row">
          <b>Итого</b>
          <strong>{money(total)}</strong>
        </div>
        <button className="green-btn wide" onClick={onCheckout}>Оформить заказ</button>
      </aside>
    </>
  );
}
