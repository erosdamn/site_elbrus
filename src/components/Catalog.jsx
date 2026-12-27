import { products, sections } from '../data/menu.js';
import FoodCard from './FoodCard.jsx';

export default function Catalog({ onAdd, onOpen }) {
  return (
    <div>
      {sections.map(({ id, title }) => {
        const items = products.filter((p) => p.category === id);

        return (
          <section className="section" id={id} key={id}>
            <h2>{title}</h2>
            <div className="cards">
              {items.length ? (
                items.map((product) => (
                  <FoodCard key={product.id} product={product} onAdd={onAdd} onOpen={onOpen} />
                ))
              ) : (
                <p className="empty">В этом разделе пока нет блюд.</p>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
