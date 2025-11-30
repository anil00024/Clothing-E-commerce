import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js";
import connectDB from "../config/db.js";

dotenv.config();

const products = [
  {
    name: "Men Casual Shirt",
    description: "Comfortable cotton casual shirt",
    price: 899,
    category: "Men",
    image: "https://via.placeholder.com/500x500?text=Men+Shirt",
    sizes: ["M", "L", "XL"]
  },
  {
    name: "Women Stylish Top",
    description: "Trendy stylish top for women",
    price: 799,
    category: "Women",
    image: "https://via.placeholder.com/500x500?text=Women+Top",
    sizes: ["S", "M", "L"]
  }
];

const seedData = async () => {
  try {
    console.log("📡 Connecting to MongoDB...");
    await connectDB();

    console.log("🧹 Removing old items...");
    await Product.deleteMany({});

    console.log("🌱 Inserting products...");
    await Product.insertMany(products);

    console.log("🎯 Data seeded successfully!");
    process.exit();
  } 
  catch (err) {
    console.error("❌ ERROR:", err.message);
    process.exit(1);
  }
};

seedData();
