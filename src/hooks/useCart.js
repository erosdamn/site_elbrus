import { useEffect, useState } from 'react';
import { products } from '../data/menu.js';

const STORAGE_KEY = 'elbrusCart'; // тот же ключ, что и в старой версии

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export function useCart() {
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // хранилище недоступно — корзина живёт только до перезагрузки
    }
  }, [cart]);

  const changeQuantity = (id, amount) => {
    setCart((current) => {
      const next = { ...current, [id]: (current[id] || 0) + amount };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  };

  const items = Object.entries(cart)
    .map(([id, quantity]) => ({
      product: products.find((p) => p.id === Number(id)),
      quantity,
    }))
    .filter((item) => item.product);

  return {
    items,
    count: items.reduce((sum, i) => sum + i.quantity, 0),
    total: items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    changeQuantity,
    clear: () => setCart({}),
  };
}
