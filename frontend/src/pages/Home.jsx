import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, Headphones } from "lucide-react";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
export default function Home() {
 const { products, loading } = useStore();
 return <><section className="hero"><div className="hero-copy"><span className="eyebrow">A little something for everyone</span><h1>Find your next<br/><em>favourite thing.</em></h1><p>Thoughtful picks across fashion, tech, beauty and more. Everyday shopping, made simple.</p><Link className="primary-button" to="/shop">Explore the collection <ArrowRight size={17}/></Link><div className="hero-note">Fresh finds. Fair prices. Happy days.</div></div><div className="hero-art"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1100" alt="Curated shopping collection"/></div></section>
 <section className="benefits"><div><Truck/><span><b>Easy delivery</b><small>Convenient shipping</small></span></div><div><ShieldCheck/><span><b>Secure account</b><small>Your details stay protected</small></span></div><div><Headphones/><span><b>Here to help</b><small>Support when you need it</small></span></div></section>
 <section className="section"><div className="section-heading"><div><span className="eyebrow">Handpicked for you</span><h2>Popular right now</h2></div><Link to="/shop" className="text-link">View all products <ArrowRight size={16}/></Link></div>{loading ? <p className="muted">Loading products…</p> : <div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p._id} product={p}/>)}</div>}</section>
 <section className="category-band"><span className="eyebrow">Your kind of shopping</span><h2>Good things, across every category.</h2><Link className="light-button" to="/shop">Shop all categories <ArrowRight size={16}/></Link></section></>;
}