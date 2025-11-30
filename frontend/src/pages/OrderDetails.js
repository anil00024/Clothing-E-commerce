import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrderDetails } from "../api";

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await getOrderDetails(id);
        setOrder(data);
      } catch (error) {
        console.error("Error loading order details:", error);
      }
    };
    fetchOrder();
  }, [id]);

  if (!order) return <p style={{ padding: "20px" }}>Loading order...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Order ID: {order._id}</h2>
      <p><b>Total Price:</b> {order.totalPrice}₹</p>
      <p><b>Date:</b> {new Date(order.createdAt).toLocaleString()}</p>
      <h3>Items:</h3>

      <ul>
        {order.items.map((item, index) => (
          <li key={index}>
            {item.name} — Size: {item.size} — Qty: {item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrderDetails;
