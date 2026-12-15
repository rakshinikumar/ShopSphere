import dns from "node:dns";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./src/models/Product.js";
dns.setServers(["8.8.8.8"]);
dotenv.config();
const products = [
  { name: "Classic Everyday Sneakers", category: "Fashion", price: 1499, stock: 20, featured: true, description: "Comfortable everyday sneakers.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700" },
  { name: "Wireless Headphones", category: "Electronics", price: 2499, stock: 15, featured: true, description: "Enjoy your favourite music wirelessly.", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700" },
  { name: "Daily Glow Skincare Set", category: "Beauty", price: 899, stock: 25, featured: true, description: "A simple daily skincare essentials set.", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700" },
  { name: "Minimal Desk Lamp", category: "Home & Kitchen", price: 1199, stock: 12, description: "A clean modern lamp for your desk.", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700" },
  { name: "Everyday Shoulder Bag", category: "Accessories", price: 1799, stock: 10, description: "A versatile bag for everyday use.", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700" }
];
try {
  await mongoose.connect(process.env.MONGODB_URI);
  await Product.deleteMany({});
  await Product.insertMany(products.filter(p => !p.image.includes("音") && !p.image.includes("handbags")));
  console.log("Sample products added.");
} catch (error) { console.error(error.message); }
finally { await mongoose.disconnect(); }