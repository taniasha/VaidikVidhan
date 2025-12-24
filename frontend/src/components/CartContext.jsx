import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const userId = localStorage.getItem("userId"); // ✅ Declare only once

  // ✅ STEP 1: Load cart from backend on page refresh
  useEffect(() => {
  const userId = localStorage.getItem("userId");
  if (!userId) return;

  fetch(`http://localhost:5000/api/cart?userId=${userId}`)
    .then((res) => res.json())
    .then((data) => {
      if (Array.isArray(data)) {
        setCartItems(data);
      } else {
        console.error("Cart data is not an array:", data);
        setCartItems([]); // fallback to empty array
      }
    })
    .catch((err) => {
      console.error("Failed to load cart:", err);
      setCartItems([]); // fallback to empty array
    });
}, []);


  // ✅ STEP 2: Add to cart and sync with backend
  const addToCart = (product) => {
    const existing = cartItems.find(item => item.id === product.id);

    if (existing) {
      // Update quantity in backend
      fetch("http://localhost:5000/api/cart/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          productId: product.id,
          quantity: existing.quantity + 1,
        }),
      });
    } else {
      // Insert new item
      fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          productId: product.id,
          quantity: 1,
        }),
      });
    }

    // ✅ Update local state immediately
    setCartItems((prev) => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  
  //RemoveFromCart
 const removeFromCart = (productId) => {
  const existing = cartItems.find((item) => item.id === productId);
  if (!existing) return;

  const updatedQuantity = existing.quantity - 1;

  if (updatedQuantity > 0) {
    // 🔁 Update quantity in backend
    fetch("http://localhost:5000/api/cart/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        productId,
        quantity: updatedQuantity,
      }),
    });
  } else {
    // ❌ Delete item from backend
    fetch("http://localhost:5000/api/cart/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        productId,
      }),
    });
  }

  // 🧠 Update local state immediately
  setCartItems((prevItems) =>
    prevItems
      .map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};


  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        setCartItems,
        removeFromCart,
        isCartOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
