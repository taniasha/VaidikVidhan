// CartSidebar.jsx
import React, { useContext } from 'react';
import { CartContext } from './CartContext';
import { toast } from 'react-toastify';

const CartSidebar = () => {
  const { cartItems, removeFromCart, closeCart, isCartOpen, setCartItems } = useContext(CartContext);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = async () => {
    const userId = localStorage.getItem("userId");

    if (!userId || cartItems.length === 0) {
      toast.error("No user or empty cart!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/place-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          user_id: userId,
          items: cartItems.map(item => ({
            product_id: item.id,
            quantity: item.quantity
          }))
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to place order");
      }

      console.log("✅ Order placed:", data);
      toast.success("Order placed successfully!");
      setCartItems([]);

      await fetch(`http://localhost:5000/api/cart/clear?userId=${userId}`, {
        method: "DELETE"
      });

    } catch (err) {
      console.error("❌ Failed to place order:", err);
      toast.error("Error placing order");
    }
  };

  return (
    <div
      className='cart-sidebar'
      style={{
        position: 'fixed',
        right: isCartOpen ? 0 : '-350px',
        top: 0,
        width: '350px',
        height: '100%',
        backgroundColor: '#fff',
        color: 'black',
        boxShadow: '-2px 0 10px rgba(0,0,0,0.3)',
        transition: 'right 0.3s ease',
        zIndex: 1000,
        padding: '20px',
        overflowY: 'auto',
      }}
    >
      <h4 style={{textAlign:'center'}}>My Cart</h4>
      <hr />
      {cartItems.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div
            key={item.id}
            style={{ marginBottom: '15px', display: 'flex', gap: '10px', alignItems: 'center' }}
          >
            <img
              src={item.image_url}
              alt={item.name}
              style={{
                width: '60px',
                height: '60px',
                objectFit: 'cover',
                borderRadius: '8px',
              }}
            />
            <div>
              <strong>{item.name}</strong>
              <p>
                ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
              </p>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: 'brown',
                  color: 'white',
                  border: 'none',
                  padding: '4px 8px',
                  borderRadius: '5px',
                }}
              >
                - Remove
              </button>
            </div>
          </div>
        ))
      )}
      <hr />
      <p>
        <strong>Total: ₹{total}</strong>
      </p>
      <button
        onClick={closeCart}
        style={{
          width: '100%',
          background: 'linear-gradient(45deg, #ff6b35,rgb(153, 67, 13), #ff6b35)',
        }}
        className='btn'
      >
        Close
      </button>
      <button
        onClick={handlePlaceOrder}
        style={{
          width: '100%',
          marginTop: '1rem',
          background: 'linear-gradient(45deg, #ff6b35,rgb(153, 67, 13), #ff6b35)',
        }}
        className='btn'
      >
        Place Order
      </button>
    </div>
  );
};

export default CartSidebar;
