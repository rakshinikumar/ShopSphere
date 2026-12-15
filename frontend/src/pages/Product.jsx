import { useParams, Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
export default function Product() {
 const {id}=useParams(); const {products,addToCart,setNotice}=useStore(); const p=products.find(x=>x._id===id);
 if(!p) return <section className="empty-state"><h2>Product not found</h2><Link to="/shop">Back to shop</Link></section>;
 return <section className="section detail-layout"><img className="detail-image" src={p.image} alt={p.name}/><div className="detail-copy"><span className="eyebrow">{p.category}</span><h1>{p.name}</h1><h2>₹{p.price.toLocaleString("en-IN")}</h2><p>{p.description}</p><p className="muted">{p.stock>0?`${p.stock} available`: "Currently out of stock"}</p><button className="primary-button" disabled={!p.stock} onClick={()=>{addToCart(p);setNotice("Added to your cart.");}}>Add to cart</button><p className="muted">Secure checkout · Cash on Delivery available</p></div></section>;
}