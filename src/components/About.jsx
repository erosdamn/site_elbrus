const features = [
  ['✦', 'Свежайшие продукты'],
  ['↗', 'Быстрая доставка'],
  ['♨', 'Лучшие повара'],
  ['♥', 'Вкусная еда'],
];

export default function About() {
  return (
    <section className="about">
      <div>
        <p className="eyebrow">О НАС</p>
        <h2>Наше кафе</h2>
        <p>Мы готовим с душой и выбираем свежие продукты. В меню — любимые блюда, щедрые порции и вкус, к которому хочется возвращаться.</p>
        <a className="outline-btn" href="#delivery">Условия доставки</a>
      </div>
      <div className="features">
        {features.map(([icon, text]) => (
          <div key={text}>{icon}<b>{text}</b></div>
        ))}
      </div>
    </section>
  );
}
