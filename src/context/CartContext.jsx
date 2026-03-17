import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [itemsById, setItemsById] = useState({});

  const addItem = useCallback((product) => {
    setItemsById((prev) => {
      const existing = prev[product.id];

      if (existing) {
        return {
          ...prev,
          [product.id]: {
            ...existing,
            quantity: existing.quantity + 1
          }
        };
      }

      return {
        ...prev,
        [product.id]: {
          ...product,
          quantity: 1
        }
      };
    });
  }, []);

  const increaseQty = useCallback((id) => {
    setItemsById((prev) => {
      const item = prev[id];

      if (!item) {
        return prev;
      }

      return {
        ...prev,
        [id]: {
          ...item,
          quantity: item.quantity + 1
        }
      };
    });
  }, []);

  const decreaseQty = useCallback((id) => {
    setItemsById((prev) => {
      const item = prev[id];

      if (!item) {
        return prev;
      }

      if (item.quantity <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }

      return {
        ...prev,
        [id]: {
          ...item,
          quantity: item.quantity - 1
        }
      };
    });
  }, []);

  const removeItem = useCallback((id) => {
    setItemsById((prev) => {
      if (!prev[id]) {
        return prev;
      }

      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setItemsById({});
  }, []);

  const cartItems = useMemo(() => Object.values(itemsById), [itemsById]);

  const totalItems = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems]
  );

  const totalAmount = useMemo(
    () =>
      cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      ),
    [cartItems]
  );

  const value = useMemo(
    () => ({
      addItem,
      increaseQty,
      decreaseQty,
      removeItem,
      clearCart,
      cartItems,
      totalItems,
      totalAmount
    }),
    [
      addItem,
      increaseQty,
      decreaseQty,
      removeItem,
      clearCart,
      cartItems,
      totalItems,
      totalAmount
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }

  return context;
}
