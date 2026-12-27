import { money } from '../money.js';

export default function ProductModal({ product, onClose, onAdd }) {
  if (!product) return null;

  return (
    <div className="modal-wrap show" id="productModal">
      <div className="modal">
        <button className="close" onClick={onClose}>×</button>
        <img src={product.img} alt={product.name} />
        <div>
          <p className="eyebrow">БЛЮДО ИЗ МЕНЮ</p>
          <h2>{product.name}</h2>
          <p>{product.desc}</p>
          <p className="weight">Вес: {product.weight}</p>
          <div className="modal-bottom">
            <strong>{money(product.price)}</strong>
            <button className="green-btn" onClick={() => onAdd(product.id)}>В корзину +</button>
          </div>
        </div>
      </div>
    </div>
  );
}
