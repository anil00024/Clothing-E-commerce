import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, placeOrder } from "../api";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState("");

  useEffect(() => {
    async function fetchCart() {
      const data = await getCart();
      setCartItems(data.items || []);
    }
    fetchCart();
  }, []);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.productId.price * item.quantity,
    0
  );

  const handleOrder = async () => {
    if (!address) return alert("Please enter delivery address");

    const res = await placeOrder({ address });
    if (res.success) {
      alert("Order placed successfully!");
      navigate(`/order/${res.order._id}`);
    } else {
      alert("Failed to place order");
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <div className="checkout-box">
        
        <div className="order-section">
          <h3>Order Summary</h3>
          {cartItems.map((item) => (
            <div key={item._id} className="checkout-item">
              <p>{item.productId.name} (x{item.quantity})</p>
              <p>₹{item.productId.price * item.quantity}</p>
            </div>
          ))}
          <h3>Total: ₹{totalPrice}</h3>
        </div>

        <div className="address-section">
          <h3>Delivery Address</h3>
          <textarea
            rows="4"
            placeholder="Enter your full delivery address..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <button className="place-order-btn" onClick={handleOrder}>
            Place Order
          </button>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
