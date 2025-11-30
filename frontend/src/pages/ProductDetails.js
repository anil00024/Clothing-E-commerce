// frontend/src/pages/ProductDetails.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductDetails, addToCart } from "../api";
import { useAuth } from "../context/AuthContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProductDetails(id);
        setProduct(res.data);
      } catch (err) {
        console.error("Error loading product:", err.message);
        setMessage("Failed to load product");
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    setMessage("");

    if (!isAuthenticated) {
      setMessage("Please login to add items to cart");
      return;
    }

    try {
      await addToCart(product._id, qty);
      setMessage("Item added to cart ✅");
    } catch (err) {
      console.error("Add to cart error:", err.response?.data || err.message);
      const backendMsg = err.response?.data?.message || "Failed to add item";
      setMessage(backendMsg);
    }
  };

  if (!product) return <div className="page">Loading...</div>;

  return (
    <div className="page">
      <div className="product-details">
        <img src={product.image} alt={product.name} className="product-details-image" />
        <div className="product-details-info">
          <h2>{product.name}</h2>
          <p className="product-details-price">₹{product.price}</p>
          <p>{product.description}</p>

          <label>
            Qty:&nbsp;
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
          </label>

          <button className="btn-primary" onClick={handleAddToCart}>
            Add to Cart
          </button>

          {message && <p className="status-message">{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
