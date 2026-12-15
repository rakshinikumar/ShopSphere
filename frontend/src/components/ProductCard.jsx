import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useStore } from "../context/StoreContext";
export default function ProductCard({ product }) {
  const { addToCart, setNotice } = useStore();
  return <article className="product-card"><Link to={`/product/${product._id}`} className="product-image"><img src={product.image || "https://placehold.co/600x500?text=ShopSphere"} alt={product.name}/>{product.featured && <span className="tag">Featured</span>}</Link><div className="product-info"><small>{product.category}</small><Link to={`/product/${product._id}`} className="product-name">{product.name}</Link><div className="product-bottom"><strong>₹{product.price.toLocaleString("en-IN")}</strong><button className="add-button" disabled={product.stock < 1} onClick={() => { addToCart(product); setNotice("Added to your cart."); }}><ShoppingCart size={16}/> Add</button></div></div></article>;
}