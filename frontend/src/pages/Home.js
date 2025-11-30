import React, { useEffect, useState } from "react";
import { getProducts } from "../api";
import ProductList from "../components/ProductList";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");

 useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      console.log("Products => ", res); // Debug
      setProducts(res); // <---- FIX HERE
    } catch (err) {
      console.error("Failed to load products:", err.message);
    }
  };

  fetchProducts();
}, []);


  const filteredProducts =
    category === ""
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div className="page">
      <section className="hero">
        <h1>Fresh Styles, Every Day</h1>
        <p>Discover trending outfits for Men, Women & Kids.</p>
      </section>

      <div className="filter-row">
        <button onClick={() => setCategory("")} className="chip">All</button>
        <button onClick={() => setCategory("Men")} className="chip">Men</button>
        <button onClick={() => setCategory("Women")} className="chip">Women</button>
        <button onClick={() => setCategory("Kids")} className="chip">Kids</button>
      </div>

      <ProductList products={filteredProducts} />
    </div>
  );
};

export default Home;
