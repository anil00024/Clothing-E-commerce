// backend/seeds/seedProducts.js
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";


dotenv.config();
connectDB();

const products = [
  {
    name: "Men T-Shirt",
    description: "Comfortable cotton t-shirt for men",
    price: 499,
    image: "https://via.placeholder.com/300x350?text=Men+Tshirt",
    category: "Men",
  },
  {
    name: "Women Dress",
    price: 899,
    image: "https://via.placeholder.com/300x350?text=Women+Dress",
    category: "Women",
  },
  {
    name: "Kids Jacket",
    price: 699,
    image: "https://via.placeholder.com/300x350?text=Kids+Jacket",
    category: "Kids",
  },
];

const seedProducts = async () => {
  try {
    // optional: clear old products
    await Product.deleteMany();

    await Product.insertMany(products);
    console.log("✅ Products seeded successfully");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding products:", err.message);
    process.exit(1);
  }
};

seedProducts();
