import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} />
      </div>
      <h3>{product.name}</h3>
      <p className="product-price">₹{product.price}</p>
      <Link to={`/product/${product._id}`} className="btn">
        View Details
      </Link>
    </div>
  );
};

export default ProductCard;
