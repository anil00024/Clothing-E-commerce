import { useEffect, useState } from "react";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const load = async () => {
      if (!token) return;
      try {
        const res = await axios.get("/api/orders/my-orders", {
          headers: { Authorization: token },
        });
        setOrders(res.data);
      } catch (err) {
        console.error("Error loading orders:", err.message);
      }
    };
    load();
  }, [token]);

  if (!token) return <p>Please login to view your orders.</p>;

  return (
    <div>
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((o) => (
          <div key={o._id} style={styles.card}>
            <p><b>Order ID:</b> {o._id}</p>
            <p><b>Tracking:</b> {o.trackingNumber}</p>
            <p><b>Status:</b> {o.status}</p>
            <p><b>Total:</b> ₹{o.total}</p>
            <ul>
              {o.items.map((i) => (
                <li key={i._id}>
                  {i.product?.name} ({i.size || "Free size"}) x {i.quantity}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
};

export default Orders;
