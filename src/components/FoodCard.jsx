import { money } from '../money.js';

export default function FoodCard({ product, onAdd, onOpen }) {
  return (
    <article className="food-card">
      <img src={product.img} alt={product.name} onClick={() => onOpen(product)} />
      <div className="food-info">
        <div className="food-top">
          <h3>{product.name}</h3>
          <small>Вес: {product.weight}</small>
        </div>
        <p className="food-desc">{product.desc}</p>
        <div className="food-bottom">
          <span className="price">{money(product.price)}</span>
          <button className="green-btn" onClick={() => onAdd(product.id)}>В корзину +</button>
        </div>
      </div>
    </article>
  );
}
