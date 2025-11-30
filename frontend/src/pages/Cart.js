import React, { useEffect, useState } from "react";
import { getCart, removeFromCart, placeOrder } from "../api";

const Cart = () => {
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    const res = await getCart();
    setCart(res.items || []);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleRemove = async (id) => {
    await removeFromCart(id);
    loadCart();
  };

  const handleCheckout = async () => {
    const res = await placeOrder();
    alert("Order placed successfully!");
    setCart([]);
  };

  if (!cart.length) return <h3 style={{ padding: "20px" }}>Your cart is empty!</h3>;

  return (
    <div className="page">
      <h2>Your Cart</h2>
      {cart.map((item) => (
        <div className="cart-item" key={item._id}>
          <img src={item.image} alt={item.name} width="80" />
          <div>
            <p><b>{item.name}</b></p>
            <p>₹ {item.price}</p>
          </div>
          <button onClick={() => handleRemove(item._id)}>Remove</button>
        </div>
      ))}
      <button className="checkout-btn" onClick={handleCheckout}>
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;
