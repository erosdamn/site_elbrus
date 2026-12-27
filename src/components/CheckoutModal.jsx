import { money } from '../money.js';

export default function CheckoutModal({ open, total, onClose, onSubmit }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get('name');
    event.currentTarget.reset();
    onSubmit(name);
  };

  // Окно всегда в разметке, чтобы введённые данные не терялись при закрытии
  return (
    <div className={`modal-wrap${open ? ' show' : ''}`}>
      <form className="checkout modal" onSubmit={handleSubmit}>
        <button type="button" className="close" onClick={onClose}>×</button>
        <p className="eyebrow">ПОСЛЕДНИЙ ШАГ</p>
        <h2>Оформление заказа</h2>
        <label>Ваше имя
          <input required name="name" placeholder="Как к вам обращаться" />
        </label>
        <label>Телефон
          <input required name="phone" placeholder="+7 (___) ___-__-__" />
        </label>
        <label>Адрес доставки
          <input required name="address" placeholder="Улица, дом, квартира" />
        </label>
        <label>Комментарий
          <textarea name="comment" placeholder="Подъезд, этаж или пожелания" />
        </label>
        <div className="total-row">
          <b>К оплате</b>
          <strong>{money(total)}</strong>
        </div>
        <button className="green-btn wide" type="submit">Подтвердить заказ</button>
        <p className="hint">Демонстрационный режим: заказ не отправляется в ресторан.</p>
      </form>
    </div>
  );
}
