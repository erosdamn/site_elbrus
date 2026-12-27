export default function Contacts({ onOrder }) {
  return (
    <section className="contacts" id="delivery">
      <div className="contact-card">
        <p className="eyebrow">МЫ РЯДОМ</p>
        <h2>Контакты и доставка</h2>
        <p>⌖ Москва, улица Корабельщиков, дом 69</p>
        <p>✉ elbrus@bootcamp.com</p>
        <p>☎ +7 (999) 999-99-99</p>
        <hr />
        <h3>Условия доставки</h3>
        <p>Доставка по городу. Время приготовления и доставки зависит от загруженности кухни. Стоимость и детали заказа уточняются при подтверждении.</p>
        <button className="green-btn" onClick={onOrder}>Перейти к заказу</button>
      </div>
    </section>
  );
}
