import { useEffect,useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
export default function Orders(){
 const [orders,setOrders]=useState([]);const [error,setError]=useState("");
 useEffect(()=>{api.get("/orders/mine").then(r=>setOrders(r.data)).catch(e=>setError(e.response?.data?.message||"Please sign in to see your orders."));},[]);
 return <section className="section"><div className="page-title"><span className="eyebrow">Your purchases</span><h1>My orders</h1></div>{error&&<p className="error">{error}</p>}{!orders.length&&!error?<div className="empty-state"><p>No orders yet.</p><Link to="/shop">Explore the shop</Link></div>:<div className="orders-list">{orders.map(o=><article className="order-card" key={o._id}><div><small>Order #{o._id.slice(-7).toUpperCase()}</small><b>{new Date(o.createdAt).toLocaleDateString()}</b></div><div><b>₹{o.total.toLocaleString("en-IN")}</b><span className="status">{o.status}</span></div><p>{o.items.map(i=>`${i.name} × ${i.quantity}`).join(", ")}</p><small>Payment: {o.paymentStatus}</small></article>)}</div>}</section>;
}