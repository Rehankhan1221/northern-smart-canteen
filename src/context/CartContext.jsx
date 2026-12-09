import { createContext, useContext, useEffect, useState } from "react";

import api from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cartError, setCartError] = useState("");

  // Convert backend cart into frontend format
  const formatCartItems = (cart) => {
    if (!cart || !Array.isArray(cart.items)) {
      return [];
    }

    return cart.items
      .filter((item) => item.product)
      .map((item) => ({
        id: item.product._id,
        name: item.product.name,
        category: item.product.category,
        price: item.product.price,
        image: item.product.image,
        available: item.product.status === "available",
        quantity: item.quantity,
      }));
  };

  // Update frontend cart from backend response
  const syncCart = (cart) => {
    setCartItems(formatCartItems(cart));
  };

  // 1. GET STUDENT CART
  const fetchCart = async () => {
    if (!localStorage.getItem("studentToken")) {
      setCartItems([]);
      return;
    }

    try {
      setLoading(true);
      setCartError("");

      const response = await api.get("/cart");

      syncCart(response.data.cart);
    } catch (error) {
      console.error("Fetch cart error:", error);

      setCartError(
        error.response?.data?.message || "Unable to load your cart.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch cart after authentication
  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      setCartItems([]);
      setCartError("");
    }
  }, [isAuthenticated]);

  // 2. ADD PRODUCT TO CART
  const addToCart = async (product) => {
    try {
      setCartError("");

      const response = await api.post("/cart/add", {
        productId: product.id,
        quantity: 1,
      });

      syncCart(response.data.cart);
    } catch (error) {
      console.error("Add to cart error:", error);

      setCartError(
        error.response?.data?.message || "Unable to add product to cart.",
      );
    }
  };

  // 3. REMOVE PRODUCT FROM CART
  const removeFromCart = async (id) => {
    try {
      setCartError("");

      const response = await api.delete(`/cart/remove/${id}`);

      syncCart(response.data.cart);
    } catch (error) {
      console.error("Remove from cart error:", error);

      setCartError(
        error.response?.data?.message || "Unable to remove product.",
      );
    }
  };

  // 4. UPDATE PRODUCT QUANTITY
  const updateQuantity = async (id, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      setCartError("");

      const response = await api.patch("/cart/update", {
        productId: id,
        quantity: newQuantity,
      });

      syncCart(response.data.cart);
    } catch (error) {
      console.error("Update quantity error:", error);

      setCartError(
        error.response?.data?.message || "Unable to update quantity.",
      );
    }
  };

  // 5. CLEAR COMPLETE CART
  const clearCart = async () => {
    try {
      setCartError("");

      const response = await api.delete("/cart/clear");

      syncCart(response.data.cart);
    } catch (error) {
      console.error("Clear cart error:", error);

      setCartError(error.response?.data?.message || "Unable to clear cart.");
    }
  };

  // Total items count
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  // Total bill
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        loading,
        cartError,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
