import { useMemo, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductsSection from "./components/ProductsSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import CartPanel from "./components/CartPanel";
import { useProducts } from "./hooks/useProducts";
import { useCart } from "./context/CartContext";
import {
  buildCheckoutMessage,
  createWhatsAppCheckoutLink
} from "./utils/whatsapp";

export default function App() {
  const { products, isLoading, error } = useProducts();
  const {
    cartItems,
    totalItems,
    totalAmount,
    addItem,
    increaseQty,
    decreaseQty,
    removeItem,
    clearCart
  } = useCart();

  const [isCartOpen, setIsCartOpen] = useState(false);

  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "";

  const checkoutUrl = useMemo(() => {
    if (!whatsappNumber || cartItems.length === 0) {
      return "";
    }

    const message = buildCheckoutMessage(cartItems, totalAmount);
    return createWhatsAppCheckoutLink(whatsappNumber, message);
  }, [whatsappNumber, cartItems, totalAmount]);

  const handleCheckout = () => {
    if (!checkoutUrl) {
      return;
    }

    window.open(checkoutUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="app-shell">
      <Header totalItems={totalItems} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Hero />
        <ProductsSection
          products={products}
          isLoading={isLoading}
          error={error}
          onAddToCart={addItem}
        />
        <AboutSection />
        <ContactSection whatsappNumber={whatsappNumber} />
      </main>

      <CartPanel
        isOpen={isCartOpen}
        onOpen={() => setIsCartOpen(true)}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        totalItems={totalItems}
        totalAmount={totalAmount}
        onIncrease={increaseQty}
        onDecrease={decreaseQty}
        onRemove={removeItem}
        onClear={clearCart}
        onCheckout={handleCheckout}
        checkoutEnabled={Boolean(checkoutUrl)}
      />
    </div>
  );
}
