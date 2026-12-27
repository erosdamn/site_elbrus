import Logo from './Logo.jsx';

export default function Header({ count, onOpenCart }) {
  return (
    <header className="topbar">
      <Logo />
      <label className="address">
        ⌖ <input placeholder="Введите адрес доставки" />
      </label>
      <a className="phone" href="tel:+79999999999">
        ◉ <span>Контакты:<br /><b>+7 (999) 999-99-99</b></span>
      </a>
      <button className="cart-head" onClick={onOpenCart}>
        Корзина <b>{count}</b>
      </button>
    </header>
  );
}
