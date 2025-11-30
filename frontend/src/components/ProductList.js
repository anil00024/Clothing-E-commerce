import React from "react";
import { addToCart } from "../api";
import { useAuth } from "../context/AuthContext";

const ProductList = ({ products }) => {
  const { user } = useAuth();

  const handleAddToCart = async (id) => {
    if (!user) return alert("Please login first!");
    try {
      await addToCart(id);
      alert("Item added to cart!");
    } catch (error) {
      console.log(error);
      alert("Failed to add item to cart");
    }
  };

  if (!products || products.length === 0) return <p>No products found...</p>;

  return (
    <div className="product-list">
      {products.map((item) => (
        <div className="product-card" key={item.id}>
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>
          <p>₹ {item.price}</p>
          <button onClick={() => handleAddToCart(item.id)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
