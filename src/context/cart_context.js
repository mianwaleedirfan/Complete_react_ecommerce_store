import { createContext, useContext, useReducer, useEffect } from "react";
import reducer from "../reducer/cartReducer";

const CartContext = createContext();

// Helper to safely parse localStorage
const getLocalCartData = () => {
  const localCartData = localStorage.getItem("thapaCart");
  try {
    const parsedData = JSON.parse(localCartData);
    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    return [];
  }
};

// Initial cart state
const initialState = {
  cart: getLocalCartData(),
  total_item: 0,
  total_price: 0,
  shipping_fee: 50000,
};

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Add item to cart
  const addToCart = (id, color, amount, product) => {
    dispatch({ type: "ADD_TO_CART", payload: { id, color, amount, product } });
  };

  // Decrement item amount
  const setDecrease = (id) => {
    dispatch({ type: "SET_DECREMENT", payload: id });
  };

  // Increment item amount
  const setIncrease = (id) => {
    dispatch({ type: "SET_INCREMENT", payload: id });
  };

  // Remove item
  const removeItem = (id) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };

  // Clear entire cart
  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  // Update totals and save cart to localStorage
  useEffect(() => {
    dispatch({ type: "CART_ITEM_PRICE_TOTAL" });
    localStorage.setItem("thapaCart", JSON.stringify(state.cart));
  }, [state.cart]);

  return (
    <CartContext.Provider
      value={{
        ...state,
        addToCart,
        removeItem,
        clearCart,
        setDecrease,
        setIncrease,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Hook for using the context
const useCartContext = () => {
  return useContext(CartContext);
};

export { CartProvider, useCartContext };
