import { useState } from 'react';
import Header from './components/Header.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import CategoryStrip from './components/CategoryStrip.jsx';
import Catalog from './components/Catalog.jsx';
import About from './components/About.jsx';
import Contacts from './components/Contacts.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import ProductModal from './components/ProductModal.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import Toast from './components/Toast.jsx';
import { useCart } from './hooks/useCart.js';
import { useToast } from './hooks/useToast.js';

export default function App() {
  const cart = useCart();
  const [toast, showMessage] = useToast();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);

  const openCart = () => setCartOpen(true);

  const addToCart = (id) => {
    cart.changeQuantity(id, 1);
    showMessage('Добавлено в корзину');
  };

  const startCheckout = () => {
    if (cart.items.length === 0) {
      showMessage('Сначала добавьте блюда в корзину');
      return;
    }
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  // Демонстрационное оформление заказа
  const submitOrder = (customerName) => {
    setCheckoutOpen(false);
    cart.clear();
    showMessage(`Спасибо, ${customerName}! Заказ оформлен в демо-режиме.`);
  };

  return (
    <>
      <Header count={cart.count} onOpenCart={openCart} />
      <Nav />

      <main id="home">
        <Hero />
        <CategoryStrip />
        <Catalog onAdd={addToCart} onOpen={setActiveProduct} />
        <About />
        <Contacts onOrder={openCart} />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cart.items}
        total={cart.total}
        onClose={() => setCartOpen(false)}
        onChangeQuantity={cart.changeQuantity}
        onCheckout={startCheckout}
      />
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAdd={(id) => {
          addToCart(id);
          setActiveProduct(null);
        }}
      />
      <CheckoutModal
        open={checkoutOpen}
        total={cart.total}
        onClose={() => setCheckoutOpen(false)}
        onSubmit={submitOrder}
      />
      <Toast {...toast} />
    </>
  );
}
